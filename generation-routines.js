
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
