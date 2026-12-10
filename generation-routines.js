
// ==================================================
// MON ESSENTIEL
// Generation automatique des routines
// ==================================================


let generationRoutinesEnCours = false;


// Verifier si la generation peut etre lancee

function generationRoutinesDisponible() {

    return (

        !document.hidden &&

        !document.getElementById(
            "espace-application"
        ).hidden &&

        fenetrePostit.hidden &&

        fenetreRoutine.hidden &&

        !enregistrementRoutineEnCours &&

        !actionRoutineEnCours &&

        !enregistrementReserveEnCours &&

        !actionReserveEnCours &&

        !modificationPlanningEnCours &&

        !deplacementActif &&

        !sauvegardeOrdre &&

        !glisserPlanningActif &&

        !sauvegardeGlisserPlanning &&

        !glisserReserveActif &&

        !sauvegardeGlisserReserve

    );
}


// Afficher un message en cas de probleme

const messageGenerationRoutines =
    document.createElement("div");

messageGenerationRoutines.hidden = true;

messageGenerationRoutines.setAttribute(
    "role",
    "status"
);

messageGenerationRoutines.style.cssText = `

    background: #F7E5D8;
    color: #65564A;
    border-radius: 8px;
    padding: 10px 14px;
    margin-bottom: 12px;
    font-size: 13px;

`;

document.querySelector("main").prepend(
    messageGenerationRoutines
);


// Generer les routines d'une semaine

async function genererRoutinesPourSemaine(
    semaine,
    aujourdhui
) {

    const { data, error } = await db.rpc(

        "generer_routines_semaine",

        {

            p_semaine: semaine,

            p_aujourdhui: aujourdhui

        }

    );


    if (error) {

        throw error;

    }


    return Number(data) || 0;

}


// Generer les routines necessaires

async function actualiserGenerationRoutines() {

    if (

        generationRoutinesEnCours ||

        !generationRoutinesDisponible()

    ) return;


    const accueilVisible =

        document.getElementById("accueil")

            .classList.contains("active");


    const planningVisible =

        pagePlanning.classList.contains(
            "active"
        );


    // Generer uniquement pour les pages utiles

    if (

        !accueilVisible &&

        !planningVisible

    ) return;


    generationRoutinesEnCours = true;


    try {

        const session = await sessionActive();

        if (!session) return;


        if (!generationRoutinesDisponible()) {

            return;

        }


        const aujourdhui = dateLocale();

        const semaineActuelle =
            debutSemaine(aujourdhui);


        // Toujours preparer la semaine actuelle

        const semainesAGenerer = new Set([

            semaineActuelle

        ]);


        // Preparer aussi la semaine consultee

        if (planningVisible) {

            semainesAGenerer.add(
                lundiPlanning
            );

        }


        let nombrePostitsCrees = 0;


        for (

            const semaine of semainesAGenerer

        ) {

            if (

                !generationRoutinesDisponible()

            ) break;


            nombrePostitsCrees +=

                await genererRoutinesPourSemaine(

                    semaine,

                    aujourdhui

                );

        }


        messageGenerationRoutines.hidden = true;


        // Actualiser seulement si de nouveaux
        // Post-it ont ete crees

        if (

            nombrePostitsCrees > 0 &&

            generationRoutinesDisponible()

        ) {

            await chargerAccueilAvantPlanning();


            if (

                pagePlanning.classList.contains(
                    "active"
                ) &&

                generationRoutinesDisponible()

            ) {

                await chargerPlanning();

            }

        }


    } catch (error) {

        console.error(

            "Generation des routines :",

            error

        );


        if (

            !document.getElementById(
                "espace-application"
            ).hidden

        ) {

            messageGenerationRoutines.textContent =

                "Les routines n'ont pas pu être " +

                "actualisées. Une nouvelle tentative " +

                "sera effectuée automatiquement.";


            messageGenerationRoutines.hidden =
                false;

        }


    } finally {

        generationRoutinesEnCours = false;

    }

}


// Lancer la generation apres un changement
// de page ou de semaine

function programmerGenerationRoutines() {

    setTimeout(

        actualiserGenerationRoutines,

        100

    );

}


// Ouverture de l'accueil

document.querySelector(

    '[data-page="accueil"]'

).addEventListener(

    "click",

    programmerGenerationRoutines

);


// Ouverture du planning

document.querySelector(

    '[data-page="planning"]'

).addEventListener(

    "click",

    programmerGenerationRoutines

);


// Navigation entre les semaines

[

    "semaine-precedente",

    "semaine-suivante",

    "semaine-actuelle"

].forEach(id => {

    document.getElementById(id)

        .addEventListener(

            "click",

            programmerGenerationRoutines

        );

});


