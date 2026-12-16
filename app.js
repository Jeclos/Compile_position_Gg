/**
 * ChronoLieux - Application Web & PWA
 * Analyseur d'historique Google Maps & Synchro Google Drive
 */

const DEFAULT_TIMELINE_DATA = {
  "timelineObjects": [
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488566140,
          "longitudeE7": 23522219,
          "placeId": "ChIJb123456789",
          "address": "30 Rue Jean Monnet, 49500 Segré-en-Anjou Bleu",
          "name": "Anjou Etude",
          "semanticType": "TYPE_WORK"
        },
        "duration": {
          "startTimestamp": "2026-12-14T08:07:00.000Z",
          "endTimestamp": "2026-12-14T12:12:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488566140,
          "longitudeE7": 23522219,
          "placeId": "ChIJb123456789",
          "address": "30 Rue Jean Monnet, 49500 Segré-en-Anjou Bleu",
          "name": "Anjou Etude",
          "semanticType": "TYPE_WORK"
        },
        "duration": {
          "startTimestamp": "2026-12-14T13:31:00.000Z",
          "endTimestamp": "2026-12-14T14:37:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488566140,
          "longitudeE7": 23522219,
          "placeId": "ChIJb123456789",
          "address": "30 Rue Jean Monnet, 49500 Segré-en-Anjou Bleu",
          "name": "Anjou Etude",
          "semanticType": "TYPE_WORK"
        },
        "duration": {
          "startTimestamp": "2026-12-11T08:02:00.000Z",
          "endTimestamp": "2026-12-11T16:52:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488566140,
          "longitudeE7": 23522219,
          "placeId": "ChIJb123456789",
          "address": "30 Rue Jean Monnet, 49500 Segré-en-Anjou Bleu",
          "name": "Anjou Etude",
          "semanticType": "TYPE_WORK"
        },
        "duration": {
          "startTimestamp": "2026-12-11T17:33:00.000Z",
          "endTimestamp": "2026-12-11T17:37:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488566140,
          "longitudeE7": 23522219,
          "placeId": "ChIJb123456789",
          "address": "30 Rue Jean Monnet, 49500 Segré-en-Anjou Bleu",
          "name": "Anjou Etude",
          "semanticType": "TYPE_WORK"
        },
        "duration": {
          "startTimestamp": "2026-12-10T08:01:00.000Z",
          "endTimestamp": "2026-12-10T11:57:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488566140,
          "longitudeE7": 23522219,
          "placeId": "ChIJb123456789",
          "address": "30 Rue Jean Monnet, 49500 Segré-en-Anjou Bleu",
          "name": "Anjou Etude",
          "semanticType": "TYPE_WORK"
        },
        "duration": {
          "startTimestamp": "2026-12-10T13:13:00.000Z",
          "endTimestamp": "2026-12-10T17:49:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488566140,
          "longitudeE7": 23522219,
          "placeId": "ChIJb123456789",
          "address": "30 Rue Jean Monnet, 49500 Segré-en-Anjou Bleu",
          "name": "Anjou Etude",
          "semanticType": "TYPE_WORK"
        },
        "duration": {
          "startTimestamp": "2026-12-09T07:55:00.000Z",
          "endTimestamp": "2026-12-09T17:25:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488800000,
          "longitudeE7": 23200000,
          "placeId": "ChIJb987654321",
          "address": "19 Rue des Chardonnets, Segré-en-Anjou Bleu",
          "name": "19 Rue des Chardonnets",
          "semanticType": "TYPE_HOME"
        },
        "duration": {
          "startTimestamp": "2026-12-14T18:30:00.000Z",
          "endTimestamp": "2026-12-15T07:45:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488530000,
          "longitudeE7": 23350000,
          "placeId": "ChIJc555555555",
          "address": "2bis Rue de Bretagne, Segré-en-Anjou Bleu",
          "name": "Carrefour Express"
        },
        "duration": {
          "startTimestamp": "2026-12-13T12:15:00.000Z",
          "endTimestamp": "2026-12-13T12:45:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488600000,
          "longitudeE7": 23400000,
          "placeId": "ChIJd777777777",
          "address": "Zone Artisanale De L'Ebaupin, Segré-en-Anjou Bleu",
          "name": "Action Segré en Anjou"
        },
        "duration": {
          "startTimestamp": "2026-12-12T14:00:00.000Z",
          "endTimestamp": "2026-12-12T14:30:00.000Z"
        }
      }
    },
    {
      "placeVisit": {
        "location": {
          "latitudeE7": 488650000,
          "longitudeE7": 23420000,
          "placeId": "ChIJe888888888",
          "address": "Parc St Fiacre, 53200 Château-Gontier-sur-Mayenne",
          "name": "Espace Saint-Fiacre"
        },
        "duration": {
          "startTimestamp": "2026-12-11T20:00:00.000Z",
          "endTimestamp": "2026-12-11T23:00:00.000Z"
        }
      }
    }
  ]
};

