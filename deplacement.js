
// MON ESSENTIEL
// Déplacement des Post-it à la souris ou au doigt

const styleDeplacement = document.createElement("style");

styleDeplacement.textContent = `
    .poignee-postit {
        border: none;
        background: transparent;
        color: #89796B;
        font-size: 21px;
        padding: 5px;
        cursor: grab;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        flex-shrink: 0;
    }

    .poignee-postit:active {
        cursor: grabbing;
    }

    .postit-en-deplacement {
        opacity: 0.35;
    }

    .postit-fantome {
        position: fixed;
        pointer-events: none;
        z-index: 3000;
        margin: 0;
        opacity: 0.95;
        transform: rotate(2deg);
        box-shadow: 0 8px 20px #00000030;
    }

    .cible-deplacement {
        outline: 2px dashed #89796B;
        outline-offset: 2px;
    }
`;

document.head.appendChild(styleDeplacement);

let deplacementActif = null;
let sauvegardeOrdre = false;

// Ajouter les poignées aux Post-it

function installerPoignees() {
    const cartes = listePostit.querySelectorAll(".postit");

    cartes.forEach((carte, index) => {
        if (!tachesDuJour[index]) return;

        carte.dataset.taskId = tachesDuJour[index].id;

        if (carte.querySelector(".poignee-postit")) return;

        const poignee = document.createElement("button");

        poignee.type = "button";
        poignee.className = "poignee-postit";
        poignee.textContent = "⠿";
        poignee.title = "Déplacer ce Post-it";

        poignee.setAttribute(
            "aria-label",
            "Déplacer " + tachesDuJour[index].title
        );

        poignee.addEventListener("pointerdown", evenement => {
            commencerDeplacement(evenement, carte);
        });

        poignee.addEventListener("keydown", evenement => {
            if (
                evenement.key !== "ArrowUp" &&
                evenement.key !== "ArrowDown"
            ) return;

            evenement.preventDefault();

            if (deplacementActif || sauvegardeOrdre) return;

            const ids = tachesDuJour.map(tache => tache.id);
            const index = ids.indexOf(carte.dataset.taskId);
            const destination = index +
                (evenement.key === "ArrowUp" ? -1 : 1);

            if (
                index < 0 ||
                destination < 0 ||
                destination >= ids.length
            ) return;

            [ids[index], ids[destination]] =
                [ids[destination], ids[index]];

            enregistrerOrdre(ids);
        });

        carte.prepend(poignee);
    });
}

// Commencer le déplacement

function commencerDeplacement(evenement, carte) {
    if (
        deplacementActif ||
        sauvegardeOrdre ||
        !evenement.isPrimary ||
        evenement.button !== 0
    ) return;

    evenement.preventDefault();

    // Invalider une éventuelle lecture en cours
    chargementAccueil++;

    const rectangle = carte.getBoundingClientRect();

    const fantome = carte.cloneNode(true);

    fantome.classList.add("postit-fantome");
    fantome.setAttribute("aria-hidden", "true");
    fantome.style.width = rectangle.width + "px";
    fantome.style.left = rectangle.left + "px";
    fantome.style.top = rectangle.top + "px";

    fantome.querySelectorAll("button").forEach(bouton => {
        bouton.tabIndex = -1;
    });

    document.body.appendChild(fantome);

    carte.classList.add("postit-en-deplacement");

    deplacementActif = {
        id: carte.dataset.taskId,
        carte: carte,
        fantome: fantome,
        poignee: evenement.currentTarget,
        pointerId: evenement.pointerId,
        decalageX: evenement.clientX - rectangle.left,
        decalageY: evenement.clientY - rectangle.top,
        cible: null,
        apres: false
    };

    evenement.currentTarget.setPointerCapture(
        evenement.pointerId
    );
}

// Suivre le mouvement

