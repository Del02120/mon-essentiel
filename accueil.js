
// MON ESSENTIEL
// Gestion des Post-it de la journée

const couleursActivites = {
    "Maison": "#F5DFA1",
    "SoDelange": "#C5DBEF",
    "Coachings": "#DCC9EB",
    "Administratif": "#F0D1B7",
    "Famille": "#F0CCD5",
    "Pour moi": "#D3E3CE"
};

function dateLocale(date = new Date()) {
    const annee = date.getFullYear();
    const mois = String(date.getMonth() + 1).padStart(2, "0");
    const jour = String(date.getDate()).padStart(2, "0");
    return `${annee}-${mois}-${jour}`;
}

function debutSemaine(dateTexte) {
    const date = new Date(dateTexte + "T12:00:00");
    const jour = date.getDay();
    date.setDate(date.getDate() - ((jour + 6) % 7));
    return dateLocale(date);
}

// STYLE DES POST-IT

const styleAccueil = document.createElement("style");

styleAccueil.textContent = `
    .entete-journee {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 15px;
    }

    .entete-journee h3 {
        margin: 0;
    }

    .ajouter-postit {
        border: none;
        border-radius: 50%;
        width: 36px;
        height: 36px;
        background: #65564A;
        color: white;
        font-size: 24px;
        cursor: pointer;
    }

    .liste-postit {
        display: grid;
        grid-template-columns: 1fr;
        gap: 9px;
    }

    .postit {
        border-radius: 8px;
        padding: 10px 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 48px;
        box-shadow: 0 2px 4px #0000000D;
    }

    .postit-texte {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
        font-size: 14px;
    }

        .postit-heure {
        font-size: 11px;
        opacity: 0.8;
        margin-bottom: 3px;
    }

    .postit-note-apercu {
        font-size: 12px;
        line-height: 1.35;
        color: #65564A;
        margin-top: 4px;
        font-weight: normal;
        white-space: pre-line;
        overflow-wrap: anywhere;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        overflow: hidden;
    }

    .postit-action {
        background: transparent;
        border: none;
        color: #65564A;
        font-size: 18px;
        cursor: pointer;
        padding: 5px;
        flex-shrink: 0;
    }

    .fenetre-postit {
        position: fixed;
        inset: 0;
        background: #00000040;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 15px;
    }

    .formulaire-postit {
        background: #FAF8F3;
        border-radius: 18px;
        padding: 25px;
        width: 100%;
        max-width: 430px;
        max-height: 90dvh;
        overflow-y: auto;
        box-shadow: 0 8px 30px #00000020;
    }

    .formulaire-postit h2 {
        margin-top: 0;
        font-size: 25px;
    }

    .formulaire-postit select,
    .formulaire-postit textarea {
        width: 100%;
        padding: 12px;
        border: 1px solid #E8DED0;
        border-radius: 9px;
        background: white;
        color: #65564A;
        font: inherit;
        font-size: 16px;
        margin-bottom: 18px;
    }

    .formulaire-postit textarea {
        resize: vertical;
        min-height: 65px;
    }

    .actions-formulaire {
        display: flex;
        gap: 10px;
    }

    .actions-formulaire button {
        flex: 1;
        padding: 12px;
        border: none;
        border-radius: 9px;
        cursor: pointer;
    }

    .annuler-postit {
        background: #E8DED0;
        color: #65564A;
    }

    .enregistrer-postit {
        background: #65564A;
        color: white;
    }

    .message-postit {
        font-size: 13px;
        color: #A44747;
    }

    @media (max-width: 600px) {
        .liste-postit {
            grid-template-columns: 1fr;
        }

        .postit {
            min-height: 44px;
        }
    }
`;

document.head.appendChild(styleAccueil);

// CONSTRUCTION DE LA PAGE D'ACCUEIL

const panneauxAccueil =
    document.querySelectorAll("#accueil .panel");

const panneauJournee = panneauxAccueil[1];

panneauJournee.innerHTML = `
    <div class="entete-journee">
        <h3>Ma journée</h3>

<a href="https://del02120.github.io/so-miam/"
   target="_blank"
   rel="noopener"
   style="
      margin-left:auto;
      background:#e6edd7;
      color:#234832;
      padding:10px;
      border-radius:12px;
      text-decoration:none;
      font:bold 14px sans-serif;
      white-space:nowrap;
   ">
   🧺 So’Miam
</a>

        <button
            id="ajouter-postit"
            class="ajouter-postit"
            aria-label="Ajouter une tâche"
            title="Ajouter une tâche"
        >+</button>
    </div>

    <p id="message-journee"
       class="message-postit"
       role="status"></p>

    <div id="liste-postit"
         class="liste-postit"></div>
`;

// FORMULAIRE DE CREATION ET MODIFICATION

const fenetrePostit = document.createElement("div");

fenetrePostit.className = "fenetre-postit";
fenetrePostit.hidden = true;