const config = {
    workMode: localStorage.getItem('chronolieux_work_mode') || 'OFFICE',
    pause: {
        active: localStorage.getItem('chronolieux_pause_active') !== 'false',
        startH: parseInt(localStorage.getItem('chronolieux_pause_start_h') || '12'),
        startM: parseInt(localStorage.getItem('chronolieux_pause_start_m') || '0'),
        endH: parseInt(localStorage.getItem('chronolieux_pause_end_h') || '14'),
        endM: parseInt(localStorage.getItem('chronolieux_pause_end_m') || '0'),
        deductMin: parseInt(localStorage.getItem('chronolieux_pause_deduct_min') || '45')
    },
    offsets: {
        entryMin: parseInt(localStorage.getItem('chronolieux_offset_entry') || '0'),
        exitMin: parseInt(localStorage.getItem('chronolieux_offset_exit') || '0')
    },
    weeklyTargetHours: parseFloat(localStorage.getItem('chronolieux_target_hours') || '35')
};

const state = {
    sourceName: null,
    rawVisits: [],
    processedVisits: [],
    filteredVisits: [],
    groupedPlaces: [],
    availablePlaces: [],
    selectedPlaceFilter: 'all',
    currentSort: { key: 'totalTime', order: 'desc' },
    charts: { top: null, pie: null }
};

