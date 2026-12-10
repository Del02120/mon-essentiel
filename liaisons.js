
// MON ESSENTIEL
// Liaison entre l'agenda, l'accueil et le planning


// Récupérer les informations d'une semaine

async function recupererTypeSemaine(lundi) {

    const session = await sessionActive();

    if (!session) return null;

    const { data, error } = await db
        .from("weeks")
        .select("*")
        .eq("user_id", session.user.id)
        .eq("week_start", lundi)
        .maybeSingle();

    if (error) throw error;

    return data;
}


// Identifier les bandeaux existants

const bandeauSemaineAccueil =
    document.querySelector("#accueil .semaine");

const bandeauSemainePlanning =
    document.getElementById("type-semaine-planning");


// Sécuriser les actualisations

let numeroTypeAccueil = 0;

let numeroTypePlanning = 0;


// Afficher le type de semaine dans l'accueil

async function actualiserSemaineAccueil() {

    const numero = ++numeroTypeAccueil;

    const lundi = debutSemaine(dateLocale());

    try {

        const semaine =
            await recupererTypeSemaine(lundi);

        if (numero !== numeroTypeAccueil) return;

        if (
            document.getElementById(
                "espace-application"
            ).hidden
        ) return;

        afficherBandeauSemaine(
            bandeauSemaineAccueil,
            semaine
        );

    } catch (error) {

        if (numero !== numeroTypeAccueil) return;

        console.error(error);

        bandeauSemaineAccueil.textContent =
            "Impossible de charger le type de semaine.";
    }
}


// Afficher le type de semaine dans le planning

async function actualiserSemainePlanning() {

    const numero = ++numeroTypePlanning;

    const lundi = lundiPlanning;

    try {

        const semaine =
            await recupererTypeSemaine(lundi);

        if (
            numero !== numeroTypePlanning ||
            lundi !== lundiPlanning
        ) return;

        if (
            document.getElementById(
                "espace-application"
            ).hidden
        ) return;

        afficherBandeauSemaine(
            bandeauSemainePlanning,
            semaine
        );

    } catch (error) {

        if (numero !== numeroTypePlanning) return;

        console.error(error);

        bandeauSemainePlanning.textContent =
            "Impossible de charger le type de semaine.";
    }
}


// Intégrer les actualisations au planning

const chargerPlanningAvantLiaisons =
    chargerPlanning;

chargerPlanning = async function() {

    if (
        glisserPlanningActif ||
        sauvegardeGlisserPlanning
    ) return;

    await chargerPlanningAvantLiaisons();

    await actualiserSemainePlanning();
};


// Actualiser lors du changement d'onglet

document.querySelector('[data-page="accueil"]')
    .addEventListener(
        "click",
        actualiserSemaineAccueil
    );

const ongletPlanningLiaisons =
    document.querySelector('[data-page="planning"]');

ongletPlanningLiaisons.removeEventListener(
    "click",
    chargerPlanningSansLiaisonsReference()
);

function chargerPlanningSansLiaisonsReference() {

    return chargerPlanningAvantGlisser;
}

ongletPlanningLiaisons.addEventListener(
    "click",
    actualiserSemainePlanning
);


// Observer les changements du bandeau du planning

const observateurSemainePlanning =
    new MutationObserver(() => {

        if (
            bandeauSemainePlanning.querySelector(
                ".contenu-type-semaine"
            )
        ) return;

        if (
            bandeauSemainePlanning.textContent ===
            "Impossible de charger le type de semaine."
        ) return;

        if (
            document.getElementById(
                "espace-application"
            ).hidden
        ) return;

        actualiserSemainePlanning();
    });

observateurSemainePlanning.observe(
    bandeauSemainePlanning,
    {
        childList: true
    }
);


// Actualiser l'onglet visible

function actualiserTypesSemainesVisibles() {

    if (
        document.getElementById(
            "espace-application"
        ).hidden
    ) return;

    if (
        document.getElementById("accueil")
            .classList.contains("active")
    ) {

        actualiserSemaineAccueil();
    }

    if (
        document.getElementById("planning")
            .classList.contains("active")
    ) {

        actualiserSemainePlanning();
    }
}