document.addEventListener("pointermove", evenement => {
    if (!deplacementActif) return;

    const actif = deplacementActif;

    if (evenement.pointerId !== actif.pointerId) return;

    actif.fantome.style.left =
        evenement.clientX - actif.decalageX + "px";

    actif.fantome.style.top =
        evenement.clientY - actif.decalageY + "px";

    // Faire défiler la page près des bords
    if (evenement.clientY < 70) {
        window.scrollBy(0, -15);
    } else if (
        evenement.clientY > window.innerHeight - 70
    ) {
        window.scrollBy(0, 15);
    }

    listePostit.querySelectorAll(".cible-deplacement")
        .forEach(carte => {
            carte.classList.remove("cible-deplacement");
        });

    const element = document.elementFromPoint(
        evenement.clientX,
        evenement.clientY
    );

    const cible = element?.closest(".postit");

    actif.cible = null;

    if (
        cible &&
        listePostit.contains(cible) &&
        cible !== actif.carte
    ) {
        cible.classList.add("cible-deplacement");

        const rectangle = cible.getBoundingClientRect();

        actif.cible = cible;

        actif.apres =
            evenement.clientY >
            rectangle.top + rectangle.height / 2;
    }
});

// Nettoyer l'affichage du déplacement

function nettoyerDeplacement() {
    if (!deplacementActif) return;

    const actif = deplacementActif;

    deplacementActif = null;

    actif.fantome.remove();

    actif.carte.classList.remove(
        "postit-en-deplacement"
    );

    listePostit.querySelectorAll(".cible-deplacement")
        .forEach(carte => {
            carte.classList.remove("cible-deplacement");
        });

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
    if (!deplacementActif) return;

    const actif = deplacementActif;

    if (evenement.pointerId !== actif.pointerId) return;

    const cibleId = actif.cible?.dataset.taskId;

    nettoyerDeplacement();

    if (!cibleId) return;

    const ids = tachesDuJour
        .map(tache => tache.id)
        .filter(id => id !== actif.id);

    const indexCible = ids.indexOf(cibleId);

    if (indexCible < 0) return;

    ids.splice(
        indexCible + (actif.apres ? 1 : 0),
        0,
        actif.id
    );

    enregistrerOrdre(ids);
});

// Annuler un déplacement interrompu

document.addEventListener("pointercancel", evenement => {
    if (
        deplacementActif &&
        evenement.pointerId === deplacementActif.pointerId
    ) {
        nettoyerDeplacement();
    }
});

document.addEventListener("lostpointercapture", evenement => {
    if (
        deplacementActif &&
        evenement.pointerId === deplacementActif.pointerId
    ) {
        nettoyerDeplacement();
    }
});

// Enregistrer le nouvel ordre dans Supabase

async function enregistrerOrdre(ids) {
    if (sauvegardeOrdre) return;

    sauvegardeOrdre = true;

    chargementAccueil++;

    const jour = dateLocale();

    let erreurSauvegarde = false;

    try {
        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        for (let position = 0; position < ids.length; position++) {
            const { error } = await db
                .from("tasks")
                .update({
                    position: position,
                    updated_at: new Date().toISOString()
                })
                .eq("id", ids[position])
                .eq("user_id", session.user.id)
                .eq("task_date", jour)
                .select("id")
                .single();

            if (error) throw error;
        }

    } catch (error) {
        erreurSauvegarde = true;

    } finally {
        sauvegardeOrdre = false;

        await chargerAccueil();

        if (erreurSauvegarde) {
            messageJournee.textContent =
                "L'ordre n'a pas été entièrement enregistré. Réessaie.";
        }
    }
}

// Suspendre l'actualisation pendant un déplacement

const chargerAccueilOriginal = chargerAccueil;

chargerAccueil = async function () {
    if (deplacementActif || sauvegardeOrdre) return;

    return chargerAccueilOriginal();
};

// Ajouter les poignées après chaque nouvel affichage

const observateurPostit = new MutationObserver(() => {
    installerPoignees();
});

observateurPostit.observe(listePostit, {
    childList: true
});

db.auth.onAuthStateChange((event, session) => {
    if (!session) {
        nettoyerDeplacement();
    }
});

installerPoignees();
