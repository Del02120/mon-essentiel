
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


// MON ESSENTIEL
// Glisser-déposer dans le planning hebdomadaire

const styleGlisserPlanning = document.createElement("style");

styleGlisserPlanning.textContent = `
    .poignee-planning {
        margin-right: auto;
        cursor: grab !important;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        color: #89796B !important;
        font-size: 21px !important;
    }

    .planning-en-deplacement {
        opacity: 0.3;
    }

    .fantome-planning {
        position: fixed;
        pointer-events: none;
        z-index: 3000;
        opacity: 0.95;
        transform: rotate(2deg);
        box-shadow: 0 8px 20px #00000030;
        box-sizing: border-box;
    }

    .colonne-cible-planning {
        background: #F3EDE4;
        outline: 2px dashed #B4A293;
        outline-offset: -2px;
    }

    .insertion-avant-planning {
        box-shadow: 0 -3px 0 #89796B;
    }

    .insertion-apres-planning {
        box-shadow: 0 3px 0 #89796B;
    }
`;

document.head.appendChild(styleGlisserPlanning);

let glisserPlanningActif = null;
let sauvegardeGlisserPlanning = false;

// Suspendre les actualisations pendant le déplacement

const chargerPlanningAvantGlisser = chargerPlanning;

chargerPlanning = async function () {

    if (
        glisserPlanningActif ||
        sauvegardeGlisserPlanning
    ) return;

    return chargerPlanningAvantGlisser();
};

// Ajouter les poignées

function installerPoigneesPlanning() {

    document.querySelectorAll(".postit-planning")
        .forEach(carte => {

            const actions = carte.querySelector(
                ".actions-postit-planning"
            );

            if (!actions) return;

            if (
                actions.querySelector(".poignee-planning")
            ) return;

            const poignee = document.createElement("button");

            poignee.type = "button";
            poignee.className = "poignee-planning";
            poignee.textContent = "⠿";
            poignee.title = "Déplacer ce Post-it";

            poignee.setAttribute(
                "aria-label",
                "Déplacer ce Post-it"
            );

            poignee.addEventListener(
                "pointerdown",
                evenement => {
                    commencerGlisserPlanning(
                        evenement,
                        carte
                    );
                }
            );

            actions.prepend(poignee);
        });
}

// Installer les poignées après chaque affichage

const afficherPlanningAvantGlisser = afficherPlanning;

afficherPlanning = function (taches, lundi) {

    afficherPlanningAvantGlisser(taches, lundi);

    installerPoigneesPlanning();
};

// Commencer le déplacement

function commencerGlisserPlanning(evenement, carte) {

    if (
        glisserPlanningActif ||
        sauvegardeGlisserPlanning ||
        modificationPlanningEnCours ||
        !evenement.isPrimary ||
        evenement.button !== 0
    ) return;

    evenement.preventDefault();

    numeroChargementPlanning++;

    const rectangle = carte.getBoundingClientRect();

    const fantome = carte.cloneNode(true);

    fantome.classList.add("fantome-planning");
    fantome.setAttribute("aria-hidden", "true");

    fantome.style.width = rectangle.width + "px";
    fantome.style.left = rectangle.left + "px";
    fantome.style.top = rectangle.top + "px";

    fantome.querySelectorAll("button")
        .forEach(bouton => {
            bouton.tabIndex = -1;
        });

    document.body.appendChild(fantome);

    carte.classList.add("planning-en-deplacement");

    glisserPlanningActif = {
        id: carte.dataset.taskId,
        carte: carte,
        fantome: fantome,
        poignee: evenement.currentTarget,
        pointerId: evenement.pointerId,
        decalageX: evenement.clientX - rectangle.left,
        decalageY: evenement.clientY - rectangle.top,
        jourCible: null,
        cibleId: null,
        apres: false
    };

    evenement.currentTarget.setPointerCapture(
        evenement.pointerId
    );
}

// Effacer les repères visuels

function effacerCiblesPlanning() {

    document.querySelectorAll(
        ".colonne-cible-planning"
    ).forEach(element => {
        element.classList.remove(
            "colonne-cible-planning"
        );
    });

    document.querySelectorAll(
        ".insertion-avant-planning, " +
        ".insertion-apres-planning"
    ).forEach(element => {

        element.classList.remove(
            "insertion-avant-planning",
            "insertion-apres-planning"
        );
    });
}

// Suivre le doigt ou la souris

