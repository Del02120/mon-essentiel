
// ==================================================
// MON ESSENTIEL — TRANSFORMER UN POST-IT EN ROUTINE
// ==================================================

let contexteTransformationRoutine = null;

let transformationRoutineEnCours = false;


// Presentation du bouton

const styleTransformationRoutine =
    document.createElement("style");

styleTransformationRoutine.textContent = `

    .bouton-transformation-routine {

        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        width: 100%;
        padding: 12px;
        margin: 0 0 16px;
        border: 1px solid #B4A293;
        border-radius: 9px;
        background: transparent;
        color: #65564A;
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        box-sizing: border-box;
    }

    .bouton-transformation-routine:hover {

        background: #E8DED0;
    }

    .precision-transformation-routine {

        background: #E8DED0;
        color: #65564A;
        padding: 12px;
        border-radius: 9px;
        font-size: 13px;
        line-height: 1.6;
        margin-bottom: 16px;
    }

`;

document.head.appendChild(
    styleTransformationRoutine
);


// Creer le bouton

const boutonTransformationRoutine =
    document.createElement("button");

boutonTransformationRoutine.type = "button";

boutonTransformationRoutine.className =
    "bouton-transformation-routine";

boutonTransformationRoutine.hidden = true;

boutonTransformationRoutine.innerHTML = `

    <svg width="20"
         height="20"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.5"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">

        <path d="M17 2L21 6L17 10"/>
        <path d="M3 11V9A3 3 0 0 1 6 6H21"/>
        <path d="M7 22L3 18L7 14"/>
        <path d="M21 13V15A3 3 0 0 1 18 18H3"/>

    </svg>

    Transformer en routine

`;

formulairePostit.querySelector(

    ".actions-formulaire"

).before(boutonTransformationRoutine);


// Ajouter une precision au formulaire de routine

const precisionTransformationRoutine =
    document.createElement("div");

precisionTransformationRoutine.className =
    "precision-transformation-routine";

precisionTransformationRoutine.hidden = true;

document.getElementById(

    "titre-formulaire-routine"

).after(precisionTransformationRoutine);


// Afficher le bouton uniquement
// pour les Post-it existants et non recurrents

const ouvrirPostitAvantTransformation =
    ouvrirPostit;

ouvrirPostit = function(tache = null) {

    ouvrirPostitAvantTransformation(tache);

    boutonTransformationRoutine.hidden =

        !tache || Boolean(tache.routine_id);

};


// Actualiser la precision selon la frequence

function actualiserPrecisionTransformation() {

    if (!contexteTransformationRoutine) return;

    const tache =
        contexteTransformationRoutine.tache;

    const resteDansReserve =

        !tache.task_date &&

        (

            frequenceRoutine.value !== "week_type" ||

            joursRoutineSelectionnes.size > 0

        );


    precisionTransformationRoutine.textContent =

        resteDansReserve

            ? "Ton Post-it reste dans la réserve. " +
              "Les nouvelles occurrences commenceront " +
              "la semaine suivante."

            : "Ton Post-it d'origine sera conservé. " +
              "Les prochaines occurrences seront " +
              "créées automatiquement.";

}


frequenceRoutine.addEventListener(

    "change",

    actualiserPrecisionTransformation

);


formulaireRoutine.addEventListener(

    "click",

    event => {

        if (event.target.closest(".jour-routine")) {

            actualiserPrecisionTransformation();

        }

    }

);


// Ouvrir le formulaire de transformation

boutonTransformationRoutine.addEventListener(

    "click",

    () => {

        if (

            transformationRoutineEnCours ||

            enregistrementReserveEnCours ||

            document.getElementById(
                "enregistrer-postit"
            ).disabled

        ) return;


        const tache = postitEnModification;

        if (!tache || tache.routine_id) return;


        const depuisReserve =
            Boolean(contexteFormulaireReserve);


        // Conserver les informations du formulaire

        const valeurs = {

            titre: document.getElementById(
                "postit-titre"
            ).value,

            activite: document.getElementById(
                "postit-activite"
            ).value,

            date: document.getElementById(
                "postit-date"
            ).value,

            heure: depuisReserve

                ? tache.task_time?.slice(0, 5) || ""

                : document.getElementById(
                    "postit-time"
                ).value,

            notes: document.getElementById(
                "postit-notes"
            ).value

        };


        if (!valeurs.titre.trim()) {

            document.getElementById(
                "message-formulaire-postit"
            ).textContent =
                "Indique le titre de ton Post-it.";

            return;

        }


        fermerPostit();

        ouvrirRoutine();


        contexteTransformationRoutine = {

            tache,

            depuisReserve,

            valeurs

        };


        document.getElementById(

            "titre-formulaire-routine"

        ).textContent = "Transformer en routine";


        document.getElementById(

            "routine-titre"

        ).value = valeurs.titre;


        activiteRoutine.value = valeurs.activite;


        document.getElementById(

            "routine-heure"

        ).value = valeurs.heure;


        document.getElementById(

            "routine-notes"

        ).value = valeurs.notes;


        frequenceRoutine.value =

            depuisReserve ? "week_type" : "weekly";


        joursRoutineSelectionnes.clear();


        if (tache.task_date) {

            const jour = new Date(

                tache.task_date + "T12:00:00"

            ).getDay();

            joursRoutineSelectionnes.add(

                jour === 0 ? 7 : jour

            );

        }


        actualiserCouleurRoutine();

        actualiserOptionsRoutine();

        afficherJoursRoutine();

        actualiserPrecisionTransformation();

        precisionTransformationRoutine.hidden = false;


        document.getElementById(

            "enregistrer-routine"

        ).textContent = "Créer ma routine";

    }

);


