
// MON ESSENTIEL
// Planning hebdomadaire

const stylePlanning = document.createElement("style");

stylePlanning.textContent = `
    .navigation-planning {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin: 20px 0;
    }

    .navigation-planning button {
        background: #E8DED0;
        color: #65564A;
        border: none;
        border-radius: 9px;
        padding: 10px 15px;
        cursor: pointer;
        font-size: 20px;
    }

    .periode-planning {
        text-align: center;
        font-size: 17px;
        font-weight: 500;
    }

    .retour-semaine {
        display: block;
        margin: 0 auto 20px;
        background: transparent;
        border: 1px solid #B4A293;
        color: #65564A;
        padding: 8px 15px;
        border-radius: 8px;
        cursor: pointer;
    }

    .type-semaine-planning {
        background: #E8DED0;
        padding: 12px;
        border-radius: 10px;
        text-align: center;
        margin-bottom: 20px;
    }

    .planning-defilement {
        overflow-x: auto;
        padding-bottom: 15px;
    }

    .grille-planning {
        display: grid;
        grid-template-columns: repeat(7, minmax(140px, 1fr));
        gap: 8px;
        align-items: stretch;
    }

    .colonne-planning {
        background: #FFFFFF;
        border: 1px solid #E8DED0;
        border-radius: 10px;
        min-height: 350px;
        padding: 7px;
    }

    .entete-jour-planning {
        background: #E8DED0;
        border-radius: 7px;
        padding: 10px 5px;
        text-align: center;
        margin-bottom: 10px;
    }

    .jour-actuel .entete-jour-planning {
        background: #B4A293;
        color: white;
    }

    .nom-jour-planning {
        font-size: 13px;
        text-transform: capitalize;
    }

    .numero-jour-planning {
        font-family: Georgia, serif;
        font-size: 25px;
        margin-top: 3px;
    }

    .taches-planning {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .postit-planning {
        padding: 9px 7px;
        border-radius: 6px;
        font-size: 13px;
        line-height: 1.3;
        overflow-wrap: anywhere;
        box-shadow: 0 2px 3px #0000000D;
    }

        .heure-planning {
        font-size: 11px;
        opacity: 0.8;
        margin-bottom: 4px;
    }

    .note-apercu-planning {
        font-size: 11px;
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

    .ajout-planning {
        display: block;
        width: 100%;
        border: 1px dashed #D8C8B7;
        border-radius: 7px;
        background: transparent;
        color: #89796B;
        font-size: 21px;
        padding: 5px;
        margin-top: 10px;
        cursor: pointer;
    }

    .message-planning {
        color: #A65C5C;
        text-align: center;
        font-size: 13px;
    }

    @media (max-width: 600px) {
        .grille-planning {
            grid-template-columns: repeat(7, minmax(165px, 1fr));
        }

        .periode-planning {
            font-size: 14px;
        }

        .colonne-planning {
            min-height: 400px;
        }
    }
`;

document.head.appendChild(stylePlanning);

// Structure du planning

const pagePlanning = document.getElementById("planning");

pagePlanning.innerHTML = `
    <h2>Mon planning</h2>

    <div class="navigation-planning">
        <button id="semaine-precedente"
                aria-label="Semaine précédente">‹</button>

        <div id="periode-planning"
             class="periode-planning"></div>

        <button id="semaine-suivante"
                aria-label="Semaine suivante">›</button>
    </div>

    <button id="semaine-actuelle"
            class="retour-semaine">
        Semaine actuelle
    </button>

    <div id="type-semaine-planning"
         class="type-semaine-planning">
        Type de semaine à définir
    </div>

    <p id="message-planning"
       class="message-planning"
       role="status"></p>

    <div class="planning-defilement">
        <div id="grille-planning"
             class="grille-planning"></div>
    </div>
`;

// Gestion des dates

let lundiPlanning = debutSemaine(dateLocale());
let numeroChargementPlanning = 0;

function ajouterJoursPlanning(dateTexte, nombre) {
    const date = new Date(dateTexte + "T12:00:00");

    date.setDate(date.getDate() + nombre);

    return dateLocale(date);
}