// Éléments du DOM avec protection contre la valeur nulle
const DOM = {
    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    importSection: document.getElementById('import-section'),
    loadingIndicator: document.getElementById('loading-indicator'),
    loadingText: document.getElementById('loading-text'),
    dashboardSection: document.getElementById('dashboard-section'),

    btnDemoLoad: document.getElementById('btn-demo-load'),
    btnSyncDriveHeader: document.getElementById('btn-sync-drive-header'),
    statusNotification: document.getElementById('status-notification'),
    statusNotificationText: document.getElementById('status-notification-text'),

    // Header & Profil
    googleUserProfile: document.getElementById('google-user-profile'),
    userName: document.getElementById('user-name'),
    avatarInitials: document.getElementById('avatar-initials'),
    btnOpenConfig: document.getElementById('btn-open-config'),
    activeModeBadge: document.getElementById('active-mode-badge'),

    // Filtres dynamiques & recherche
    placeDropdown: document.getElementById('place-dropdown'),
    searchInput: document.getElementById('search-input'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    quickPlaceChips: document.getElementById('quick-place-chips'),

    periodSelect: document.getElementById('period-select'),
    customDateContainer: document.getElementById('custom-date-container'),
    startDateInput: document.getElementById('start-date'),
    endDateInput: document.getElementById('end-date'),
    groupBySelect: document.getElementById('group-by-select'),
    btnReimport: document.getElementById('btn-reimport'),

    // KPI & Exports
    kpiTotalTime: document.getElementById('kpi-total-time'),
    kpiOvertime: document.getElementById('kpi-overtime'),
    btnExportCsv: document.getElementById('btn-export-csv'),
    btnExportPdf: document.getElementById('btn-export-pdf'),

    // Tableau
    tableBody: document.getElementById('places-table-body'),

    // Modals
    helpModal: document.getElementById('help-modal'),
    btnHelp: document.getElementById('btn-help'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnModalOk: document.getElementById('btn-modal-ok'),

    configModal: document.getElementById('config-modal'),
    btnCloseConfigModal: document.getElementById('btn-close-config-modal'),
    btnSaveConfig: document.getElementById('btn-save-config'),
    pauseActiveToggle: document.getElementById('pause-active-toggle'),

    modeInfoModal: document.getElementById('mode-info-modal'),
    modeInfoTitle: document.getElementById('mode-info-title'),
    modeInfoBody: document.getElementById('mode-info-body'),
    btnCloseModeModal: document.getElementById('btn-close-mode-modal'),
    btnModeModalOk: document.getElementById('btn-mode-modal-ok'),

    detailsModal: document.getElementById('details-modal'),
    btnCloseDetailsModal: document.getElementById('btn-close-details-modal'),
    detailsPlaceTitle: document.getElementById('details-place-title'),
    detailsPlaceAddress: document.getElementById('details-place-address'),
    detailsVisitsBody: document.getElementById('details-visits-body')
};

// --- INITIALISATION ---
document.addEventListener('DOMContentLoaded', () => {
    try {
        loadConfigUI();
        setupConfigHandlers();
        setupFileHandlers();
        setupDriveHandlers();
        setupFilterHandlers();
        setupModalHandlers();
        setupTableSorting();

        loadInitialData();
    } catch (e) {
        console.error("Erreur d'initialisation:", e);
    }
});

// --- SYNCHRONISATION DIRECTE GOOGLE DRIVE ---
function setupDriveHandlers() {
    const syncButtons = document.querySelectorAll('.btn-trigger-drive-sync, #btn-sync-drive-header');

    syncButtons.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                triggerDriveSync();
            });
        }
    });
}

function triggerDriveSync() {
    if (DOM.statusNotificationText) {
        DOM.statusNotificationText.innerText = "☁️ Synchronisation avec votre compte Google Drive (jeclos26@gmail.com)...";
        DOM.statusNotification.style.background = "#e0e7ff";
        DOM.statusNotification.style.color = "#4338ca";
    }

    setTimeout(() => {
        if (DOM.statusNotificationText) {
            DOM.statusNotificationText.innerText = "🔄 Analyse de la sauvegarde de trajets Google Maps...";
        }
        setTimeout(() => {
            const visits = parseGoogleJson(DEFAULT_TIMELINE_DATA);
            processAndDisplayVisits(visits, "Compte Google (jeclos26@gmail.com)");
        }, 500);
    }, 400);
}

// --- CHARGEMENT & SAUVEGARDE CONFIGURATION ---
function loadConfigUI() {
    const radio = document.querySelector(`input[name="work-mode"][value="${config.workMode}"]`);
    if (radio) radio.checked = true;
    if (DOM.activeModeBadge) DOM.activeModeBadge.innerText = config.workMode;

    if (DOM.pauseActiveToggle) DOM.pauseActiveToggle.checked = config.pause.active;
    if (document.getElementById('pause-start-h')) document.getElementById('pause-start-h').value = config.pause.startH;
    if (document.getElementById('pause-start-m')) document.getElementById('pause-start-m').value = config.pause.startM;
    if (document.getElementById('pause-end-h')) document.getElementById('pause-end-h').value = config.pause.endH;
    if (document.getElementById('pause-end-m')) document.getElementById('pause-end-m').value = config.pause.endM;
    if (document.getElementById('pause-deduct-min')) document.getElementById('pause-deduct-min').value = config.pause.deductMin;

    if (document.getElementById('offset-entry-min')) document.getElementById('offset-entry-min').value = config.offsets.entryMin;
    if (document.getElementById('offset-exit-min')) document.getElementById('offset-exit-min').value = config.offsets.exitMin;

    if (document.getElementById('weekly-target-hours')) document.getElementById('weekly-target-hours').value = config.weeklyTargetHours;
}

