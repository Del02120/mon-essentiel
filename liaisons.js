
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
