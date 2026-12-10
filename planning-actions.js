
// MON ESSENTIEL
// Gestion des Post-it depuis le planning

const styleActionsPlanning = document.createElement("style");

styleActionsPlanning.textContent = `
    .actions-postit-planning {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 5px;
        margin-top: 5px;
    }

    .actions-postit-planning button {
        border: none;
        background: transparent;
        color: #65564A;
        font-size: 17px;
        padding: 5px 7px;
        cursor: pointer;
        border-radius: 5px;
    }

    .actions-postit-planning button:hover {
        background: #FFFFFF55;
    }

    .actions-postit-planning button:disabled {
        opacity: 0.4;
    }

    .ajout-planning:hover {
        background: #FAF8F3;
    }
`;

document.head.appendChild(styleActionsPlanning);

// Conserver les tâches de la semaine affichée

let tachesSemainePlanning = [];
let modificationPlanningEnCours = false;

// Réutiliser le formulaire de l'accueil

function nouveauPostitPlanning(jour) {
    ouvrirPostit();

    document.getElementById("postit-date").value = jour;
}

function modifierPostitPlanning(tache) {
    ouvrirPostit(tache);
}

// Terminer une tâche depuis le planning

async function terminerPostitPlanning(tache, bouton) {

    if (modificationPlanningEnCours) return;

    modificationPlanningEnCours = true;
    bouton.disabled = true;

    const message = document.getElementById("message-planning");

    try {
        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        const { error } = await db
            .from("tasks")
            .delete()
            .eq("id", tache.id)
            .eq("user_id", session.user.id)
            .select("id")
            .single();

        if (error) throw error;

        await Promise.all([
            chargerAccueil(),
            chargerPlanning()
        ]);

    } catch (error) {

        message.textContent =
            "Impossible de terminer cette tâche. Réessaie.";

    } finally {

        modificationPlanningEnCours = false;
        bouton.disabled = false;
    }
}

// Ajouter les boutons aux Post-it

function installerActionsPlanning() {

    const colonnes = document.querySelectorAll(
        ".colonne-planning"
    );

    colonnes.forEach(colonne => {

        const jour = colonne.dataset.date;

        // Bouton pour ajouter une tâche

        if (!colonne.querySelector(".ajout-planning")) {

            const ajouter = document.createElement("button");

            ajouter.type = "button";
            ajouter.className = "ajout-planning";
            ajouter.textContent = "+";
            ajouter.title = "Ajouter une tâche";

            ajouter.setAttribute(
                "aria-label",
                "Ajouter une tâche le " + jour
            );

            ajouter.addEventListener("click", () => {
                nouveauPostitPlanning(jour);
            });

            colonne.appendChild(ajouter);
        }

        // Boutons de modification et de suppression

        colonne.querySelectorAll(".postit-planning")
            .forEach(carte => {

                if (
                    carte.querySelector(
                        ".actions-postit-planning"
                    )
                ) return;

                const tache = tachesSemainePlanning.find(
                    element => element.id === carte.dataset.taskId
                );

                if (!tache) return;

                const actions = document.createElement("div");

                actions.className = "actions-postit-planning";

                const modifier = document.createElement("button");

                modifier.type = "button";
                modifier.textContent = "✎";
                modifier.title = "Modifier ou reporter";

                modifier.setAttribute(
                    "aria-label",
                    "Modifier " + tache.title
                );

                modifier.addEventListener("click", () => {
                    modifierPostitPlanning(tache);
                });

                const terminer = document.createElement("button");

                terminer.type = "button";
                terminer.textContent = "✓";
                terminer.title = "Tâche terminée";

                terminer.setAttribute(
                    "aria-label",
                    "Terminer " + tache.title
                );

                terminer.addEventListener("click", () => {
                    terminerPostitPlanning(tache, terminer);
                });

                actions.append(modifier, terminer);
                carte.appendChild(actions);
            });
    });
}

// Compléter l'affichage du planning existant

const afficherPlanningOriginal = afficherPlanning;

afficherPlanning = function (taches, lundi) {

    tachesSemainePlanning = taches;

    afficherPlanningOriginal(taches, lundi);

    installerActionsPlanning();
};

// Actualiser après l'enregistrement d'un Post-it

const chargerAccueilAvantPlanning = chargerAccueil;

chargerAccueil = async function () {

    await chargerAccueilAvantPlanning();

    if (
        pagePlanning.classList.contains("active") &&
        !document.getElementById("espace-application").hidden &&
        !modificationPlanningEnCours &&
        !deplacementActif &&
        !sauvegardeOrdre
    ) {
        await chargerPlanning();
    }
};

// Actualisation automatique du planning

setInterval(() => {

    if (
        !document.hidden &&
        pagePlanning.classList.contains("active") &&
        !document.getElementById("espace-application").hidden &&
        fenetrePostit.hidden &&
        !modificationPlanningEnCours
    ) {
        chargerPlanning();
    }

}, 15000);