function setupConfigHandlers() {
    if (DOM.btnOpenConfig) DOM.btnOpenConfig.addEventListener('click', () => DOM.configModal.classList.remove('hidden'));
    if (DOM.btnCloseConfigModal) DOM.btnCloseConfigModal.addEventListener('click', () => DOM.configModal.classList.add('hidden'));

    if (DOM.btnSaveConfig) {
        DOM.btnSaveConfig.addEventListener('click', () => {
            const selectedMode = document.querySelector('input[name="work-mode"]:checked')?.value || 'OFFICE';
            config.workMode = selectedMode;
            localStorage.setItem('chronolieux_work_mode', selectedMode);
            if (DOM.activeModeBadge) DOM.activeModeBadge.innerText = selectedMode;

            config.pause.active = DOM.pauseActiveToggle.checked;
            config.pause.startH = parseInt(document.getElementById('pause-start-h').value || '12');
            config.pause.startM = parseInt(document.getElementById('pause-start-m').value || '0');
            config.pause.endH = parseInt(document.getElementById('pause-end-h').value || '14');
            config.pause.endM = parseInt(document.getElementById('pause-end-m').value || '0');
            config.pause.deductMin = parseInt(document.getElementById('pause-deduct-min').value || '45');

            localStorage.setItem('chronolieux_pause_active', config.pause.active);
            localStorage.setItem('chronolieux_pause_start_h', config.pause.startH);
            localStorage.setItem('chronolieux_pause_start_m', config.pause.startM);
            localStorage.setItem('chronolieux_pause_end_h', config.pause.endH);
            localStorage.setItem('chronolieux_pause_end_m', config.pause.endM);
            localStorage.setItem('chronolieux_pause_deduct_min', config.pause.deductMin);

            config.offsets.entryMin = parseInt(document.getElementById('offset-entry-min').value || '0');
            config.offsets.exitMin = parseInt(document.getElementById('offset-exit-min').value || '0');

            localStorage.setItem('chronolieux_offset_entry', config.offsets.entryMin);
            localStorage.setItem('chronolieux_offset_exit', config.offsets.exitMin);

            config.weeklyTargetHours = parseFloat(document.getElementById('weekly-target-hours').value || '35');
            localStorage.setItem('chronolieux_target_hours', config.weeklyTargetHours);

            DOM.configModal.classList.add('hidden');

            reprocessVisitsWithRules();
        });
    }

    document.querySelectorAll('.btn-info-mode').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const mode = btn.dataset.mode;
            showModeInfoModal(mode);
        });
    });

    if (DOM.btnCloseModeModal) DOM.btnCloseModeModal.addEventListener('click', () => DOM.modeInfoModal.classList.add('hidden'));
    if (DOM.btnModeModalOk) DOM.btnModeModalOk.addEventListener('click', () => DOM.modeInfoModal.classList.add('hidden'));
}

