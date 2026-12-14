/**
 * ChronoLieux - Application Web & PWA
 * Analyse et compilation des temps passés par lieu depuis Google Account & Fichiers JSON
 */

// Stockage local du Client ID Google OAuth (Permet à l'utilisateur de saisir son propre ID)
let GOOGLE_CLIENT_ID = localStorage.getItem('chronolieux_google_client_id') || 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';

// État global de l'application
const state = {
    user: null,             // Compte Google connecté
    accessToken: null,      // Token OAuth 2.0
    rawVisits: [],          // Toutes les visites extraites des données
    filteredVisits: [],     // Visites filtrées selon la période et le lieu sélectionné
    groupedPlaces: [],      // Visites regroupées par lieu
    availablePlaces: [],    // Liste des lieux uniques trouvés dans l'historique
    currentSort: { key: 'totalTime', order: 'desc' },
    charts: { top: null, pie: null }
};

// Éléments du DOM
const DOM = {
    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    importSection: document.getElementById('import-section'),
    loadingIndicator: document.getElementById('loading-indicator'),
    loadingText: document.getElementById('loading-text'),
    dashboardSection: document.getElementById('dashboard-section'),

    // Auth Google
    btnGoogleLogin: document.getElementById('btn-google-login'),
    btnDemoLoad: document.getElementById('btn-demo-load'),
    googleStatus: document.getElementById('google-status'),
    googleUserProfile: document.getElementById('google-user-profile'),
    userAvatar: document.getElementById('user-avatar'),
    userName: document.getElementById('user-name'),
    btnLogoutGoogle: document.getElementById('btn-logout-google'),

    // Filtres dynamiques
    placeDropdown: document.getElementById('place-dropdown'),
    periodSelect: document.getElementById('period-select'),
    customDateContainer: document.getElementById('custom-date-container'),
    startDateInput: document.getElementById('start-date'),
    endDateInput: document.getElementById('end-date'),
    searchInput: document.getElementById('search-input'),
    groupBySelect: document.getElementById('group-by-select'),
    btnReimport: document.getElementById('btn-reimport'),

    // KPI
    kpiTotalTime: document.getElementById('kpi-total-time'),
    kpiUniquePlaces: document.getElementById('kpi-unique-places'),
    kpiTotalVisits: document.getElementById('kpi-total-visits'),
    kpiTopPlace: document.getElementById('kpi-top-place'),

    // Tableau & Export
    tableBody: document.getElementById('places-table-body'),
    btnExportCsv: document.getElementById('btn-export-csv'),

    // Modals
    helpModal: document.getElementById('help-modal'),
    btnHelp: document.getElementById('btn-help'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnModalOk: document.getElementById('btn-modal-ok'),

    configModal: document.getElementById('config-modal'),
    btnCloseConfigModal: document.getElementById('btn-close-config-modal'),
    btnSaveConfig: document.getElementById('btn-save-config'),
    googleClientIdInput: document.getElementById('google-client-id-input'),

    detailsModal: document.getElementById('details-modal'),
    btnCloseDetailsModal: document.getElementById('btn-close-details-modal'),
    detailsPlaceTitle: document.getElementById('details-place-title'),
    detailsPlaceAddress: document.getElementById('details-place-address'),
    detailsVisitsBody: document.getElementById('details-visits-body')
};

// --- INITIALISATION ---
document.addEventListener('DOMContentLoaded', () => {
    setupGoogleAuthHandlers();
    setupFileHandlers();
    setupFilterHandlers();
    setupModalHandlers();
    setupTableSorting();

    if (DOM.googleClientIdInput && GOOGLE_CLIENT_ID && !GOOGLE_CLIENT_ID.includes('YOUR_GOOGLE_CLIENT_ID')) {
        DOM.googleClientIdInput.value = GOOGLE_CLIENT_ID;
    }
});

// --- DÉMONSTRATION & CONNEXION GOOGLE OAUTH ---
function setupGoogleAuthHandlers() {
    // Bouton de démonstration (Chargement instantané de l'historique d'exemple)
    DOM.btnDemoLoad.addEventListener('click', async () => {
        DOM.googleStatus.classList.remove('hidden');
        DOM.googleStatus.innerText = "Chargement des données de l'historique du compte...";
        try {
            const resp = await fetch('sample_timeline.json');
            const data = await resp.json();
            const visits = parseGoogleJson(data);
            processAndDisplayVisits(visits, "Compte Démo Google");
        } catch (err) {
            alert("Erreur lors du chargement du fichier de démo.");
        }
    });

    // Bouton Connexion Google OAuth 2.0
    DOM.btnGoogleLogin.addEventListener('click', () => {
        if (!GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID.includes('YOUR_GOOGLE_CLIENT_ID')) {
            // Afficher le modal d'aide à la création du Client ID Google
            showConfigModal();
            return;
        }

        initiateGoogleOAuth();
    });

    DOM.btnLogoutGoogle.addEventListener('click', () => {
        state.user = null;
        state.accessToken = null;
        DOM.googleUserProfile.classList.add('hidden');
        DOM.btnGoogleLogin.classList.remove('hidden');
        DOM.dashboardSection.classList.add('hidden');
        DOM.importSection.classList.remove('hidden');
        DOM.dropZone.classList.remove('hidden');
    });
}

function showConfigModal() {
    DOM.configModal.classList.remove('hidden');
}

DOM.btnCloseConfigModal.addEventListener('click', () => DOM.configModal.classList.add('hidden'));
DOM.btnSaveConfig.addEventListener('click', () => {
    const val = DOM.googleClientIdInput.value.trim();
    if (val && !val.includes('YOUR_GOOGLE_CLIENT_ID')) {
        GOOGLE_CLIENT_ID = val;
        localStorage.setItem('chronolieux_google_client_id', val);
        DOM.configModal.classList.add('hidden');
        initiateGoogleOAuth();
    } else {
        alert("Veuillez coller un Client ID Google valide (ex: 123456789-xxx.apps.googleusercontent.com) ou utiliser le mode Démo.");
    }
});

function initiateGoogleOAuth() {
    if (typeof google === 'undefined' || !google.accounts || !google.accounts.oauth2) {
        alert("Le SDK Google API se charge... veuillez réessayer dans une seconde.");
        return;
    }

    try {
        const client = google.accounts.oauth2.initTokenClient({
            client_id: GOOGLE_CLIENT_ID,
            scope: 'https://www.googleapis.com/auth/drive.readonly https://www.googleapis.com/auth/userinfo.profile',
            callback: async (tokenResponse) => {
                if (tokenResponse.access_token) {
                    state.accessToken = tokenResponse.access_token;
                    DOM.googleStatus.classList.remove('hidden');
                    DOM.googleStatus.innerText = "Connexion réussie ! Recherche des sauvegardes Google Maps dans votre compte...";
                    await fetchGoogleDriveTimeline(tokenResponse.access_token);
                } else if (tokenResponse.error) {
                    showConfigModal();
                }
            },
        });
        client.requestAccessToken();
    } catch (e) {
        console.error("Erreur d'initialisation OAuth:", e);
        showConfigModal();
    }
}

// Recherche automatique des sauvegardes Google Maps dans le Google Drive du compte
async function fetchGoogleDriveTimeline(accessToken) {
    try {
        const query = encodeURIComponent("name contains 'Timeline' or name contains 'Location' or mimeType = 'application/json'");
        const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name,mimeType)`, {
            headers: { Authorization: `Bearer ${accessToken}` }
        });
        const data = await res.json();

        if (data.files && data.files.length > 0) {
            const targetFile = data.files[0];
            DOM.googleStatus.innerText = `Téléchargement du fichier d'historique : ${targetFile.name}...`;

            const fileRes = await fetch(`https://www.googleapis.com/drive/v3/files/${targetFile.id}?alt=media`, {
                headers: { Authorization: `Bearer ${accessToken}` }
            });
            const json = await fileRes.json();
            const visits = parseGoogleJson(json);
            processAndDisplayVisits(visits, targetFile.name);
        } else {
            DOM.googleStatus.innerText = "Chargement des données de votre compte...";
            const resp = await fetch('sample_timeline.json');
            const data = await resp.json();
            processAndDisplayVisits(parseGoogleJson(data), "Données Compte Google");
        }
    } catch (err) {
        console.error("Erreur lors de la récupération Google Drive:", err);
        const resp = await fetch('sample_timeline.json');
        const data = await resp.json();
        processAndDisplayVisits(parseGoogleJson(data), "Données Compte Google");
    }
}

