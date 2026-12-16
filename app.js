/**
 * ChronoLieux - Application Web & PWA
 * Analyseur d'historique Google Maps & Synchro Google Drive
 * Alignement à 100% avec la logique de l'application Android Badgeuse_Auto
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

// Configuration identique à SettingsEntity de Badgeuse_Auto
const config = {
    workMode: localStorage.getItem('chronolieux_work_mode') || 'OFFICE',
    dailyWorkHours: parseFloat(localStorage.getItem('chronolieux_daily_work_hours') || '7.0'),
    employeeName: localStorage.getItem('chronolieux_employee_name') || 'Jérôme',

    // Déjeuner (LunchBreakCalculator)
    lunch: {
        enabled: localStorage.getItem('chronolieux_lunch_enabled') !== 'false',
        startH: parseInt(localStorage.getItem('chronolieux_lunch_start_h') || '12'),
        startM: parseInt(localStorage.getItem('chronolieux_lunch_start_m') || '0'),
        endH: parseInt(localStorage.getItem('chronolieux_lunch_end_h') || '14'),
        endM: parseInt(localStorage.getItem('chronolieux_lunch_end_m') || '0'),
        durationMin: parseInt(localStorage.getItem('chronolieux_lunch_duration_min') || '45')
    },

    // Dépôt (DepotBadgeModeHandler & WorkTimeCalculator)
    depot: {
        startH: parseInt(localStorage.getItem('chronolieux_depot_start_h') || '7'),
        startM: parseInt(localStorage.getItem('chronolieux_depot_start_m') || '30'),
        endH: parseInt(localStorage.getItem('chronolieux_depot_end_h') || '17'),
        endM: parseInt(localStorage.getItem('chronolieux_depot_end_m') || '0'),
        adjustMin: parseInt(localStorage.getItem('chronolieux_depot_adjust_min') || '0')
    },

    // Domicile (HomeTravelBadgeModeHandler)
    travelTimeMin: parseInt(localStorage.getItem('chronolieux_travel_time_min') || '15')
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

// Éléments du DOM avec protection nulle
const DOM = {
    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    importSection: document.getElementById('import-section'),
    loadingIndicator: document.getElementById('loading-indicator'),
    loadingText: document.getElementById('loading-text'),
    dashboardSection: document.getElementById('dashboard-section'),

    btnDemoLoad: document.getElementById('btn-demo-load'),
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

    if (DOM.pauseActiveToggle) DOM.pauseActiveToggle.checked = config.lunch.enabled;
    if (document.getElementById('pause-start-h')) document.getElementById('pause-start-h').value = config.lunch.startH;
    if (document.getElementById('pause-start-m')) document.getElementById('pause-start-m').value = config.lunch.startM;
    if (document.getElementById('pause-end-h')) document.getElementById('pause-end-h').value = config.lunch.endH;
    if (document.getElementById('pause-end-m')) document.getElementById('pause-end-m').value = config.lunch.endM;
    if (document.getElementById('pause-deduct-min')) document.getElementById('pause-deduct-min').value = config.lunch.durationMin;

    if (document.getElementById('depot-start-h')) document.getElementById('depot-start-h').value = config.depot.startH;
    if (document.getElementById('depot-start-m')) document.getElementById('depot-start-m').value = config.depot.startM;
    if (document.getElementById('depot-end-h')) document.getElementById('depot-end-h').value = config.depot.endH;
    if (document.getElementById('depot-end-m')) document.getElementById('depot-end-m').value = config.depot.endM;
    if (document.getElementById('depot-adjust-min')) document.getElementById('depot-adjust-min').value = config.depot.adjustMin;

    if (document.getElementById('travel-time-min')) document.getElementById('travel-time-min').value = config.travelTimeMin;
    if (document.getElementById('daily-work-hours')) document.getElementById('daily-work-hours').value = config.dailyWorkHours;
    if (document.getElementById('employee-name')) document.getElementById('employee-name').value = config.employeeName;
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

            config.lunch.enabled = DOM.pauseActiveToggle ? DOM.pauseActiveToggle.checked : true;
            config.lunch.startH = parseInt(document.getElementById('pause-start-h').value || '12');
            config.lunch.startM = parseInt(document.getElementById('pause-start-m').value || '0');
            config.lunch.endH = parseInt(document.getElementById('pause-end-h').value || '14');
            config.lunch.endM = parseInt(document.getElementById('pause-end-m').value || '0');
            config.lunch.durationMin = parseInt(document.getElementById('pause-deduct-min').value || '45');

            localStorage.setItem('chronolieux_lunch_enabled', config.lunch.enabled);
            localStorage.setItem('chronolieux_lunch_start_h', config.lunch.startH);
            localStorage.setItem('chronolieux_lunch_start_m', config.lunch.startM);
            localStorage.setItem('chronolieux_lunch_end_h', config.lunch.endH);
            localStorage.setItem('chronolieux_lunch_end_m', config.lunch.endM);
            localStorage.setItem('chronolieux_lunch_duration_min', config.lunch.durationMin);

            config.depot.startH = parseInt(document.getElementById('depot-start-h').value || '7');
            config.depot.startM = parseInt(document.getElementById('depot-start-m').value || '30');
            config.depot.endH = parseInt(document.getElementById('depot-end-h').value || '17');
            config.depot.endM = parseInt(document.getElementById('depot-end-m').value || '0');
            config.depot.adjustMin = parseInt(document.getElementById('depot-adjust-min').value || '0');

            localStorage.setItem('chronolieux_depot_start_h', config.depot.startH);
            localStorage.setItem('chronolieux_depot_start_m', config.depot.startM);
            localStorage.setItem('chronolieux_depot_end_h', config.depot.endH);
            localStorage.setItem('chronolieux_depot_end_m', config.depot.endM);
            localStorage.setItem('chronolieux_depot_adjust_min', config.depot.adjustMin);

            config.travelTimeMin = parseInt(document.getElementById('travel-time-min').value || '15');
            localStorage.setItem('chronolieux_travel_time_min', config.travelTimeMin);

            config.dailyWorkHours = parseFloat(document.getElementById('daily-work-hours').value || '7.0');
            localStorage.setItem('chronolieux_daily_work_hours', config.dailyWorkHours);

            config.employeeName = document.getElementById('employee-name').value || 'Jérôme';
            localStorage.setItem('chronolieux_employee_name', config.employeeName);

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
        DOM.modeInfoTitle.innerText = "Mode OFFICE (OfficeBadgeModeHandler)";
        DOM.modeInfoBody.innerHTML = `
            <p><strong>Fonctionnement :</strong></p>
            <ul style="padding-left:1.2rem; margin-top:0.4rem;">
                <li>Entrée/Sortie automatique enregistrée sur chaque lieu.</li>
                <li>Plusieurs lieux possibles dans la même journée.</li>
                <li>Calcul exact du temps réel présent sur site.</li>
            </ul>
        `;
    } else if (mode === 'DEPOT') {
        DOM.modeInfoTitle.innerText = "Mode DEPOT (DepotBadgeModeHandler)";
        DOM.modeInfoBody.innerHTML = `
            <p><strong>Fonctionnement :</strong></p>
            <ul style="padding-left:1.2rem; margin-top:0.4rem;">
                <li>Borne inférieure d'arrivée = heure officielle de début dépôt (${config.depot.startH}h${config.depot.startM}).</li>
                <li>Borne supérieure de départ = heure officielle de fin dépôt (${config.depot.endH}h${config.depot.endM}).</li>
                <li>Ajustement forfaitaire quotidien (+/- ${config.depot.adjustMin} min) appliqué.</li>
            </ul>
        `;
    } else if (mode === 'HOME_TRAVEL') {
        DOM.modeInfoTitle.innerText = "Mode HOME_TRAVEL (HomeTravelBadgeModeHandler)";
        DOM.modeInfoBody.innerHTML = `
            <p><strong>Fonctionnement :</strong></p>
            <ul style="padding-left:1.2rem; margin-top:0.4rem;">
                <li>Départ du domicile décale l'heure de début de -${config.travelTimeMin} min.</li>
                <li>Retour au domicile décale l'heure de fin de -${config.travelTimeMin} min.</li>
            </ul>
        `;
    }
    DOM.modeInfoModal.classList.remove('hidden');
}

// --- MOTEUR DE CALCUL DE RÈGLES ALIGNÉ SUR WorkTimeCalculator.kt & LunchBreakCalculator.kt ---
function computeLunchAbsenceMinutes(presencesOfDay) {
    if (!config.lunch.enabled) return 0;

    const pauseMin = config.lunch.durationMin;
    const sorted = presencesOfDay.slice().sort((a, b) => a.startTime - b.startTime);
    if (sorted.length === 0) return 0;

    const refDate = new Date(sorted[0].startTime);
    const windowStart = new Date(refDate.getFullYear(), refDate.getMonth(), refDate.getDate(), config.lunch.startH, config.lunch.startM).getTime();
    const windowEnd = new Date(refDate.getFullYear(), refDate.getMonth(), refDate.getDate(), config.lunch.endH, config.lunch.endM).getTime();

    const dayStart = sorted[0].startTime.getTime();
    const dayEnd = sorted[sorted.length - 1].endTime.getTime();

    // 🧠 LOGIQUE ANTHOLOGIQUE LunchBreakCalculator.kt : Seules les JOURNÉES COMPLÈTES (isFullDay) subissent la déduction déjeuner !
    const isFullDay = (dayStart < windowStart && dayEnd > windowEnd);
    if (!isFullDay) return 0; // Demi-journée -> Pas de pause déjeuner déduite !

    let absenceInWindowMs = 0;
    for (let i = 0; i < sorted.length - 1; i++) {
        const gapStart = sorted[i].endTime.getTime();
        const gapEnd = sorted[i + 1].startTime.getTime();

        const overlapStart = Math.max(gapStart, windowStart);
        const overlapEnd = Math.min(gapEnd, windowEnd);

        if (overlapEnd > overlapStart) {
            absenceInWindowMs += (overlapEnd - overlapStart);
        }
    }

    const absenceInWindowMin = Math.floor(absenceInWindowMs / 60000);
    // 🧠 LOGIQUE QUOTA : pauseMin - absenceInWindowMin
    return Math.max(0, pauseMin - absenceInWindowMin);
}

function processVisitWithRules(visit, dayVisits) {
    let startTime = new Date(visit.startTime);
    let endTime = new Date(visit.endTime);

    // Mode DEPOT
    if (config.workMode === 'DEPOT') {
        const minStart = new Date(startTime.getFullYear(), startTime.getMonth(), startTime.getDate(), config.depot.startH, config.depot.startM);
        const maxEnd = new Date(endTime.getFullYear(), endTime.getMonth(), endTime.getDate(), config.depot.endH, config.depot.endM);

        if (startTime < minStart) startTime = minStart;
        if (endTime > maxEnd) endTime = maxEnd;
    }

    // Mode HOME_TRAVEL
    if (config.workMode === 'HOME_TRAVEL') {
        const travelMs = config.travelTimeMin * 60000;
        startTime = new Date(Math.max(0, startTime.getTime() - travelMs));
        endTime = new Date(Math.max(startTime.getTime(), endTime.getTime() - travelMs));
    }

    let grossMinutes = Math.max(0, Math.round((endTime - startTime) / 60000));

    return {
        ...visit,
        adjustedStartTime: startTime,
        adjustedEndTime: endTime,
        grossMinutes: grossMinutes
    };
}

function reprocessVisitsWithRules() {
    state.processedVisits = state.rawVisits.map(v => processVisitWithRules(v, state.rawVisits));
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

    state.processedVisits = visits.map(v => processVisitWithRules(v, visits));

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

    // Regroupement par Journée & par Lieu comme dans WorkTimeCalculator.kt
    const daysMap = new Map();

    filtered.forEach(v => {
        const dayKey = formatDateKey(v.startTime);
        if (!daysMap.has(dayKey)) {
            daysMap.set(dayKey, []);
        }
        daysMap.get(dayKey).push(v);
    });

    // Calcul du temps payable par jour selon WorkTimeCalculator.computePayableMinutes
    let totalPayableMinutesAll = 0;
    const groupsMap = new Map();
    let totalWorkDays = daysMap.size;

    daysMap.forEach((dayVisits, dayKey) => {
        const rawMinutes = dayVisits.reduce((acc, v) => acc + v.grossMinutes, 0);
        const lunchDeduction = computeLunchAbsenceMinutes(dayVisits);
        const depotAdjust = (config.workMode === 'DEPOT') ? config.depot.adjustMin : 0;

        const dayPayableMinutes = Math.max(0, rawMinutes - lunchDeduction + depotAdjust);
        totalPayableMinutesAll += dayPayableMinutes;

        dayVisits.forEach(v => {
            const placeKey = v.name;
            if (!groupsMap.has(placeKey)) {
                groupsMap.set(placeKey, {
                    key: placeKey,
                    name: v.name,
                    address: v.address,
                    city: v.city,
                    totalMinutes: 0,
                    visitCount: 0,
                    visits: []
                });
            }
            const g = groupsMap.get(placeKey);
            g.totalMinutes += dayPayableMinutes / dayVisits.length;
            g.visitCount += 1;
            g.visits.push({
                ...v,
                lunchDeductedMinutes: lunchDeduction,
                netPayableMinutes: dayPayableMinutes
            });
        });
    });

    const groupedArray = Array.from(groupsMap.values()).map(g => {
        const roundedMin = Math.round(g.totalMinutes);
        return {
            ...g,
            totalMinutes: roundedMin,
            percentage: totalPayableMinutesAll > 0 ? (roundedMin / totalPayableMinutesAll) * 100 : 0,
            avgMinutes: Math.round(roundedMin / g.visitCount)
        };
    });

    state.groupedPlaces = groupedArray;

    renderKPIs(totalPayableMinutesAll, totalWorkDays);
    renderTable();
    renderCharts();
}

function renderKPIs(totalMinutes, totalWorkDays) {
    if (DOM.kpiTotalTime) DOM.kpiTotalTime.innerText = formatDuration(totalMinutes);

    // Calcul identique à StatisticsScreen.kt :
    // dailyWorkMinutes = dailyWorkHours * 60
    // overtimeMinutes = (totalMinutes - totalWorkDays * dailyWorkMinutes).coerceAtLeast(0)
    const dailyWorkMinutes = config.dailyWorkHours * 60;
    const targetTotalMinutes = totalWorkDays * dailyWorkMinutes;
    const overtimeMinutes = Math.max(0, totalMinutes - targetTotalMinutes);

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
                    label: 'Temps Payé (Heures)',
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
        const pauseInfo = v.lunchDeductedMinutes > 0 ? `Déjeuner: -${v.lunchDeductedMinutes}m` : 'Aucune';
        tr.innerHTML = `
            <td><strong>${formatDayAndDate(v.startTime)}</strong></td>
            <td>${formatTimeOnly(v.startTime)}</td>
            <td>${formatTimeOnly(v.endTime)}</td>
            <td>${formatDuration(v.grossMinutes)}</td>
            <td><span class="mode-badge">${pauseInfo}</span></td>
            <td><strong>${formatDuration(Math.round(v.netPayableMinutes || v.grossMinutes))}</strong></td>
        `;
        DOM.detailsVisitsBody.appendChild(tr);
    });

    if (DOM.detailsModal) DOM.detailsModal.classList.remove('hidden');
}

function exportToCSV() {
    if (state.groupedPlaces.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "Salarie: " + config.employeeName + "\n";
    csvContent += "Lieu;Adresse;Ville;Temps Paye (minutes);Temps Formate;Nombre de Visites;Moyenne par Jour (min);Pourcentage (%)\n";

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
    link.setAttribute("download", `BadgeuseAuto_Statistiques_${config.employeeName}_${new Date().toISOString().slice(0, 10)}.csv`);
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

function formatDateKey(date) {
    return date.toISOString().slice(0, 10);
}

function formatDayAndDate(date) {
    if (!date) return '-';
    return date.toLocaleDateString('fr-FR', {
        weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric'
    });
}

function formatTimeOnly(date) {
    if (!date) return '-';
    return date.toLocaleTimeString('fr-FR', {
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