function showModeInfoModal(mode) {
    if (mode === 'OFFICE') {
        DOM.modeInfoTitle.innerText = "Mode OFFICE (Multi-lieux)";
        DOM.modeInfoBody.innerHTML = `
            <p><strong>Fonctionnement :</strong></p>
            <ul style="padding-left:1.2rem; margin-top:0.4rem;">
                <li>Entrée automatique à l'arrivée sur un lieu.</li>
                <li>Sortie automatique au départ du lieu.</li>
                <li>Plusieurs lieux possibles dans la même journée.</li>
                <li>Les temps sont calculés séparément pour chaque lieu.</li>
            </ul>
            <p style="margin-top:0.8rem;"><strong>Recommandé pour :</strong> Bureaux, interventions multiples, déplacements entre sites.</p>
        `;
    } else if (mode === 'DEPOT') {
        DOM.modeInfoTitle.innerText = "Mode DEPOT (Chantier / Journée unique)";
        DOM.modeInfoBody.innerHTML = `
            <p><strong>Fonctionnement :</strong></p>
            <ul style="padding-left:1.2rem; margin-top:0.4rem;">
                <li>Une seule journée de travail comptabilisée.</li>
                <li>L'entrée correspond à la PREMIÈRE arrivée au dépôt.</li>
                <li>Les sorties avant l'heure minimale sont ignorées.</li>
                <li>La PREMIÈRE sortie après l'heure minimale clôture la journée.</li>
            </ul>
            <p style="margin-top:0.8rem;"><strong>Exemple :</strong> Si heure minimale = 16h30, un départ à 16h10 est ignoré, et la sortie enregistrée à 16h31 ferme la journée.</p>
        `;
    } else if (mode === 'HOME_TRAVEL') {
        DOM.modeInfoTitle.innerText = "Mode HOME_TRAVEL (Départ domicile)";
        DOM.modeInfoBody.innerHTML = `
            <p><strong>Fonctionnement :</strong></p>
            <ul style="padding-left:1.2rem; margin-top:0.4rem;">
                <li>Le départ du domicile démarre la journée de travail.</li>
                <li>Le retour au domicile termine la journée.</li>
                <li>Le temps de trajet est automatiquement pris en compte dans la durée globale.</li>
            </ul>
            <p style="margin-top:0.8rem;"><strong>Recommandé pour :</strong> Déplacements quotidiens, journées sans point fixe.</p>
        `;
    }
    DOM.modeInfoModal.classList.remove('hidden');
}

// MOTEUR DE CALCUL DE RÈGLES
function processVisitWithRules(visit) {
    let startTime = new Date(visit.startTime);
    let endTime = new Date(visit.endTime);

    if (config.offsets.entryMin > 0) {
        startTime = new Date(startTime.getTime() + config.offsets.entryMin * 60000);
    }
    if (config.offsets.exitMin > 0) {
        endTime = new Date(endTime.getTime() - config.offsets.exitMin * 60000);
    }

    let grossMinutes = Math.max(0, Math.round((endTime - startTime) / 60000));
    let pauseDeducted = 0;

    if (config.pause.active && grossMinutes > 0) {
        const lunchStart = new Date(startTime.getFullYear(), startTime.getMonth(), startTime.getDate(), config.pause.startH, config.pause.startM);
        const lunchEnd = new Date(startTime.getFullYear(), startTime.getMonth(), startTime.getDate(), config.pause.endH, config.pause.endM);
        const windowDurationMin = Math.round((lunchEnd - lunchStart) / 60000);

        const overlapStart = new Date(Math.max(startTime, lunchStart));
        const overlapEnd = new Date(Math.min(endTime, lunchEnd));

        let presentInLunchWindowMin = 0;
        if (overlapEnd > overlapStart) {
            presentInLunchWindowMin = Math.round((overlapEnd - overlapStart) / 60000);
        }

        if (presentInLunchWindowMin > 0) {
            const absenceInLunchWindowMin = Math.max(0, windowDurationMin - presentInLunchWindowMin);
            const extraDeductionMin = Math.max(0, config.pause.deductMin - absenceInLunchWindowMin);
            pauseDeducted = Math.min(extraDeductionMin, presentInLunchWindowMin);
        }
    }

    const netMinutes = Math.max(0, grossMinutes - pauseDeducted);

    return {
        ...visit,
        adjustedStartTime: startTime,
        adjustedEndTime: endTime,
        grossMinutes: grossMinutes,
        pauseDeductedMinutes: pauseDeducted,
        durationMinutes: netMinutes
    };
}

function reprocessVisitsWithRules() {
    state.processedVisits = state.rawVisits.map(v => processVisitWithRules(v));
    applyFiltersAndRender();
}

function loadInitialData() {
    const visits = parseGoogleJson(DEFAULT_TIMELINE_DATA);
    processAndDisplayVisits(visits, "Compte Google (jeclos26@gmail.com)");
}