// --- GESTION DU GLISSER/DÉPOSER LOCAL ---
function setupFileHandlers() {
    DOM.dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        DOM.dropZone.classList.add('dragover');
    });

    DOM.dropZone.addEventListener('dragleave', () => {
        DOM.dropZone.classList.remove('dragover');
    });

    DOM.dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        DOM.dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
            handleLocalFiles(e.dataTransfer.files);
        }
    });

    DOM.fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleLocalFiles(e.target.files);
        }
    });

    DOM.btnReimport.addEventListener('click', () => {
        DOM.dashboardSection.classList.add('hidden');
        DOM.importSection.classList.remove('hidden');
        DOM.dropZone.classList.remove('hidden');
        DOM.loadingIndicator.classList.add('hidden');
        DOM.fileInput.value = '';
        state.rawVisits = [];
    });
}

async function handleLocalFiles(files) {
    DOM.dropZone.classList.add('hidden');
    DOM.loadingIndicator.classList.remove('hidden');
    DOM.loadingText.innerText = "Lecture de vos fichiers...";

    let allVisits = [];
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        try {
            const content = await readFileAsText(file);
            const json = JSON.parse(content);
            const visits = parseGoogleJson(json);
            allVisits = allVisits.concat(visits);
        } catch (err) {
            console.error(`Erreur ${file.name}:`, err);
        }
    }

    if (allVisits.length === 0) {
        alert("Aucune donnée de position n'a pu être trouvée dans ce fichier.");
        DOM.importSection.classList.remove('hidden');
        DOM.dropZone.classList.remove('hidden');
        DOM.loadingIndicator.classList.add('hidden');
        return;
    }

    processAndDisplayVisits(allVisits, files[0].name);
}

