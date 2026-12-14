/**
 * ChronoLieux - Application Web & PWA
 * Analyseur d'historique Google Maps
 */

const state = {
    sourceName: null,       // Nom de la source ou du fichier
    rawVisits: [],          // Toutes les visites extraites des données
    filteredVisits: [],     // Visites filtrées selon la période et le lieu sélectionné
    groupedPlaces: [],      // Visites regroupées par lieu
    availablePlaces: [],    // Liste des lieux uniques trouvés dans l'historique
    selectedChip: 'all',    // Chip actuellement sélectionné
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

    // Démo
    btnDemoLoad: document.getElementById('btn-demo-load'),

    // Profil utilisateur dans le Header
    googleUserProfile: document.getElementById('google-user-profile'),
    userName: document.getElementById('user-name'),
    avatarInitials: document.getElementById('avatar-initials'),
    btnLogoutGoogle: document.getElementById('btn-logout-google'),

    // Filtres dynamiques & recherche
    searchInput: document.getElementById('search-input'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    placesDatalist: document.getElementById('places-datalist'),
    quickPlaceChips: document.getElementById('quick-place-chips'),

    periodSelect: document.getElementById('period-select'),
    customDateContainer: document.getElementById('custom-date-container'),
    startDateInput: document.getElementById('start-date'),
    endDateInput: document.getElementById('end-date'),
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

    detailsModal: document.getElementById('details-modal'),
    btnCloseDetailsModal: document.getElementById('btn-close-details-modal'),
    detailsPlaceTitle: document.getElementById('details-place-title'),
    detailsPlaceAddress: document.getElementById('details-place-address'),
    detailsVisitsBody: document.getElementById('details-visits-body')
};

// --- INITIALISATION ---
document.addEventListener('DOMContentLoaded', () => {
    setupFileHandlers();
    setupFilterHandlers();
    setupModalHandlers();
    setupTableSorting();
});

// --- GESTION DU GLISSER/DÉPOSER & DÉMO ---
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

    DOM.btnDemoLoad.addEventListener('click', async () => {
        DOM.loadingIndicator.classList.remove('hidden');
        DOM.loadingText.innerText = "Chargement des données de démonstration...";
        try {
            const resp = await fetch('sample_timeline.json');
            const data = await resp.json();
            const visits = parseGoogleJson(data);
            processAndDisplayVisits(visits, "Démo (Données d'exemple)");
        } catch (err) {
            alert("Erreur lors du chargement du fichier de démo.");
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

    DOM.btnLogoutGoogle.addEventListener('click', () => {
        DOM.btnReimport.click();
    });
}

async function handleLocalFiles(files) {
    DOM.dropZone.classList.add('hidden');
    DOM.loadingIndicator.classList.remove('hidden');
    DOM.loadingText.innerText = "Analyse de votre fichier d'historique...";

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
    state.sourceName = sourceName;

    DOM.userName.innerText = sourceName;
    DOM.avatarInitials.innerText = sourceName.charAt(0).toUpperCase();
    DOM.googleUserProfile.classList.remove('hidden');

    // Noms de lieux uniques pour auto-suggestion datalist
    const placeNames = Array.from(new Set(visits.map(v => v.name))).sort();
    state.availablePlaces = placeNames;

    // Remplir datalist
    DOM.placesDatalist.innerHTML = '';
    placeNames.forEach(name => {
        const opt = document.createElement('option');
        opt.value = name;
        DOM.placesDatalist.appendChild(opt);
    });

    // Générer les puces de sélection rapide (Chips) pour les lieux principaux
    generateQuickPlaceChips(visits);

    DOM.loadingIndicator.classList.add('hidden');
    DOM.importSection.classList.add('hidden');
    DOM.dashboardSection.classList.remove('hidden');

    applyFiltersAndRender();
}

function generateQuickPlaceChips(visits) {
    // Calculer les lieux avec le plus de visites pour créer des boutons d'accès rapide
    const counts = new Map();
    visits.forEach(v => {
        counts.set(v.name, (counts.get(v.name) || 0) + 1);
    });

    const topPlaces = Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(entry => entry[0]);

    DOM.quickPlaceChips.innerHTML = '';

    // Chip "Tous les lieux"
    const allChip = document.createElement('div');
    allChip.className = 'chip active';
    allChip.dataset.place = 'all';
    allChip.innerHTML = `📍 Tous les lieux`;
    allChip.addEventListener('click', () => selectPlaceChip('all', allChip));
    DOM.quickPlaceChips.appendChild(allChip);

    topPlaces.forEach(placeName => {
        const chip = document.createElement('div');
        chip.className = 'chip';
        chip.dataset.place = placeName;
        chip.innerText = placeName;
        chip.addEventListener('click', () => selectPlaceChip(placeName, chip));
        DOM.quickPlaceChips.appendChild(chip);
    });
}

function selectPlaceChip(placeName, chipElement) {
    document.querySelectorAll('#quick-place-chips .chip').forEach(c => c.classList.remove('active'));
    chipElement.classList.add('active');

    if (placeName === 'all') {
        DOM.searchInput.value = '';
        DOM.btnClearSearch.classList.add('hidden');
    } else {
        DOM.searchInput.value = placeName;
        DOM.btnClearSearch.classList.remove('hidden');
    }

    applyFiltersAndRender();
}

// Extracteur universel de données JSON Google Maps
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

// --- FILTRES SIMPLIFIÉS & PÉRIODES (Semaine, Semaine -1, Mois, Mois -1, Personnalisé) ---
function setupFilterHandlers() {
    DOM.searchInput.addEventListener('input', (e) => {
        if (e.target.value.trim() !== '') {
            DOM.btnClearSearch.classList.remove('hidden');
        } else {
            DOM.btnClearSearch.classList.add('hidden');
        }
        applyFiltersAndRender();
    });

    DOM.btnClearSearch.addEventListener('click', () => {
        DOM.searchInput.value = '';
        DOM.btnClearSearch.classList.add('hidden');
        document.querySelectorAll('#quick-place-chips .chip').forEach(c => c.classList.remove('active'));
        const allChip = document.querySelector('#quick-place-chips .chip[data-place="all"]');
        if (allChip) allChip.classList.add('active');
        applyFiltersAndRender();
    });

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
    DOM.groupBySelect.addEventListener('change', applyFiltersAndRender);

    DOM.btnExportCsv.addEventListener('click', exportToCSV);
}

function applyFiltersAndRender() {
    let filtered = [...state.rawVisits];

    // 1. Filtre par recherche directe ou sélection de lieu
    const query = DOM.searchInput.value.trim().toLowerCase();
    if (query) {
        filtered = filtered.filter(v =>
            v.name.toLowerCase().includes(query) ||
            v.address.toLowerCase().includes(query) ||
            v.city.toLowerCase().includes(query)
        );
    }

    // 2. Filtre par Période (Semaine, Semaine -1, Mois, Mois -1, Personnalisé)
    const period = DOM.periodSelect.value;
    const now = new Date();

    if (period === 'this-week') {
        // Semaine en cours (Du Lundi à maintenant)
        const day = now.getDay();
        const diffToMonday = (day === 0 ? -6 : 1 - day);
        const startOfThisWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday, 0, 0, 0);
        filtered = filtered.filter(v => v.startTime >= startOfThisWeek);

    } else if (period === 'last-week') {
        // Semaine -1 (Du Lundi dernier au Dimanche dernier)
        const day = now.getDay();
        const diffToMonday = (day === 0 ? -6 : 1 - day);
        const startOfThisWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday, 0, 0, 0);

        const startOfLastWeek = new Date(startOfThisWeek);
        startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);

        const endOfLastWeek = new Date(startOfThisWeek);
        endOfLastWeek.setMilliseconds(-1);

        filtered = filtered.filter(v => v.startTime >= startOfLastWeek && v.startTime <= endOfLastWeek);

    } else if (period === 'this-month') {
        // Mois en cours
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0);
        filtered = filtered.filter(v => v.startTime >= startOfMonth);

    } else if (period === 'last-month') {
        // Mois -1 (Mois précédent)
        const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1, 0, 0, 0);
        const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
        filtered = filtered.filter(v => v.startTime >= startOfLastMonth && v.startTime <= endOfLastMonth);

    } else if (period === 'custom') {
        // Plage personnalisée
        const startVal = DOM.startDateInput.value ? new Date(DOM.startDateInput.value) : null;
        const endVal = DOM.endDateInput.value ? new Date(DOM.endDateInput.value + 'T23:59:59') : null;
        if (startVal) filtered = filtered.filter(v => v.startTime >= startVal);
        if (endVal) filtered = filtered.filter(v => v.startTime <= endVal);
    }

    state.filteredVisits = filtered;

    // 3. Regroupement par paramètre d'affichage (nom, adresse, ville)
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