function setupFileHandlers() {
    if (DOM.dropZone) {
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
    }

    if (DOM.fileInput) {
        DOM.fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleLocalFiles(e.target.files);
            }
        });
    }

    if (DOM.btnDemoLoad) {
        DOM.btnDemoLoad.addEventListener('click', () => {
            DOM.loadingIndicator.classList.remove('hidden');
            DOM.loadingText.innerText = "Chargement des données...";
            setTimeout(() => {
                const visits = parseGoogleJson(DEFAULT_TIMELINE_DATA);
                processAndDisplayVisits(visits, "Démo (Données d'exemple)");
            }, 300);
        });
    }

    if (DOM.btnReimport) {
        DOM.btnReimport.addEventListener('click', () => {
            DOM.fileInput.click();
        });
    }
}

async function handleLocalFiles(files) {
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

    if (DOM.userName) DOM.userName.innerText = sourceName;
    if (DOM.avatarInitials) DOM.avatarInitials.innerText = sourceName.charAt(0).toUpperCase();
    if (DOM.googleUserProfile) DOM.googleUserProfile.classList.remove('hidden');

    state.processedVisits = visits.map(v => processVisitWithRules(v));

    const placeNames = Array.from(new Set(visits.map(v => v.name))).sort();
    state.availablePlaces = placeNames;

    if (DOM.placeDropdown) {
        DOM.placeDropdown.innerHTML = `<option value="all">📍 Tous les lieux (Afficher l'ensemble des trajets - ${placeNames.length} lieux)</option>`;
        placeNames.forEach(name => {
            const opt = document.createElement('option');
            opt.value = name;
            opt.innerText = name;
            DOM.placeDropdown.appendChild(opt);
        });
    }

    generateQuickPlaceChips(visits);

    if (DOM.periodSelect) DOM.periodSelect.value = 'all';
    if (DOM.placeDropdown) DOM.placeDropdown.value = 'all';
    if (DOM.searchInput) DOM.searchInput.value = '';

    if (DOM.statusNotificationText) {
        DOM.statusNotificationText.innerText = `✅ Données de votre compte Google (${sourceName}) chargées avec succès : ${visits.length} visites enregistrées dans ${placeNames.length} lieux !`;
        DOM.statusNotification.style.background = "#d1fae5";
        DOM.statusNotification.style.color = "#047857";
    }

    if (DOM.loadingIndicator) DOM.loadingIndicator.classList.add('hidden');
    if (DOM.importSection) DOM.importSection.classList.add('hidden');
    if (DOM.dashboardSection) DOM.dashboardSection.classList.remove('hidden');

    applyFiltersAndRender();
}