// Retour dans l'application

window.addEventListener(

    "focus",

    programmerGenerationRoutines

);


document.addEventListener(

    "visibilitychange",

    programmerGenerationRoutines

);


// Synchronisation reguliere

setInterval(

    actualiserGenerationRoutines,

    15000

);


// Connexion et deconnexion

db.auth.onAuthStateChange((event, session) => {

    if (session) {

        programmerGenerationRoutines();

    } else {

        messageGenerationRoutines.hidden = true;

    }

});


// Premier lancement

programmerGenerationRoutines();

// ==================================================
// ADAPTATION AU CHANGEMENT DE TYPE DE SEMAINE
// ==================================================


let adaptationRoutinesEnCours = false;

let verificationAdaptationEnCours = false;

let contexteAdaptationRoutines = null;


// Presentation de la fenetre

const styleAdaptationRoutines =
    document.createElement("style");

styleAdaptationRoutines.textContent = `

    .fenetre-adaptation-routines {

        position: fixed;
        inset: 0;
        z-index: 1300;
        background: rgba(52, 50, 49, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 15px;
        box-sizing: border-box;
    }

    .contenu-adaptation-routines {

        background: #FAF8F3;
        color: #65564A;
        border-radius: 16px;
        padding: 24px;
        width: 100%;
        max-width: 460px;
        max-height: 90dvh;
        overflow-y: auto;
        box-sizing: border-box;
    }

    .contenu-adaptation-routines h2 {

        margin-top: 0;
        margin-bottom: 12px;
    }

    .periode-adaptation-routines {

        color: #89796B;
        font-size: 13px;
        margin-bottom: 20px;
    }

    .fleche-adaptation-routines {

        text-align: center;
        font-size: 24px;
        color: #89796B;
        margin: 8px 0;
    }

    .protection-adaptation-routines {

        font-size: 13px;
        line-height: 1.8;
        margin: 16px 0;
    }

    .protection-adaptation-routines div {

        margin-bottom: 5px;
    }

    .actions-adaptation-routines {

        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 20px;
    }

    .actions-adaptation-routines button {

        width: 100%;
        padding: 14px;
        border: none;
        border-radius: 9px;
        font-family: inherit;
        font-size: 15px;
        cursor: pointer;
    }

    .adapter-routines {

        background: #65564A;
        color: white;
    }

    .conserver-routines {

        background: #E8DED0;
        color: #65564A;
    }

    .actions-adaptation-routines button:disabled {

        opacity: 0.5;
        cursor: wait;
    }

    .message-adaptation-routines {

        color: #A65353;
        font-size: 13px;
    }

`;

document.head.appendChild(
    styleAdaptationRoutines
);


// Creer la fenetre de confirmation

const fenetreAdaptationRoutines =
    document.createElement("div");

fenetreAdaptationRoutines.className =
    "fenetre-adaptation-routines";

fenetreAdaptationRoutines.hidden = true;

fenetreAdaptationRoutines.innerHTML = `

    <div class="contenu-adaptation-routines"
         role="dialog"
         aria-modal="true"
         aria-labelledby="titre-adaptation-routines">

        <h2 id="titre-adaptation-routines">

            Adapter ma semaine ?

        </h2>

        <p id="periode-adaptation-routines"
           class="periode-adaptation-routines"></p>

        <div id="ancien-type-adaptation"></div>

        <div class="fleche-adaptation-routines">

            ↓

        </div>

        <div id="nouveau-type-adaptation"></div>

        <p>

            Souhaites-tu adapter tes routines
            à cette nouvelle semaine ?

        </p>

        <div class="protection-adaptation-routines">

            <div>

                ✓ Tes Post-it personnels seront conservés.

            </div>

            <div>

                ✓ Tes Post-it personnalisés ou déplacés
                seront protégés.

            </div>

            <div>

                ✓ Tes tâches terminées
                ne réapparaîtront pas.

            </div>

        </div>

        <p id="message-adaptation-routines"
           class="message-adaptation-routines"
           role="status"></p>

        <div class="actions-adaptation-routines">

            <button type="button"
                    id="adapter-routines"
                    class="adapter-routines">

                Adapter mes Post-it

            </button>

            <button type="button"
                    id="conserver-routines"
                    class="conserver-routines">

                Conserver mes Post-it actuels

            </button>

        </div>

    </div>

`;

document.body.appendChild(
    fenetreAdaptationRoutines
);


// Les boutons

const boutonAdapterRoutines =
    document.getElementById("adapter-routines");

const boutonConserverRoutines =
    document.getElementById("conserver-routines");

const messageAdaptationRoutines =
    document.getElementById(
        "message-adaptation-routines"
    );