// Annuler et retrouver le Post-it

fenetreRoutine.addEventListener(

    "click",

    event => {

        if (

            !event.target.closest("#annuler-routine") ||

            !contexteTransformationRoutine

        ) return;


        event.preventDefault();

        event.stopImmediatePropagation();


        if (transformationRoutineEnCours) return;


        const contexte =
            contexteTransformationRoutine;


        contexteTransformationRoutine = null;

        precisionTransformationRoutine.hidden = true;

        fermerRoutine();


        document.getElementById(

            "enregistrer-routine"

        ).textContent = "Enregistrer";


        if (contexte.depuisReserve) {

            ouvrirPostitReserve(contexte.tache);

        } else {

            ouvrirPostit(contexte.tache);

        }


        document.getElementById(

            "postit-titre"

        ).value = contexte.valeurs.titre;


        document.getElementById(

            "postit-activite"

        ).value = contexte.valeurs.activite;


        document.getElementById(

            "postit-notes"

        ).value = contexte.valeurs.notes;


        if (!contexte.depuisReserve) {

            document.getElementById(

                "postit-date"

            ).value = contexte.valeurs.date;


            document.getElementById(

                "postit-time"

            ).value = contexte.valeurs.heure;

        }

    },

    true

);


// Intercepter uniquement les transformations

fenetreRoutine.addEventListener(

    "submit",

    async event => {

        if (!contexteTransformationRoutine) return;


        event.preventDefault();

        event.stopImmediatePropagation();


        if (transformationRoutineEnCours) return;


        const contexte =
            contexteTransformationRoutine;


        const message = document.getElementById(

            "message-formulaire-routine"

        );


        const bouton = document.getElementById(

            "enregistrer-routine"

        );


        const annuler = document.getElementById(

            "annuler-routine"

        );


        const titre = document.getElementById(

            "routine-titre"

        ).value.trim();


        const activite = activiteRoutine.value;

        const frequence = frequenceRoutine.value;


        const jours = frequence === "daily"

            ? []

            : Array.from(joursRoutineSelectionnes)

                .sort((a, b) => a - b);


        const typeSemaine = frequence === "week_type"

            ? document.getElementById(

                "routine-type-semaine"

            ).value.trim()

            : null;


        if (!titre || !activite) {

            message.textContent =
                "Indique un titre et une activité.";

            return;

        }


        if (frequence === "weekly" && !jours.length) {

            message.textContent =
                "Sélectionne au moins un jour.";

            return;

        }


        if (frequence === "week_type" && !typeSemaine) {

            message.textContent =
                "Sélectionne un type de semaine.";

            return;

        }


        transformationRoutineEnCours = true;

        bouton.disabled = true;

        annuler.disabled = true;

        bouton.textContent = "Création…";

        message.textContent = "";


        try {

            const { error } = await db.rpc(

                "transformer_postit_en_routine",

                {

                    p_task_id: contexte.tache.id,

                    p_titre: titre,

                    p_activite: activite,

                    p_frequence: frequence,

                    p_jours: jours,

                    p_type_semaine: typeSemaine,

                    p_heure: document.getElementById(

                        "routine-heure"

                    ).value || null,

                    p_notes: document.getElementById(

                        "routine-notes"

                    ).value.trim(),

                    p_aujourdhui: dateLocale()

                }

            );


            if (error) throw error;


            contexteTransformationRoutine = null;

            precisionTransformationRoutine.hidden = true;

            fermerRoutine();


            rubriquesRoutinesOuvertes.add(activite);


            await chargerRoutines();

            await chargerAccueilAvantPlanning();


            if (pagePlanning.classList.contains("active")) {

                await chargerPlanning();

            }


            programmerGenerationRoutines();


        } catch (error) {

            console.error(

                "Transformation du Post-it :",

                error

            );


            message.textContent =

                "Impossible de transformer ce Post-it. " +

                "Vérifie ta connexion. S'il a déjà été " +

                "transformé, ferme puis actualise l'application.";


        } finally {

            transformationRoutineEnCours = false;

            bouton.disabled = false;

            annuler.disabled = false;

            bouton.textContent =

                contexteTransformationRoutine

                    ? "Créer ma routine"

                    : "Enregistrer";

        }

    },

    true

);


// Suspendre la generation pendant la transformation

const generationDisponibleAvantTransformation =
    generationRoutinesDisponible;

generationRoutinesDisponible = function() {

    return (

        generationDisponibleAvantTransformation() &&

        !transformationRoutineEnCours &&

        !contexteTransformationRoutine

    );

};


// Nettoyer a la deconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        contexteTransformationRoutine = null;

        precisionTransformationRoutine.hidden = true;

        boutonTransformationRoutine.hidden = true;

        document.getElementById(

            "enregistrer-routine"

        ).textContent = "Enregistrer";

    }

});