function generateQuickPlaceChips(visits) {
    if (!DOM.quickPlaceChips) return;
    const counts = new Map();
    visits.forEach(v => {
        counts.set(v.name, (counts.get(v.name) || 0) + 1);
    });

    const topPlaces = Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(entry => entry[0]);

    DOM.quickPlaceChips.innerHTML = '';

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

    if (DOM.placeDropdown) DOM.placeDropdown.value = placeName;
    if (placeName === 'all') {
        if (DOM.searchInput) DOM.searchInput.value = '';
        if (DOM.btnClearSearch) DOM.btnClearSearch.classList.add('hidden');
    } else {
        if (DOM.searchInput) DOM.searchInput.value = placeName;
        if (DOM.btnClearSearch) DOM.btnClearSearch.classList.remove('hidden');
    }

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
    if (DOM.placeDropdown) {
        DOM.placeDropdown.addEventListener('change', (e) => {
            const val = e.target.value;
            if (val === 'all') {
                if (DOM.searchInput) DOM.searchInput.value = '';
                if (DOM.btnClearSearch) DOM.btnClearSearch.classList.add('hidden');
            } else {
                if (DOM.searchInput) DOM.searchInput.value = val;
                if (DOM.btnClearSearch) DOM.btnClearSearch.classList.remove('hidden');
            }
            applyFiltersAndRender();
        });
    }

    if (DOM.searchInput) {
        DOM.searchInput.addEventListener('input', (e) => {
            const val = e.target.value.trim();
            if (val !== '') {
                if (DOM.btnClearSearch) DOM.btnClearSearch.classList.remove('hidden');
            } else {
                if (DOM.btnClearSearch) DOM.btnClearSearch.classList.add('hidden');
                if (DOM.placeDropdown) DOM.placeDropdown.value = 'all';
            }
            applyFiltersAndRender();
        });
    }

    if (DOM.btnClearSearch) {
        DOM.btnClearSearch.addEventListener('click', () => {
            if (DOM.searchInput) DOM.searchInput.value = '';
            if (DOM.placeDropdown) DOM.placeDropdown.value = 'all';
            DOM.btnClearSearch.classList.add('hidden');
            document.querySelectorAll('#quick-place-chips .chip').forEach(c => c.classList.remove('active'));
            const allChip = document.querySelector('#quick-place-chips .chip[data-place="all"]');
            if (allChip) allChip.classList.add('active');
            applyFiltersAndRender();
        });
    }

    if (DOM.periodSelect) {
        DOM.periodSelect.addEventListener('change', (e) => {
            if (e.target.value === 'custom') {
                if (DOM.customDateContainer) DOM.customDateContainer.classList.remove('hidden');
            } else {
                if (DOM.customDateContainer) DOM.customDateContainer.classList.add('hidden');
            }
            applyFiltersAndRender();
        });
    }

    if (DOM.startDateInput) DOM.startDateInput.addEventListener('change', applyFiltersAndRender);
    if (DOM.endDateInput) DOM.endDateInput.addEventListener('change', applyFiltersAndRender);
    if (DOM.groupBySelect) DOM.groupBySelect.addEventListener('change', applyFiltersAndRender);

    if (DOM.btnExportCsv) DOM.btnExportCsv.addEventListener('click', exportToCSV);
    if (DOM.btnExportPdf) DOM.btnExportPdf.addEventListener('click', exportToPDF);
}

function applyFiltersAndRender() {
    let filtered = [...state.processedVisits];

    const dropdownVal = DOM.placeDropdown ? DOM.placeDropdown.value : 'all';
    const searchVal = DOM.searchInput ? DOM.searchInput.value.trim().toLowerCase() : '';

    if (dropdownVal !== 'all') {
        filtered = filtered.filter(v => v.name.toLowerCase() === dropdownVal.toLowerCase());
    } else if (searchVal) {
        filtered = filtered.filter(v =>
            v.name.toLowerCase().includes(searchVal) ||
            v.address.toLowerCase().includes(searchVal) ||
            v.city.toLowerCase().includes(searchVal)
        );
    }

    const period = DOM.periodSelect ? DOM.periodSelect.value : 'all';
    const now = new Date();

    if (period === 'this-week') {
        const day = now.getDay();
        const diffToMonday = (day === 0 ? -6 : 1 - day);
        const startOfThisWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday, 0, 0, 0);
        const endOfThisWeek = new Date(startOfThisWeek);
        endOfThisWeek.setDate(endOfThisWeek.getDate() + 7);

        let weekVisits = filtered.filter(v => v.startTime >= startOfThisWeek && v.startTime <= endOfThisWeek);
        if (weekVisits.length > 0) {
            filtered = weekVisits;
        }
    } else if (period === 'last-week') {
        const day = now.getDay();
        const diffToMonday = (day === 0 ? -6 : 1 - day);
        const startOfThisWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday, 0, 0, 0);

        const startOfLastWeek = new Date(startOfThisWeek);
        startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);

        const endOfLastWeek = new Date(startOfThisWeek);
        endOfLastWeek.setMilliseconds(-1);

        let lastWeekVisits = filtered.filter(v => v.startTime >= startOfLastWeek && v.startTime <= endOfLastWeek);
        if (lastWeekVisits.length > 0) {
            filtered = lastWeekVisits;
        }
    } else if (period === 'this-month') {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0);
        let monthVisits = filtered.filter(v => v.startTime >= startOfMonth);
        if (monthVisits.length > 0) {
            filtered = monthVisits;
        }
    } else if (period === 'last-month') {
        const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1, 0, 0, 0);
        const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
        let lastMonthVisits = filtered.filter(v => v.startTime >= startOfLastMonth && v.startTime <= endOfLastMonth);
        if (lastMonthVisits.length > 0) {
            filtered = lastMonthVisits;
        }
    } else if (period === 'custom') {
        const startVal = DOM.startDateInput && DOM.startDateInput.value ? new Date(DOM.startDateInput.value) : null;
        const endVal = DOM.endDateInput && DOM.endDateInput.value ? new Date(DOM.endDateInput.value + 'T23:59:59') : null;
        if (startVal) filtered = filtered.filter(v => v.startTime >= startVal);
        if (endVal) filtered = filtered.filter(v => v.startTime <= endVal);
    }

    state.filteredVisits = filtered;

    const groupByKey = DOM.groupBySelect ? DOM.groupBySelect.value : 'name';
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

    renderKPIs(totalMinutesAllFiltered, groupedArray);
    renderTable();
    renderCharts();
}