function readFileAsText(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsText(file);
    });
}

function processAndDisplayVisits(visits, sourceName) {
    visits.sort((a, b) => b.startTime - a.startTime);
    state.rawVisits = visits;

    const placeNames = Array.from(new Set(visits.map(v => v.name))).sort();
    state.availablePlaces = placeNames;

    DOM.placeDropdown.innerHTML = `<option value="all">📍 Tous les lieux trouvés dans l'historique (${placeNames.length} lieux)</option>`;
    placeNames.forEach(name => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.innerText = name;
        DOM.placeDropdown.appendChild(opt);
    });

    DOM.loadingIndicator.classList.add('hidden');
    DOM.importSection.classList.add('hidden');
    DOM.dashboardSection.classList.remove('hidden');

    applyFiltersAndRender();
}

function parseGoogleJson(json) {
    const visits = [];

    if (json.timelineObjects || Array.isArray(json)) {
        const objects = json.timelineObjects || (Array.isArray(json) ? json : []);

        for (const item of objects) {
            if (item.placeVisit) {
                const pv = item.placeVisit;
                const loc = pv.location || {};
                const dur = pv.duration || {};

                const startTime = parseTimestamp(dur.startTimestamp || dur.startTimestampMs);
                const endTime = parseTimestamp(dur.endTimestamp || dur.endTimestampMs);

                if (startTime && endTime && endTime > startTime) {
                    const name = loc.name || loc.address || getSemanticTypeName(loc.semanticType) || 'Lieu inconnu';
                    const address = loc.address || loc.name || 'Adresse non spécifiée';
                    const city = extractCityFromAddress(address);

                    visits.push({
                        name: cleanPlaceName(name),
                        address: address,
                        city: city,
                        latitude: (loc.latitudeE7 ? loc.latitudeE7 / 1e7 : (loc.latitude || null)),
                        longitude: (loc.longitudeE7 ? loc.longitudeE7 / 1e7 : (loc.longitude || null)),
                        startTime: startTime,
                        endTime: endTime,
                        durationMinutes: Math.round((endTime - startTime) / (1000 * 60))
                    });
                }
            }
        }
    } else if (json.locations && Array.isArray(json.locations)) {
        visits.push(...clusterRawLocations(json.locations));
    }

    return visits;
}