document.addEventListener("pointermove", evenement => {

    const actif = glisserPlanningActif;

    if (
        !actif ||
        evenement.pointerId !== actif.pointerId
    ) return;

    actif.fantome.style.left =
        evenement.clientX - actif.decalageX + "px";

    actif.fantome.style.top =
        evenement.clientY - actif.decalageY + "px";

    const zone = document.querySelector(
        ".planning-defilement"
    );

    const limites = zone.getBoundingClientRect();

    // Défilement horizontal près des bords

    if (evenement.clientX < limites.left + 45) {

        zone.scrollLeft -= 15;

    } else if (
        evenement.clientX > limites.right - 45
    ) {

        zone.scrollLeft += 15;
    }

    // Défilement vertical

    if (evenement.clientY < 65) {

        window.scrollBy(0, -15);

    } else if (
        evenement.clientY > window.innerHeight - 65
    ) {

        window.scrollBy(0, 15);
    }

    effacerCiblesPlanning();

    actif.jourCible = null;
    actif.cibleId = null;
    actif.apres = false;

    const element = document.elementFromPoint(
        evenement.clientX,
        evenement.clientY
    );

    const colonne = element?.closest(
        ".colonne-planning"
    );

    if (!colonne) return;

    colonne.classList.add("colonne-cible-planning");

    actif.jourCible = colonne.dataset.date;

    const cartes = Array.from(
        colonne.querySelectorAll(".postit-planning")
    ).filter(carte => carte !== actif.carte);

    // Une colonne vide est aussi une destination valide

    if (cartes.length === 0) return;

    const suivante = cartes.find(carte => {

        const rectangle = carte.getBoundingClientRect();

        return evenement.clientY <
            rectangle.top + rectangle.height / 2;
    });

    if (suivante) {

        actif.cibleId = suivante.dataset.taskId;
        actif.apres = false;

        suivante.classList.add(
            "insertion-avant-planning"
        );

    } else {

        const derniere = cartes[cartes.length - 1];

        actif.cibleId = derniere.dataset.taskId;
        actif.apres = true;

        derniere.classList.add(
            "insertion-apres-planning"
        );
    }
});

// Nettoyer le déplacement

function nettoyerGlisserPlanning() {

    const actif = glisserPlanningActif;

    if (!actif) return;

    glisserPlanningActif = null;

    actif.fantome.remove();

    actif.carte.classList.remove(
        "planning-en-deplacement"
    );

    effacerCiblesPlanning();

    if (
        actif.poignee.hasPointerCapture(actif.pointerId)
    ) {

        actif.poignee.releasePointerCapture(
            actif.pointerId
        );
    }
}

// Relâcher le Post-it

document.addEventListener("pointerup", evenement => {

    const actif = glisserPlanningActif;

    if (
        !actif ||
        evenement.pointerId !== actif.pointerId
    ) return;

    nettoyerGlisserPlanning();

    if (!actif.jourCible) return;

    enregistrerGlisserPlanning(actif);
});

// Annuler un déplacement interrompu

document.addEventListener("pointercancel", evenement => {

    if (
        glisserPlanningActif &&
        evenement.pointerId ===
            glisserPlanningActif.pointerId
    ) {

        nettoyerGlisserPlanning();
    }
});

document.addEventListener(
    "lostpointercapture",
    evenement => {

        if (
            glisserPlanningActif &&
            evenement.pointerId ===
                glisserPlanningActif.pointerId
        ) {

            nettoyerGlisserPlanning();
        }
    }
);

// Enregistrer la nouvelle date et le nouvel ordre

async function enregistrerGlisserPlanning(actif) {

    if (sauvegardeGlisserPlanning) return;

    const tache = tachesSemainePlanning.find(
        element => element.id === actif.id
    );

    if (!tache) return;

    sauvegardeGlisserPlanning = true;

    numeroChargementPlanning++;

    let erreurSauvegarde = false;

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        const jourOrigine = tache.task_date;
        const jourDestination = actif.jourCible;

        // Tâches du jour de destination

        const destination = tachesSemainePlanning
            .filter(element =>
                element.task_date === jourDestination &&
                element.id !== actif.id
            );

        let index = destination.length;

        if (actif.cibleId) {

            const indexCible = destination.findIndex(
                element => element.id === actif.cibleId
            );

            if (indexCible >= 0) {

                index = indexCible +
                    (actif.apres ? 1 : 0);
            }
        }

        destination.splice(index, 0, tache);

        // Enregistrer les positions de destination

        for (
            let position = 0;
            position < destination.length;
            position++
        ) {

            const element = destination[position];

            const { error } = await db
                .from("tasks")
                .update({
                    task_date: jourDestination,
                    week_start: debutSemaine(
                        jourDestination
                    ),
                    position: position,
                    updated_at: new Date().toISOString()
                })
                .eq("id", element.id)
                .eq("user_id", session.user.id)
                .eq("task_date", element.task_date)
                .select("id")
                .single();

            if (error) throw error;
        }

        // Réorganiser la colonne d'origine

        if (jourOrigine !== jourDestination) {

            const origine = tachesSemainePlanning
                .filter(element =>
                    element.task_date === jourOrigine &&
                    element.id !== actif.id
                );

            for (
                let position = 0;
                position < origine.length;
                position++
            ) {

                const { error } = await db
                    .from("tasks")
                    .update({
                        position: position,
                        updated_at: new Date().toISOString()
                    })
                    .eq("id", origine[position].id)
                    .eq("user_id", session.user.id)
                    .eq("task_date", jourOrigine)
                    .select("id")
                    .single();

                if (error) throw error;
            }
        }

    } catch (error) {

        erreurSauvegarde = true;

    } finally {

        // Actualiser l'accueil sans relancer
        // prématurément le planning

        try {

            await chargerAccueilAvantPlanning();

        } finally {

            sauvegardeGlisserPlanning = false;

            await chargerPlanning();

            if (erreurSauvegarde) {

                document.getElementById(
                    "message-planning"
                ).textContent =
                    "Déplacement partiellement enregistré " +
                    "ou impossible. Vérifie le planning.";
            }
        }
    }
}

// Annuler le déplacement en cas de déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        nettoyerGlisserPlanning();
    }
});

installerPoigneesPlanning();