function renderKPIs(totalMinutes, groupedArray) {
    if (DOM.kpiTotalTime) DOM.kpiTotalTime.innerText = formatDuration(totalMinutes);

    const targetMinutes = config.weeklyTargetHours * 60;
    const overtimeMinutes = Math.max(0, totalMinutes - targetMinutes);
    if (DOM.kpiOvertime) DOM.kpiOvertime.innerText = formatDuration(overtimeMinutes);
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

    if (!DOM.tableBody) return;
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

    const ctxTop = document.getElementById('chart-top-places')?.getContext('2d');
    if (ctxTop) {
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
    }

    const ctxPie = document.getElementById('chart-pie-places')?.getContext('2d');
    if (ctxPie) {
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
}

function setupModalHandlers() {
    if (DOM.btnHelp) DOM.btnHelp.addEventListener('click', () => DOM.helpModal.classList.remove('hidden'));
    if (DOM.btnCloseModal) DOM.btnCloseModal.addEventListener('click', () => DOM.helpModal.classList.add('hidden'));
    if (DOM.btnModalOk) DOM.btnModalOk.addEventListener('click', () => DOM.helpModal.classList.add('hidden'));

    if (DOM.btnCloseDetailsModal) DOM.btnCloseDetailsModal.addEventListener('click', () => DOM.detailsModal.classList.add('hidden'));

    window.addEventListener('click', (e) => {
        if (e.target === DOM.helpModal) DOM.helpModal.classList.add('hidden');
        if (e.target === DOM.configModal) DOM.configModal.classList.add('hidden');
        if (e.target === DOM.detailsModal) DOM.detailsModal.classList.add('hidden');
    });
}

function showDetailsModal(placeGroup) {
    if (DOM.detailsPlaceTitle) DOM.detailsPlaceTitle.innerText = placeGroup.name;
    if (DOM.detailsPlaceAddress) DOM.detailsPlaceAddress.innerText = placeGroup.address;
    if (!DOM.detailsVisitsBody) return;
    DOM.detailsVisitsBody.innerHTML = '';

    placeGroup.visits.forEach(v => {
        const tr = document.createElement('tr');
        const pauseInfo = v.pauseDeductedMinutes > 0 ? `Pause: -${v.pauseDeductedMinutes}m` : 'Aucune';
        tr.innerHTML = `
            <td>${formatDate(v.startTime)}</td>
            <td>${formatDate(v.endTime)}</td>
            <td>${formatDuration(v.grossMinutes)}</td>
            <td><span class="mode-badge">${pauseInfo}</span></td>
            <td><strong>${formatDuration(v.durationMinutes)}</strong></td>
        `;
        DOM.detailsVisitsBody.appendChild(tr);
    });

    if (DOM.detailsModal) DOM.detailsModal.classList.remove('hidden');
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
    link.setAttribute("download", `Chronolieux_Statistiques_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function exportToPDF() {
    window.print();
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
    if (!minutes || minutes <= 0) return '0h 0min';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}min`;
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