fenetrePostit.innerHTML = `
    <form id="formulaire-postit"
          class="formulaire-postit">

        <h2 id="titre-formulaire-postit">
            Nouveau Post-it
        </h2>

        <label for="postit-titre">Ma tâche</label>

        <input
            id="postit-titre"
            type="text"
            placeholder="Que dois-je faire ?"
            maxlength="200"
            required
        >

        <label for="postit-activite">Activité</label>

        <select id="postit-activite">
            <option>Maison</option>
            <option>SoDelange</option>
            <option>Coachings</option>
            <option>Administratif</option>
            <option>Famille</option>
            <option>Pour moi</option>
        </select>

        <label for="postit-date">Jour</label>

        <input
            id="postit-date"
            type="date"
            required
        >

        <label for="postit-time">
            Heure (facultative)
        </label>

        <input
            id="postit-time"
            type="time"
        >

        <label for="postit-notes">
            Notes (facultatives)
        </label>

        <textarea
            id="postit-notes"
            placeholder="Une précision..."
        ></textarea>

        <p id="message-formulaire-postit"
           class="message-postit"
           role="alert"></p>

        <div class="actions-formulaire">

            <button
                type="button"
                id="annuler-postit"
                class="annuler-postit"
            >Annuler</button>

            <button
                type="submit"
                id="enregistrer-postit"
                class="enregistrer-postit"
            >Enregistrer</button>

        </div>

    </form>
`;

document.body.appendChild(fenetrePostit);

let postitEnModification = null;
let tachesDuJour = [];
let chargementAccueil = 0;

const listePostit =
    document.getElementById("liste-postit");

const messageJournee =
    document.getElementById("message-journee");

const formulairePostit =
    document.getElementById("formulaire-postit");

function ouvrirPostit(tache = null) {
    postitEnModification = tache;

    formulairePostit.reset();

    document.getElementById(
        "message-formulaire-postit"
    ).textContent = "";

    document.getElementById(
        "titre-formulaire-postit"
    ).textContent = tache
        ? "Modifier mon Post-it"
        : "Nouveau Post-it";

    document.getElementById("postit-titre").value =
        tache?.title || "";

    document.getElementById("postit-activite").value =
        tache?.category || "Maison";

    document.getElementById("postit-date").value =
        tache?.task_date || dateLocale();

    document.getElementById("postit-time").value =
        tache?.task_time?.slice(0, 5) || "";

    document.getElementById("postit-notes").value =
        tache?.notes || "";

    fenetrePostit.hidden = false;

    document.getElementById("postit-titre").focus();
}

function fermerPostit() {
    fenetrePostit.hidden = true;
    formulairePostit.reset();
    postitEnModification = null;
}

document.getElementById("ajouter-postit")
    .addEventListener("click", () => ouvrirPostit());

document.getElementById("annuler-postit")
    .addEventListener("click", fermerPostit);

// LECTURE DES TACHES DU JOUR

async function chargerAccueil() {
    const numero = ++chargementAccueil;

    try {
        const session = await sessionActive();

        if (numero !== chargementAccueil) return;

        if (!session) {
            listePostit.replaceChildren();
            tachesDuJour = [];
            return;
        }

        const { data, error } = await db
            .from("tasks")
            .select("*")
            .eq("user_id", session.user.id)
            .eq("task_date", dateLocale())
            .order("position", { ascending: true })
            .order("created_at", { ascending: true });

        if (numero !== chargementAccueil) return;

        if (error) throw error;

        tachesDuJour = data || [];

        messageJournee.textContent = "";

        afficherPostit();

    } catch (error) {
        if (numero !== chargementAccueil) return;

        messageJournee.textContent =
            "Impossible d'actualiser les tâches. Vérifie ta connexion.";
    }
}

// AFFICHAGE DES POST-IT