// Ouvrir la fenetre

function ouvrirAdaptationRoutines(semaine) {

    contexteAdaptationRoutines = semaine;

    const lundi = semaine.week_start;

    const dimanche = ajouterJoursPlanning(
        lundi,
        6
    );

    const formatDate = date =>

        new Date(date + "T12:00:00")

            .toLocaleDateString("fr-FR", {

                day: "numeric",

                month: "long",

                year: "numeric"

            });


    document.getElementById(
        "periode-adaptation-routines"
    ).textContent =

        "Du " +

        formatDate(lundi) +

        " au " +

        formatDate(dimanche);


    afficherBandeauSemaine(

        document.getElementById(
            "ancien-type-adaptation"
        ),

        {

            week_type:
                semaine.routines_generated_type

        }

    );


    afficherBandeauSemaine(

        document.getElementById(
            "nouveau-type-adaptation"
        ),

        {

            week_type:
                semaine.week_type || "À définir"

        }

    );


    messageAdaptationRoutines.textContent = "";

    fenetreAdaptationRoutines.hidden = false;

    boutonAdapterRoutines.focus();

}


// Fermer la fenetre

function fermerAdaptationRoutines() {

    fenetreAdaptationRoutines.hidden = true;

    contexteAdaptationRoutines = null;

    messageAdaptationRoutines.textContent = "";

}


// Appeler la fonction Supabase

async function appliquerAdaptationRoutines(
    semaine,
    adapter
) {

    const { data, error } = await db.rpc(

        "adapter_routines_semaine",

        {

            p_semaine:
                semaine.week_start,

            p_aujourdhui:
                dateLocale(),

            p_ancien_type:
                semaine.routines_generated_type,

            p_nouveau_type:
                semaine.week_type || "À définir",

            p_adapter:
                adapter

        }

    );

    if (error) throw error;

    return data;

}


// Actualiser les pages apres adaptation

async function actualiserApresAdaptation() {

    if (

        document.getElementById(
            "espace-application"
        ).hidden

    ) return;


    await chargerAccueilAvantPlanning();


    if (pagePlanning.classList.contains("active")) {

        await chargerPlanning();

    }


    if (pageAgenda.classList.contains("active")) {

        await chargerAgenda();

    }

}


// Enregistrer le choix

async function confirmerAdaptationRoutines(
    adapter
) {

    if (

        adaptationRoutinesEnCours ||

        !contexteAdaptationRoutines

    ) return;


    const semaine = contexteAdaptationRoutines;

    adaptationRoutinesEnCours = true;

    boutonAdapterRoutines.disabled = true;

    boutonConserverRoutines.disabled = true;

    messageAdaptationRoutines.textContent =
        "Actualisation de ta semaine…";


    try {

        await appliquerAdaptationRoutines(

            semaine,

            adapter

        );

        fermerAdaptationRoutines();

        await actualiserApresAdaptation();


    } catch (error) {

        console.error(error);


        // Verifier si un autre appareil
        // a deja effectue l'adaptation

        try {

            const session = await sessionActive();

            if (!session) {

                fermerAdaptationRoutines();

                return;

            }


            const { data, error: erreurLecture } =
                await db

                    .from("weeks")

                    .select("*")

                    .eq("user_id", session.user.id)

                    .eq(
                        "week_start",
                        semaine.week_start
                    )

                    .maybeSingle();


            if (erreurLecture) throw erreurLecture;


            if (

                !data ||

                data.week_type !== semaine.week_type ||

                data.routines_generated_type !==
                    semaine.routines_generated_type

            ) {

                fermerAdaptationRoutines();

                await actualiserApresAdaptation();

                return;

            }

        } catch (erreurVerification) {

            console.error(erreurVerification);

        }


        messageAdaptationRoutines.textContent =

            "Impossible d'actualiser les Post-it. " +

            "Vérifie ta connexion et réessaie.";


    } finally {

        adaptationRoutinesEnCours = false;

        boutonAdapterRoutines.disabled = false;

        boutonConserverRoutines.disabled = false;

    }

}


boutonAdapterRoutines.addEventListener(

    "click",

    () => confirmerAdaptationRoutines(true)

);


boutonConserverRoutines.addEventListener(

    "click",

    () => confirmerAdaptationRoutines(false)

);


// Suspendre la generation pendant la confirmation

const generationDisponibleAvantAdaptation =
    generationRoutinesDisponible;

generationRoutinesDisponible = function() {

    return (

        generationDisponibleAvantAdaptation() &&

        fenetreAdaptationRoutines.hidden &&

        fenetreTypeSemaine.hidden &&

        fenetreRdv.hidden &&

        !enregistrementSemaineEnCours &&

        !adaptationRoutinesEnCours &&

        !verificationAdaptationEnCours

    );

};