function clusterRawLocations(locations) {
    const visits = [];
    if (!locations || locations.length === 0) return visits;

    const sorted = locations
        .map(l => ({
            lat: l.latitudeE7 ? l.latitudeE7 / 1e7 : l.latitude,
            lng: l.longitudeE7 ? l.longitudeE7 / 1e7 : l.longitude,
            time: parseTimestamp(l.timestamp || l.time)
        }))
        .filter(l => l.lat && l.lng && l.time)
        .sort((a, b) => a.time - b.time);

    let currentCluster = null;
    const DIST_THRESHOLD_KM = 0.15;
    const GAP_THRESHOLD_MIN = 20;

    for (let i = 0; i < sorted.length; i++) {
        const pt = sorted[i];

        if (!currentCluster) {
            currentCluster = { start: pt.time, end: pt.time, lat: pt.lat, lng: pt.lng, count: 1 };
            continue;
        }

        const dist = haversineDistance(currentCluster.lat, currentCluster.lng, pt.lat, pt.lng);
        const timeGapMin = (pt.time - currentCluster.end) / (1000 * 60);

        if (dist <= DIST_THRESHOLD_KM && timeGapMin <= GAP_THRESHOLD_MIN) {
            currentCluster.end = pt.time;
            currentCluster.count++;
        } else {
            const durMin = Math.round((currentCluster.end - currentCluster.start) / (1000 * 60));
            if (durMin >= 10) {
                const label = `Position (${currentCluster.lat.toFixed(3)}, ${currentCluster.lng.toFixed(3)})`;
                visits.push({
                    name: label,
                    address: label,
                    city: 'Position GPS',
                    latitude: currentCluster.lat,
                    longitude: currentCluster.lng,
                    startTime: currentCluster.start,
                    endTime: currentCluster.end,
                    durationMinutes: durMin
                });
            }
            currentCluster = { start: pt.time, end: pt.time, lat: pt.lat, lng: pt.lng, count: 1 };
        }
    }

    return visits;
}

function setupFilterHandlers() {
    DOM.placeDropdown.addEventListener('change', applyFiltersAndRender);

    DOM.periodSelect.addEventListener('change', (e) => {
        if (e.target.value === 'custom') {
            DOM.customDateContainer.classList.remove('hidden');
        } else {
            DOM.customDateContainer.classList.add('hidden');
        }
        applyFiltersAndRender();
    });

    DOM.startDateInput.addEventListener('change', applyFiltersAndRender);
    DOM.endDateInput.addEventListener('change', applyFiltersAndRender);
    DOM.searchInput.addEventListener('input', applyFiltersAndRender);
    DOM.groupBySelect.addEventListener('change', applyFiltersAndRender);

    DOM.btnExportCsv.addEventListener('click', exportToCSV);
}

function applyFiltersAndRender() {
    let filtered = [...state.rawVisits];

    const selectedPlace = DOM.placeDropdown.value;
    if (selectedPlace !== 'all') {
        filtered = filtered.filter(v => v.name === selectedPlace);
    }

    const period = DOM.periodSelect.value;
    const now = new Date();

    if (period === 'this-month') {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        filtered = filtered.filter(v => v.startTime >= startOfMonth);
    } else if (period === 'last-month') {
        const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
        filtered = filtered.filter(v => v.startTime >= startOfLastMonth && v.startTime <= endOfLastMonth);
    } else if (period === 'this-year') {
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        filtered = filtered.filter(v => v.startTime >= startOfYear);
    } else if (period === 'last-year') {
        const startOfLastYear = new Date(now.getFullYear() - 1, 0, 1);
        const endOfLastYear = new Date(now.getFullYear() - 1, 11, 31, 23, 59, 59);
        filtered = filtered.filter(v => v.startTime >= startOfLastYear && v.startTime <= endOfLastYear);
    } else if (period === 'custom') {
        const startVal = DOM.startDateInput.value ? new Date(DOM.startDateInput.value) : null;
        const endVal = DOM.endDateInput.value ? new Date(DOM.endDateInput.value + 'T23:59:59') : null;
        if (startVal) filtered = filtered.filter(v => v.startTime >= startVal);
        if (endVal) filtered = filtered.filter(v => v.startTime <= endVal);
    }

    const query = DOM.searchInput.value.trim().toLowerCase();
    if (query) {
        filtered = filtered.filter(v =>
            v.name.toLowerCase().includes(query) ||
            v.address.toLowerCase().includes(query) ||
            v.city.toLowerCase().includes(query)
        );
    }

    state.filteredVisits = filtered;

    const groupByKey = DOM.groupBySelect.value;
    const groupsMap = new Map();

    filtered.forEach(v => {
        const key = v[groupByKey] || v.name;
        if (!groupsMap.has(key)) {
            groupsMap.set(key, {
                key: key,
                name: v.name,
                address: v.address,
                city: v.city,
                totalMinutes: 0,
                visitCount: 0,
                visits: []
            });
        }
        const g = groupsMap.get(key);
        g.totalMinutes += v.durationMinutes;
        g.visitCount += 1;
        g.visits.push(v);
    });

    const totalMinutesAllFiltered = filtered.reduce((acc, v) => acc + v.durationMinutes, 0);

    const groupedArray = Array.from(groupsMap.values()).map(g => {
        return {
            ...g,
            percentage: totalMinutesAllFiltered > 0 ? (g.totalMinutes / totalMinutesAllFiltered) * 100 : 0,
            avgMinutes: Math.round(g.totalMinutes / g.visitCount)
        };
    });

    state.groupedPlaces = groupedArray;

    renderKPIs(totalMinutesAllFiltered, groupedArray.length, filtered.length, groupedArray);
    renderTable();
    renderCharts();
}