function afficherPostit() {
    listePostit.replaceChildren();

    if (tachesDuJour.length === 0) {
        const texte = document.createElement("p");

        texte.className = "placeholder";
        texte.textContent =
            "Aucune tâche prévue pour aujourd'hui.";

        listePostit.appendChild(texte);
        return;
    }

    tachesDuJour.forEach(tache => {
        const carte = document.createElement("div");

        carte.className = "postit";

        carte.style.background =
            couleursActivites[tache.category]
            || "#E8DED0";

        const texte = document.createElement("div");
        texte.className = "postit-texte";

        if (tache.task_time) {
            const heure = document.createElement("div");

            heure.className = "postit-heure";
            heure.textContent =
                tache.task_time.slice(0, 5);

            texte.appendChild(heure);
        }

        const titre = document.createElement("div");
        titre.textContent = tache.title;

                texte.appendChild(titre);

        if (tache.notes && tache.notes.trim()) {
            const note = document.createElement("div");
            note.className = "postit-note-apercu";
            note.textContent = tache.notes.trim();
            texte.appendChild(note);
        }

        const modifier = document.createElement("button");

        modifier.className = "postit-action";
        modifier.textContent = "✎";
        modifier.title = "Modifier ou reporter";
        modifier.setAttribute(
            "aria-label", "Modifier " + tache.title
        );

        modifier.addEventListener("click", () => {
            ouvrirPostit(tache);
        });

        const terminer = document.createElement("button");

        terminer.className = "postit-action";
        terminer.textContent = "✓";
        terminer.title = "Tâche terminée";
        terminer.setAttribute(
            "aria-label", "Terminer " + tache.title
        );

        terminer.addEventListener("click", async () => {
            terminer.disabled = true;

            await terminerPostit(tache.id);

            terminer.disabled = false;
        });

        carte.append(texte, modifier, terminer);
if (tache.routine_id && tache.category === "Maison") {
    const nom = tache.title.trim().toLowerCase();
    const preparation = nom === "liste courses";

    if (preparation || nom === "courses") {
        const lien = document.createElement("a");

        lien.href = "https://del02120.github.io/so-miam/" +
            (preparation ? "#preparer" : "#courses");

        lien.target = "_blank";
        lien.rel = "noopener";
        lien.textContent = preparation ? "🧺" : "🛒";

        lien.title = preparation
            ? "Préparer mes courses"
            : "Voir ma liste de courses";

        lien.setAttribute("aria-label", lien.title);

        lien.style.cssText =
            "font-size:21px;padding:7px;text-decoration:none";

        carte.insertBefore(lien, modifier);
    }
}
        listePostit.appendChild(carte);
    });
}

// ENREGISTREMENT D'UN POST-IT

formulairePostit.addEventListener(
    "submit",
    async event => {
        event.preventDefault();

        const bouton = document.getElementById(
            "enregistrer-postit"
        );

        const message = document.getElementById(
            "message-formulaire-postit"
        );

        bouton.disabled = true;
        bouton.textContent = "Enregistrement...";
        message.textContent = "";

        try {
            const session = await sessionActive();

            if (!session) {
                throw new Error("Session expirée");
            }

            const jour = document.getElementById(
                "postit-date"
            ).value;

            const titre = document.getElementById(
                "postit-titre"
            ).value.trim();

            if (!titre) {
                message.textContent =
                    "Indique le nom de ta tâche.";
                return;
            }

            const valeurs = {
                title: titre,

                category: document.getElementById(
                    "postit-activite"
                ).value,

                task_date: jour,

                week_start: debutSemaine(jour),

                task_time: document.getElementById(
                    "postit-time"
                ).value || null,

                notes: document.getElementById(
                    "postit-notes"
                ).value,

                updated_at: new Date().toISOString()
            };

            let resultat;

            if (postitEnModification) {
                resultat = await db
                    .from("tasks")
                    .update(valeurs)
                    .eq("id", postitEnModification.id)
                    .eq("user_id", session.user.id)
                    .select("id")
                    .single();

            } else {
                const { data: positions, error } =
                    await db
                        .from("tasks")
                        .select("position")
                        .eq("user_id", session.user.id)
                        .eq("task_date", jour)
                        .order("position", {
                            ascending: false
                        })
                        .limit(1);

                if (error) throw error;

                valeurs.position =
                    (positions[0]?.position ?? -1) + 1;

                resultat = await db
                    .from("tasks")
                    .insert(valeurs)
                    .select("id")
                    .single();
            }

            if (resultat.error) {
                throw resultat.error;
            }

            fermerPostit();

            await chargerAccueil();

        } catch (error) {
            message.textContent =
                "Enregistrement impossible. Réessaie.";

        } finally {
            bouton.disabled = false;
            bouton.textContent = "Enregistrer";
        }
    }
);

// TERMINER UNE TACHE

async function terminerPostit(id) {
    try {
        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        const { error } = await db
            .from("tasks")
            .delete()
            .eq("id", id)
            .eq("user_id", session.user.id)
            .select("id")
            .single();

        if (error) throw error;

        await chargerAccueil();

    } catch (error) {
        messageJournee.textContent =
            "Impossible de terminer cette tâche. Réessaie.";
    }
}

// ACTUALISATION AUTOMATIQUE

db.auth.onAuthStateChange((event, session) => {
    if (!session) {
        chargementAccueil++;
        tachesDuJour = [];
        listePostit.replaceChildren();
        messageJournee.textContent = "";
        fermerPostit();
    } else {
        setTimeout(chargerAccueil, 0);
    }
});

document.querySelector('[data-page="accueil"]')
    .addEventListener("click", chargerAccueil);

window.addEventListener("focus", chargerAccueil);

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        chargerAccueil();
    }
});

setInterval(() => {
    if (
        !document.hidden &&
        document.getElementById("accueil")
            .classList.contains("active")
    ) {
        chargerAccueil();
    }
}, 15000);

chargerAccueil();