// Rechercher les semaines en attente d'adaptation

async function verifierAdaptationRoutines() {

    if (

        generationRoutinesEnCours ||

        !generationRoutinesDisponible()

    ) return;


    const accueilVisible =

        document.getElementById("accueil")

            .classList.contains("active");


    const planningVisible =

        pagePlanning.classList.contains("active");


    const agendaVisible =

        pageAgenda.classList.contains("active");


    if (

        !accueilVisible &&

        !planningVisible &&

        !agendaVisible

    ) return;


    verificationAdaptationEnCours = true;


    try {

        const session = await sessionActive();

        if (!session) return;


        const aujourdhui = dateLocale();

        const semaines = new Set([

            debutSemaine(aujourdhui)

        ]);


        if (planningVisible) {

            semaines.add(lundiPlanning);

        }


        if (agendaVisible) {

            semaines.add(

                debutSemaine(
                    jourSelectionneAgenda
                )

            );

        }


        for (const lundi of semaines) {

            if (

                ajouterJoursPlanning(lundi, 6)
                    < aujourdhui

            ) continue;


            const { data: semaine, error } =
                await db

                    .from("weeks")

                    .select("*")

                    .eq("user_id", session.user.id)

                    .eq("week_start", lundi)

                    .maybeSingle();


            if (error) throw error;


            if (

                !semaine ||

                semaine.routines_generated_type
                    === null ||

                semaine.routines_generated_type
                    === (semaine.week_type || "À définir")

            ) continue;


            // Ne pas demander de confirmation
            // si aucune routine specifique
            // n'a encore ete generee

            const { count, error: erreurOccurrences } =
                await db

                    .from("routine_occurrences")

                    .select("id", {

                        count: "exact",

                        head: true

                    })

                    .eq("user_id", session.user.id)

                    .eq("original_week", lundi)

                    .not(
                        "original_week_type",
                        "is",
                        null
                    );


            if (erreurOccurrences) {

                throw erreurOccurrences;

            }


            // Verifier que l'application est
            // toujours disponible

            if (

                !generationDisponibleAvantAdaptation() ||

                !fenetreTypeSemaine.hidden ||

                !fenetreRdv.hidden ||

                enregistrementSemaineEnCours ||

                !fenetreAdaptationRoutines.hidden

            ) return;


            if (count === 0) {

                // Aucun Post-it specifique
                // a proteger : adaptation directe

                await appliquerAdaptationRoutines(

                    semaine,

                    true

                );

                await actualiserApresAdaptation();

            } else {

                ouvrirAdaptationRoutines(semaine);

                return;

            }

        }


    } catch (error) {

        console.error(

            "Verification de l'adaptation :",

            error

        );


    } finally {

        verificationAdaptationEnCours = false;

    }

}


// Verifier apres l'enregistrement
// d'un type de semaine

const formulaireTypePourAdaptation =
    document.getElementById(
        "formulaire-type-semaine"
    );


formulaireTypePourAdaptation.addEventListener(

    "submit",

    () => {

        setTimeout(

            attendreEnregistrementPourAdaptation,

            150

        );

    }

);


function attendreEnregistrementPourAdaptation() {

    if (enregistrementSemaineEnCours) {

        setTimeout(

            attendreEnregistrementPourAdaptation,

            150

        );

        return;

    }


    if (fenetreTypeSemaine.hidden) {

        verifierAdaptationRoutines();

    }

}


// Verifier apres navigation

function programmerVerificationAdaptation() {

    setTimeout(

        verifierAdaptationRoutines,

        200

    );

}


[

    "accueil",

    "planning",

    "agenda"

].forEach(page => {

    document.querySelector(

        '[data-page="' + page + '"]'

    ).addEventListener(

        "click",

        programmerVerificationAdaptation

    );

});


[

    "semaine-precedente",

    "semaine-suivante",

    "semaine-actuelle"

].forEach(id => {

    document.getElementById(id)

        .addEventListener(

            "click",

            programmerVerificationAdaptation

        );

});


document.getElementById("grille-agenda")

    .addEventListener(

        "click",

        programmerVerificationAdaptation

    );


window.addEventListener(

    "focus",

    programmerVerificationAdaptation

);


document.addEventListener(

    "visibilitychange",

    programmerVerificationAdaptation

);


// Recuperer une adaptation interrompue

setInterval(

    verifierAdaptationRoutines,

    17000

);


// Fermer en cas de deconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        fermerAdaptationRoutines();

    } else {

        programmerVerificationAdaptation();

    }

});


programmerVerificationAdaptation();