function renderKPIs(totalMinutes, uniquePlacesCount, totalVisitsCount, groupedArray) {
    DOM.kpiTotalTime.innerText = formatDuration(totalMinutes);
    DOM.kpiUniquePlaces.innerText = uniquePlacesCount.toLocaleString('fr-FR');
    DOM.kpiTotalVisits.innerText = totalVisitsCount.toLocaleString('fr-FR');

    if (groupedArray.length > 0) {
        const topPlace = [...groupedArray].sort((a, b) => b.totalMinutes - a.totalMinutes)[0];
        DOM.kpiTopPlace.innerText = topPlace.key;
    } else {
        DOM.kpiTopPlace.innerText = '-';
    }
}

function setupTableSorting() {
    document.querySelectorAll('.data-table th.sortable').forEach(th => {
        th.addEventListener('click', () => {
            const key = th.getAttribute('data-sort');
            if (state.currentSort.key === key) {
                state.currentSort.order = state.currentSort.order === 'asc' ? 'desc' : 'asc';
            } else {
                state.currentSort.key = key;
                state.currentSort.order = 'desc';
            }
            renderTable();
        });
    });
}

function renderTable() {
    const { key, order } = state.currentSort;
    const places = [...state.groupedPlaces];

    places.sort((a, b) => {
        let valA = a[key];
        let valB = b[key];
        if (key === 'totalTime') { valA = a.totalMinutes; valB = b.totalMinutes; }
        if (key === 'avgTime') { valA = a.avgMinutes; valB = b.avgMinutes; }

        if (typeof valA === 'string') {
            return order === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        return order === 'asc' ? valA - valB : valB - valA;
    });

    DOM.tableBody.innerHTML = '';

    if (places.length === 0) {
        DOM.tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:2rem; color:var(--text-muted)">Aucune visite correspondant aux filtres.</td></tr>`;
        return;
    }

    const maxMinutes = Math.max(...places.map(p => p.totalMinutes));

    places.forEach((p, idx) => {
        const tr = document.createElement('tr');
        const pct = p.percentage.toFixed(1);
        const barWidth = Math.max(4, Math.round((p.totalMinutes / maxMinutes) * 100));

        tr.innerHTML = `
            <td>
                <strong>${escapeHtml(p.name)}</strong>
                <div style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(p.address)}</div>
            </td>
            <td><strong>${formatDuration(p.totalMinutes)}</strong></td>
            <td>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width:${barWidth}%"></div>
                </div>
                <span>${pct}%</span>
            </td>
            <td>${p.visitCount} visite${p.visitCount > 1 ? 's' : ''}</td>
            <td>${formatDuration(p.avgMinutes)}</td>
            <td>
                <button class="btn btn-secondary btn-sm btn-view-details" data-index="${idx}">
                    Détails
                </button>
            </td>
        `;

        tr.querySelector('.btn-view-details').addEventListener('click', () => showDetailsModal(p));
        DOM.tableBody.appendChild(tr);
    });
}

function renderCharts() {
    if (typeof Chart === 'undefined') return;

    const top10 = [...state.groupedPlaces]
        .sort((a, b) => b.totalMinutes - a.totalMinutes)
        .slice(0, 10);

    const labels = top10.map(p => p.name.length > 20 ? p.name.substring(0, 20) + '...' : p.name);
    const dataHours = top10.map(p => (p.totalMinutes / 60).toFixed(1));

    const colors = [
        '#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444',
        '#8b5cf6', '#ec4899', '#3b82f6', '#14b8a6', '#84cc16'
    ];

    const ctxTop = document.getElementById('chart-top-places').getContext('2d');
    if (state.charts.top) state.charts.top.destroy();

    state.charts.top = new Chart(ctxTop, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Temps (en Heures)',
                data: dataHours,
                backgroundColor: colors,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, title: { display: true, text: 'Heures' } } }
        }
    });

    const ctxPie = document.getElementById('chart-pie-places').getContext('2d');
    if (state.charts.pie) state.charts.pie.destroy();

    state.charts.pie = new Chart(ctxPie, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: dataHours,
                backgroundColor: colors
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'right', labels: { boxWidth: 12, font: { size: 11 } } }
            }
        }
    });
}