// Actualiser au retour dans l'application

window.addEventListener(
    "focus",
    actualiserTypesSemainesVisibles
);

document.addEventListener(
    "visibilitychange",
    () => {

        if (!document.hidden) {

            actualiserTypesSemainesVisibles();
        }
    }
);


// Synchronisation entre les appareils

setInterval(() => {

    if (!document.hidden) {

        actualiserTypesSemainesVisibles();
    }

}, 15000);


// Gérer la connexion et la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (session) {

        setTimeout(
            actualiserTypesSemainesVisibles,
            0
        );

    } else {

        numeroTypeAccueil++;

        numeroTypePlanning++;

        afficherBandeauSemaine(
            bandeauSemaineAccueil,
            null
        );

        afficherBandeauSemaine(
            bandeauSemainePlanning,
            null
        );
    }
});


// Premier affichage

actualiserTypesSemainesVisibles();

// Stabiliser l'affichage des bandeaux

const afficherBandeauAvantStabilisation =
    afficherBandeauSemaine;

afficherBandeauSemaine = function (
    conteneur,
    semaine,
    action = null
) {

    const type =
        semaine?.week_type || "À définir";

    const precision =
        semaine?.notes || "";

    const titreActuel = conteneur.querySelector(
        ".titre-type-semaine"
    )?.textContent;

    const precisionActuelle = conteneur.querySelector(
        ".precision-type-semaine"
    )?.textContent || "";

    // Conserver les bandeaux identiques
    // de l'accueil et du planning

    if (
        !action &&
        titreActuel === type &&
        precisionActuelle === precision
    ) return;

    afficherBandeauAvantStabilisation(
        conteneur,
        semaine,
        action
    );
};


// Charger le planning dès son ouverture

ongletPlanningLiaisons.removeEventListener(
    "click",
    actualiserSemainePlanning
);

ongletPlanningLiaisons.addEventListener(
    "click",
    () => chargerPlanning()
);

// MON ESSENTIEL
// Liaison des rendez-vous avec l'accueil et le planning


// Présentation des rendez-vous

const styleRdvLiaisons =
    document.createElement("style");

styleRdvLiaisons.textContent = `

    .liste-rdv-accueil {

        display: flex;
        flex-direction: column;
        gap: 7px;
    }

    .rdv-liaison {

        display: flex;
        align-items: flex-start;
        gap: 10px;
        width: 100%;
        box-sizing: border-box;
        background: #EAA5A5;
        color: #783F3F;
        border: none;
        border-radius: 8px;
        padding: 12px;
        text-align: left;
        font-family: inherit;
        cursor: pointer;
        overflow-wrap: anywhere;
    }

    .rdv-liaison:hover {

        background: #E59999;
    }

    .icone-rdv-liaison {

        flex-shrink: 0;
        display: flex;
        align-items: center;
    }

    .contenu-rdv-liaison {

        flex: 1;
        min-width: 0;
    }

    .titre-rdv-liaison {

        font-size: 14px;
        font-weight: 500;
    }

    .lieu-rdv-liaison {

        font-size: 12px;
        margin-top: 4px;
        opacity: 0.85;
    }

    .liste-rdv-planning {

        display: flex;
        flex-direction: column;
        gap: 6px;
        padding-bottom: 10px;
        margin-bottom: 10px;
        border-bottom: 1px solid #E8DED0;
    }

    .liste-rdv-planning:empty {

        display: none;
    }

    .liste-rdv-planning .rdv-liaison {

        padding: 8px 6px;
        gap: 5px;
    }

    .liste-rdv-planning .titre-rdv-liaison {

        font-size: 12px;
    }

    .liste-rdv-planning .lieu-rdv-liaison {

        font-size: 11px;
    }

    .liste-rdv-planning svg {

        width: 15px;
        height: 15px;
    }

`;

document.head.appendChild(styleRdvLiaisons);


// Accéder directement à la date dans l'agenda

function rejoindreRdvDansAgenda(rdv) {

    const date = rdv.appointment_date;

    jourSelectionneAgenda = date;

    const dateChoisie =
        new Date(date + "T12:00:00");

    moisAgenda = new Date(

        dateChoisie.getFullYear(),

        dateChoisie.getMonth(),

        1
    );

    document.querySelector(
        '[data-page="agenda"]'
    ).click();
}