function formaterDatePlanning(dateTexte) {
    return new Date(dateTexte + "T12:00:00")
        .toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

// Navigation entre les semaines

document.getElementById("semaine-precedente")
    .addEventListener("click", () => {
        lundiPlanning = ajouterJoursPlanning(lundiPlanning, -7);
        chargerPlanning();
    });

document.getElementById("semaine-suivante")
    .addEventListener("click", () => {
        lundiPlanning = ajouterJoursPlanning(lundiPlanning, 7);
        chargerPlanning();
    });

document.getElementById("semaine-actuelle")
    .addEventListener("click", () => {
        lundiPlanning = debutSemaine(dateLocale());
        chargerPlanning();
    });

// Charger les données depuis Supabase

let derniereSignaturePlanning = null;
let derniereSemaineAffichee = null;

async function chargerPlanning() {

    const numero = ++numeroChargementPlanning;

    const lundi = lundiPlanning;
    const dimanche = ajouterJoursPlanning(lundi, 6);

    const message = document.getElementById(
        "message-planning"
    );

    const periode = document.getElementById(
        "periode-planning"
    );

    const defilement = document.querySelector(
        ".planning-defilement"
    );

    try {

        const session = await sessionActive();

        if (
            !session ||
            numero !== numeroChargementPlanning
        ) return;

        const [resultatTaches, resultatSemaine] =
            await Promise.all([

                db.from("tasks")
                    .select("*")
                    .eq("user_id", session.user.id)
                    .gte("task_date", lundi)
                    .lte("task_date", dimanche)
                    .order("position", { ascending: true })
                    .order("created_at", { ascending: true })
                    .order("id", { ascending: true }),

                db.from("weeks")
                    .select("*")
                    .eq("user_id", session.user.id)
                    .eq("week_start", lundi)
                    .maybeSingle()
            ]);

        if (
            numero !== numeroChargementPlanning ||
            lundi !== lundiPlanning
        ) return;

        if (
            typeof glisserPlanningActif !== "undefined" &&
            glisserPlanningActif
        ) return;

        if (
            typeof sauvegardeGlisserPlanning !== "undefined" &&
            sauvegardeGlisserPlanning
        ) return;

        if (resultatTaches.error) {
            throw resultatTaches.error;
        }

        if (resultatSemaine.error) {
            throw resultatSemaine.error;
        }

        const taches = resultatTaches.data || [];

        const semaine = resultatSemaine.data;

        const signature = JSON.stringify({

            utilisateur: session.user.id,

            lundi: lundi,

            aujourdHui: dateLocale(),

            taches: taches

        });

        const nouvellePeriode =
            formaterDatePlanning(lundi) + " – " +
            formaterDatePlanning(dimanche);

        if (periode.textContent !== nouvellePeriode) {

            periode.textContent = nouvellePeriode;
        }

        // Reconstruire uniquement si nécessaire

        if (
            signature !== derniereSignaturePlanning ||
            !document.getElementById("grille-planning")
                .children.length
        ) {

            const positionHorizontale =
                defilement.scrollLeft;

            const positionVerticale =
                window.scrollY;

            const memeSemaine =
                derniereSemaineAffichee === lundi;

            afficherPlanning(taches, lundi);

            derniereSignaturePlanning = signature;

            derniereSemaineAffichee = lundi;

            if (memeSemaine) {

                defilement.scrollLeft =
                    positionHorizontale;

                window.scrollTo(
                    window.scrollX,
                    positionVerticale
                );

            } else {

                defilement.scrollLeft = 0;
            }
        }

        // Actualiser le type de semaine

        const bandeau = document.getElementById(
            "type-semaine-planning"
        );

        if (
            typeof afficherBandeauSemaine === "function"
        ) {

            const type =
                semaine?.week_type || "À définir";

            const precision =
                semaine?.notes || "";

            const titreActuel = bandeau.querySelector(
                ".titre-type-semaine"
            )?.textContent;

            const precisionActuelle = bandeau.querySelector(
                ".precision-type-semaine"
            )?.textContent || "";

            if (
                titreActuel !== type ||
                precisionActuelle !== precision
            ) {

                afficherBandeauSemaine(
                    bandeau,
                    semaine
                );
            }

        } else {

            const type =
                semaine?.week_type ||
                "Type de semaine à définir";

            if (bandeau.textContent !== type) {

                bandeau.textContent = type;
            }
        }

        if (message.textContent) {

            message.textContent = "";
        }

    } catch (error) {

        if (numero !== numeroChargementPlanning) return;

        console.error(error);

        message.textContent =
            "Impossible de charger le planning. Réessaie.";
    }
}

// Afficher les sept colonnes

function afficherPlanning(taches, lundi) {
    const grille = document.getElementById("grille-planning");

    grille.replaceChildren();

    for (let i = 0; i < 7; i++) {

        const jour = ajouterJoursPlanning(lundi, i);
        const date = new Date(jour + "T12:00:00");

        const colonne = document.createElement("div");

        colonne.className = "colonne-planning";
        colonne.dataset.date = jour;

        if (jour === dateLocale()) {
            colonne.classList.add("jour-actuel");
        }

        const entete = document.createElement("div");
        entete.className = "entete-jour-planning";

        const nom = document.createElement("div");
        nom.className = "nom-jour-planning";

        nom.textContent = date.toLocaleDateString("fr-FR", {
            weekday: "long"
        });

        const numero = document.createElement("div");
        numero.className = "numero-jour-planning";
        numero.textContent = date.getDate();

        entete.append(nom, numero);

        const liste = document.createElement("div");
        liste.className = "taches-planning";

        const tachesJour = taches.filter(
            tache => tache.task_date === jour
        );

        tachesJour.forEach(tache => {

            const carte = document.createElement("div");

            carte.className = "postit-planning";
            carte.dataset.taskId = tache.id;

            carte.style.background =
                couleursActivites[tache.category] || "#E8DED0";

            if (tache.task_time) {
                const heure = document.createElement("div");

                heure.className = "heure-planning";
                heure.textContent = tache.task_time.slice(0, 5);

                carte.appendChild(heure);
            }

                        const titre = document.createElement("div");

            titre.textContent = tache.title;

            carte.appendChild(titre);

            if (tache.notes && tache.notes.trim()) {
                const note = document.createElement("div");
                note.className = "note-apercu-planning";
                note.textContent = tache.notes.trim();
                carte.appendChild(note);
            }

            liste.appendChild(carte);
        });

        colonne.append(entete, liste);

        grille.appendChild(colonne);
    }
}

// Actualiser à l'ouverture du planning

document.querySelector('[data-page="planning"]')
    .addEventListener("click", chargerPlanning);

window.addEventListener("focus", () => {
    if (
        pagePlanning.classList.contains("active") &&
        !document.getElementById("espace-application").hidden
    ) {
        chargerPlanning();
    }
});

db.auth.onAuthStateChange((event, session) => {
    if (!session) {
        numeroChargementPlanning++;

        document.getElementById("grille-planning")
            .replaceChildren();

        document.getElementById("type-semaine-planning")
            .textContent = "Type de semaine à définir";
    }
});