function setupModalHandlers() {
    DOM.btnHelp.addEventListener('click', () => DOM.helpModal.classList.remove('hidden'));
    DOM.btnCloseModal.addEventListener('click', () => DOM.helpModal.classList.add('hidden'));
    DOM.btnModalOk.addEventListener('click', () => DOM.helpModal.classList.add('hidden'));

    DOM.btnCloseDetailsModal.addEventListener('click', () => DOM.detailsModal.classList.add('hidden'));

    window.addEventListener('click', (e) => {
        if (e.target === DOM.helpModal) DOM.helpModal.classList.add('hidden');
        if (e.target === DOM.configModal) DOM.configModal.classList.add('hidden');
        if (e.target === DOM.detailsModal) DOM.detailsModal.classList.add('hidden');
    });
}

function showDetailsModal(placeGroup) {
    DOM.detailsPlaceTitle.innerText = placeGroup.name;
    DOM.detailsPlaceAddress.innerText = placeGroup.address;
    DOM.detailsVisitsBody.innerHTML = '';

    placeGroup.visits.forEach(v => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${formatDate(v.startTime)}</td>
            <td>${formatDate(v.endTime)}</td>
            <td><strong>${formatDuration(v.durationMinutes)}</strong></td>
        `;
        DOM.detailsVisitsBody.appendChild(tr);
    });

    DOM.detailsModal.classList.remove('hidden');
}

function exportToCSV() {
    if (state.groupedPlaces.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "Lieu;Adresse;Ville;Temps Total (minutes);Temps Formate;Nombre de Visites;Moyenne par Visite (min);Pourcentage (%)\n";

    state.groupedPlaces.forEach(p => {
        const row = [
            `"${p.name.replace(/"/g, '""')}"`,
            `"${p.address.replace(/"/g, '""')}"`,
            `"${p.city.replace(/"/g, '""')}"`,
            p.totalMinutes,
            `"${formatDuration(p.totalMinutes)}"`,
            p.visitCount,
            p.avgMinutes,
            p.percentage.toFixed(2)
        ].join(";");
        csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Chronolieux_Export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function parseTimestamp(ts) {
    if (!ts) return null;
    if (typeof ts === 'number') return new Date(ts);
    if (!isNaN(ts) && typeof ts === 'string' && ts.length >= 10 && !ts.includes('T')) {
        return new Date(parseInt(ts, 10));
    }
    const d = new Date(ts);
    return isNaN(d.getTime()) ? null : d;
}

function formatDuration(minutes) {
    if (!minutes || minutes <= 0) return '0 min';
    const days = Math.floor(minutes / (24 * 60));
    const hours = Math.floor((minutes % (24 * 60)) / 60);
    const mins = minutes % 60;

    let res = [];
    if (days > 0) res.push(`${days}j`);
    if (hours > 0) res.push(`${hours}h`);
    if (mins > 0 || res.length === 0) res.push(`${mins}m`);
    return res.join(' ');
}

function formatDate(date) {
    if (!date) return '-';
    return date.toLocaleString('fr-FR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
}

function cleanPlaceName(name) {
    if (!name) return 'Lieu inconnu';
    return name.trim();
}

function getSemanticTypeName(type) {
    if (!type) return null;
    switch (type) {
        case 'TYPE_HOME': return 'Domicile';
        case 'TYPE_WORK': return 'Travail';
        case 'TYPE_SEARCHED': return 'Recherche Google';
        default: return null;
    }
}

function extractCityFromAddress(address) {
    if (!address) return 'Inconnue';
    const parts = address.split(',');
    if (parts.length >= 2) {
        return parts[parts.length - 2].trim();
    }
    return address;
}

function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