// Créer une carte de rendez-vous

function creerCarteRdvLiaison(rdv) {

    const carte = document.createElement("button");

    carte.type = "button";

    carte.className = "rdv-liaison";

    carte.title = "Voir dans mon agenda";

    const icone = document.createElement("span");

    icone.className = "icone-rdv-liaison";

    icone.innerHTML = `

        <svg width="22"
             height="22"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <rect x="3" y="5"
                  width="18" height="16" rx="2"/>

            <path d="M7 2V8M17 2V8M3 10H21"/>

            <circle cx="12" cy="15" r="3"/>

            <path d="M12 13V15L14 16"/>

        </svg>
    `;

    const contenu = document.createElement("div");

    contenu.className = "contenu-rdv-liaison";

    const titre = document.createElement("div");

    titre.className = "titre-rdv-liaison";

    const heure = rdv.appointment_time
        ? rdv.appointment_time.slice(0, 5)
            .replace(":", "h")
        : "";

    titre.textContent = heure
        ? heure + " — " + rdv.title
        : rdv.title;

    contenu.appendChild(titre);

    if (rdv.location) {

        const lieu = document.createElement("div");

        lieu.className = "lieu-rdv-liaison";

        lieu.textContent = rdv.location;

        contenu.appendChild(lieu);
    }

    carte.append(icone, contenu);

    carte.addEventListener("click", () => {

        rejoindreRdvDansAgenda(rdv);
    });

    return carte;
}


// Préparer l'espace rendez-vous de l'accueil

const panneauRdvAccueil =
    document.querySelector("#accueil .panel");

const listeRdvAccueil =
    document.createElement("div");

listeRdvAccueil.className = "liste-rdv-accueil";

const titreRdvAccueil =
    document.createElement("h3");

titreRdvAccueil.textContent = "Mes rendez-vous";

panneauRdvAccueil.replaceChildren(
    titreRdvAccueil,
    listeRdvAccueil
);


// Comparer les rendez-vous avant de les afficher

function afficherListeRdvLiaison(
    conteneur,
    rendezVous,
    accueil = false
) {

    const signature = JSON.stringify(rendezVous);

    if (
        conteneur.dataset.signatureRdv === signature
    ) return;

    conteneur.replaceChildren();

    if (rendezVous.length === 0 && accueil) {

        const texte = document.createElement("p");

        texte.className = "placeholder";

        texte.textContent =
            "Aucun rendez-vous aujourd'hui.";

        conteneur.appendChild(texte);
    }

    rendezVous.forEach(rdv => {

        conteneur.appendChild(
            creerCarteRdvLiaison(rdv)
        );
    });

    conteneur.dataset.signatureRdv = signature;
}


// Actualiser les rendez-vous de l'accueil

let numeroRdvAccueil = 0;

async function actualiserRdvAccueil() {

    const numero = ++numeroRdvAccueil;

    const jour = dateLocale();

    try {

        const session = await sessionActive();

        if (!session) return;

        const resultat =
            await recupererRdvPeriode(jour, jour);

        if (
            numero !== numeroRdvAccueil ||
            jour !== dateLocale() ||
            document.getElementById(
                "espace-application"
            ).hidden
        ) return;

        afficherListeRdvLiaison(

            listeRdvAccueil,

            resultat.rendezVous,

            true
        );

    } catch (error) {

        if (numero !== numeroRdvAccueil) return;

        console.error(
            "Rendez-vous accueil :", error
        );

        if (!listeRdvAccueil.children.length) {

            listeRdvAccueil.textContent =
                "Impossible de charger les rendez-vous.";
        }
    }
}


// Conserver les rendez-vous du planning

let rendezVousPlanning = [];

let semaineRdvPlanning = null;

let numeroRdvPlanning = 0;


// Insérer les rendez-vous au-dessus des Post-it

function afficherRdvDansColonnes() {

    if (
        glisserPlanningActif ||
        sauvegardeGlisserPlanning
    ) return;

    const colonnes = document.querySelectorAll(
        "#grille-planning .colonne-planning"
    );

    colonnes.forEach(colonne => {

        const jour = colonne.dataset.date;

        let liste = colonne.querySelector(
            ".liste-rdv-planning"
        );

        if (!liste) {

            liste = document.createElement("div");

            liste.className = "liste-rdv-planning";

            const entete = colonne.querySelector(
                ".entete-jour-planning"
            );

            entete.after(liste);
        }

        const rendezVous =
            semaineRdvPlanning === debutSemaine(jour)

                ? rendezVousPlanning.filter(
                    rdv => rdv.appointment_date === jour
                )

                : [];

        afficherListeRdvLiaison(
            liste,
            rendezVous
        );
    });
}


// Récupérer les rendez-vous de la semaine

async function actualiserRdvPlanning() {

    if (
        glisserPlanningActif ||
        sauvegardeGlisserPlanning ||
        !fenetrePostit.hidden
    ) return;

    const numero = ++numeroRdvPlanning;

    const lundi = lundiPlanning;

    const dimanche = ajouterJoursPlanning(lundi, 6);

    try {

        const session = await sessionActive();

        if (!session) return;

        const resultat =
            await recupererRdvPeriode(
                lundi,
                dimanche
            );

        if (
            numero !== numeroRdvPlanning ||
            lundi !== lundiPlanning ||
            glisserPlanningActif ||
            sauvegardeGlisserPlanning ||
            !fenetrePostit.hidden ||
            document.getElementById(
                "espace-application"
            ).hidden
        ) return;

        rendezVousPlanning = resultat.rendezVous;

        semaineRdvPlanning = lundi;

        afficherRdvDansColonnes();

    } catch (error) {

        if (numero !== numeroRdvPlanning) return;

        console.error(
            "Rendez-vous planning :", error
        );
    }
}


// Conserver les rendez-vous lorsque les Post-it changent

const afficherPlanningAvantRdv =
    afficherPlanning;

afficherPlanning = function(taches, lundi) {

    afficherPlanningAvantRdv(taches, lundi);

    afficherRdvDansColonnes();
};


// Actualiser après un changement de semaine

const chargerPlanningAvantRdv =
    chargerPlanning;

chargerPlanning = async function() {

    if (
        glisserPlanningActif ||
        sauvegardeGlisserPlanning
    ) return;

    await chargerPlanningAvantRdv();

    await actualiserRdvPlanning();
};


// Actualiser à l'ouverture de l'accueil

document.querySelector('[data-page="accueil"]')
    .addEventListener(
        "click",
        actualiserRdvAccueil
    );


// Actualiser les rendez-vous visibles

function actualiserRdvVisibles() {

    if (
        document.hidden ||
        document.getElementById(
            "espace-application"
        ).hidden
    ) return;

    if (
        document.getElementById("accueil")
            .classList.contains("active")
    ) {

        actualiserRdvAccueil();
    }

    if (
        pagePlanning.classList.contains("active")
    ) {

        actualiserRdvPlanning();
    }
}


// Synchronisation silencieuse de l'accueil
// Le planning possède déjà son actualisation automatique

setInterval(() => {

    if (
        !document.hidden &&
        !document.getElementById(
            "espace-application"
        ).hidden &&
        document.getElementById("accueil")
            .classList.contains("active")
    ) {

        actualiserRdvAccueil();
    }

}, 15000);


// Actualiser au retour sur l'application

window.addEventListener(
    "focus",
    actualiserRdvVisibles
);

document.addEventListener(
    "visibilitychange",
    () => {

        if (!document.hidden) {

            actualiserRdvVisibles();
        }
    }
);


// Gérer la connexion et la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (session) {

        setTimeout(actualiserRdvVisibles, 0);

    } else {

        numeroRdvAccueil++;

        numeroRdvPlanning++;

        rendezVousPlanning = [];

        semaineRdvPlanning = null;

        listeRdvAccueil.replaceChildren();

        delete listeRdvAccueil.dataset.signatureRdv;

        document.querySelectorAll(
            ".liste-rdv-planning"
        ).forEach(liste => liste.remove());
    }
});


// Premier affichage

actualiserRdvVisibles();
