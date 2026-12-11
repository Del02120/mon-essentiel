
// MON ESSENTIEL
// Gestion des routines


// Les activités et leurs pictogrammes

const activitesRoutines = [

    {
        nom: "Maison",
        couleur: "#F5DFA1",
        icone: "house"
    },

    {
        nom: "SoDelange",
        couleur: "#C5DBEF",
        icone: "video"
    },

    {
        nom: "Coachings",
        couleur: "#DCC9EB",
        icone: "dumbbell"
    },

    {
        nom: "Administratif",
        couleur: "#F0D1B7",
        icone: "folder"
    },

    {
        nom: "Famille",
        couleur: "#F0CCD5",
        icone: "heart"
    },

    {
        nom: "Pour moi",
        couleur: "#D3E3CE",
        icone: "flower"
    }

];


// Pictogrammes des activités

const pictogrammesRoutines = {

    house: `
        <path d="M3 10L12 3L21 10"/>
        <path d="M5 9V21H19V9"/>
        <path d="M9 21V14H15V21"/>
    `,

    video: `
        <rect x="3" y="5" width="13"
              height="14" rx="2"/>
        <path d="M16 10L22 6V18L16 14"/>
    `,

    dumbbell: `
        <path d="M6 5V19M3 8V16"/>
        <path d="M18 5V19M21 8V16"/>
        <path d="M6 12H18"/>
    `,

    folder: `
        <path d="M3 7V20H21V7H12L9 4H3Z"/>
        <path d="M7 11H17M7 15H15"/>
    `,

    heart: `
        <path d="M12 21S3 15 3 8
        C3 2 10 2 12 7
        C14 2 21 2 21 8
        C21 15 12 21 12 21Z"/>
    `,

    flower: `
        <circle cx="12" cy="12" r="3"/>
        <path d="M10 9C3 1 17 1 14 9"/>
        <path d="M15 10C23 3 23 17 15 14"/>
        <path d="M14 15C21 23 7 23 10 15"/>
        <path d="M9 14C1 21 1 7 9 10"/>
    `

};


function iconeRoutine(nom) {

    return `

        <svg width="26"
             height="26"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${pictogrammesRoutines[nom] || ""}

        </svg>
    `;
}


// Présentation de l'onglet

const styleRoutines =
    document.createElement("style");

styleRoutines.textContent = `

    .conteneur-routines {

        max-width: 850px;
        margin: 0 auto;
    }

    .entete-routines {

        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
    }

    .sous-titre-routines {

        color: #89796B;
        font-size: 14px;
        margin-bottom: 25px;
    }

    .ajouter-routine {

        width: 36px;
        height: 36px;
        border: none;
        border-radius: 50%;
        background: #65564A;
        color: white;
        font-size: 25px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .rubrique-routines {

        background: white;
        border: 1px solid #E8DED0;
        border-radius: 12px;
        overflow: hidden;
        margin-bottom: 12px;
    }

    .entete-activite-routines {

        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px;
        width: 100%;
        box-sizing: border-box;
        border: none;
        color: #65564A;
        text-align: left;
        font-family: inherit;
        cursor: pointer;
    }

    .icone-activite-routines {

        display: flex;
        align-items: center;
        flex-shrink: 0;
    }

    .nom-activite-routines {

        flex: 1;
        font-size: 16px;
        font-weight: 500;
    }

    .compteur-routines {

        font-size: 12px;
        white-space: nowrap;
    }

    .fleche-routines {

        display: flex;
        align-items: center;
        transition: transform 0.2s ease;
    }

    .entete-activite-routines
    [aria-hidden="true"] {

        pointer-events: none;
    }

    .entete-activite-routines[aria-expanded="true"]
    .fleche-routines {

        transform: rotate(180deg);
    }

    .contenu-activite-routines {

        padding: 16px;
    }

    .routine-vide {

        color: #89796B;
        font-size: 13px;
        margin: 0;
    }

    .message-routines {

        color: #89796B;
        font-size: 13px;
        margin-bottom: 12px;
    }

    @media (max-width: 600px) {

        .entete-activite-routines {

            padding: 14px 12px;
            gap: 9px;
        }

        .nom-activite-routines {

            font-size: 15px;
        }

        .compteur-routines {

            font-size: 11px;
        }
    }

`;

document.head.appendChild(styleRoutines);


// Structure de la page

const pageRoutines =
    document.getElementById("routines");

pageRoutines.innerHTML = `

    <div class="conteneur-routines">

        <div class="entete-routines">

            <h2>Mes routines</h2>

            <button type="button"
                    id="ajouter-routine"
                    class="ajouter-routine"
                    aria-label="Ajouter une routine"
                    title="Ajouter une routine">

                +

            </button>

        </div>

        <p class="sous-titre-routines">

            Mes habitudes, sans avoir à y penser.

        </p>

        <div id="message-routines"
             class="message-routines"
             aria-live="polite"></div>

        <div id="liste-routines"></div>

    </div>

`;


// Conserver les rubriques ouvertes

const rubriquesRoutinesOuvertes = new Set();

const listeRoutines =
    document.getElementById("liste-routines");


// Créer les six rubriques

function afficherRubriquesRoutines() {

    listeRoutines.replaceChildren();

    activitesRoutines.forEach(activite => {

        const rubrique =
            document.createElement("div");

        rubrique.className = "rubrique-routines";

        rubrique.dataset.activite = activite.nom;


        const entete =
            document.createElement("button");

        entete.type = "button";

        entete.className =
            "entete-activite-routines";

        entete.style.backgroundColor =
            activite.couleur;


        const ouverte =
            rubriquesRoutinesOuvertes.has(
                activite.nom
            );

        entete.setAttribute(
            "aria-expanded",
            String(ouverte)
        );


        entete.innerHTML = `

            <span class="icone-activite-routines">

                ${iconeRoutine(activite.icone)}

            </span>

            <span class="nom-activite-routines">

                ${activite.nom}

            </span>

            <span class="compteur-routines">

                0 routine

            </span>

            <span class="fleche-routines">

                <svg width="18"
                     height="18"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.5"
                     aria-hidden="true">

                    <path d="M6 9L12 15L18 9"/>

                </svg>

            </span>

        `;


        const contenu =
            document.createElement("div");

        contenu.className =
            "contenu-activite-routines";

        contenu.hidden = !ouverte;

        contenu.innerHTML = `

            <p class="routine-vide">

                Aucune routine pour cette activité.

            </p>

        `;


        // Ouvrir ou fermer une rubrique

        entete.addEventListener("click", () => {

            const ouvrir = contenu.hidden;

            contenu.hidden = !ouvrir;

            entete.setAttribute(
                "aria-expanded",
                String(ouvrir)
            );

            if (ouvrir) {

                rubriquesRoutinesOuvertes.add(
                    activite.nom
                );

            } else {

                rubriquesRoutinesOuvertes.delete(
                    activite.nom
                );
            }
        });


        rubrique.append(entete, contenu);

        listeRoutines.appendChild(rubrique);

    });
}


// Premier affichage

afficherRubriquesRoutines();

// FORMULAIRE DE CREATION DES ROUTINES


const styleFormulaireRoutine =
    document.createElement("style");

styleFormulaireRoutine.textContent = `

    .fenetre-routine {

        position: fixed;
        inset: 0;
        z-index: 1000;
        background: rgba(52, 50, 49, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 15px;
        box-sizing: border-box;
    }

    .formulaire-routine {

        background: #FAF8F3;
        color: #65564A;
        border-radius: 16px;
        padding: 24px;
        width: 100%;
        max-width: 460px;
        max-height: 90vh;
        overflow-y: auto;
        box-sizing: border-box;
    }

    .formulaire-routine h2 {

        margin-top: 0;
        margin-bottom: 24px;
    }

    .formulaire-routine input,
    .formulaire-routine select,
    .formulaire-routine textarea {

        width: 100%;
        box-sizing: border-box;
        padding: 12px;
        border: 1px solid #E8DED0;
        border-radius: 8px;
        background: white;
        color: #65564A;
        font-family: inherit;
        font-size: 16px;
        margin-bottom: 18px;
    }

    .couleur-routine {

        height: 5px;
        border-radius: 5px;
        margin-top: -10px;
        margin-bottom: 20px;
    }

    .jours-routine {

        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 5px;
        margin-bottom: 10px;
    }

    .jour-routine {

        padding: 12px 0;
        background: #E8DED0;
        color: #65564A;
        border: none;
        border-radius: 7px;
        font-size: 12px;
        cursor: pointer;
    }

    .jour-routine.selectionne {

        background: #65564A;
        color: white;
    }

    .precision-routine {

        color: #89796B;
        font-size: 12px;
        margin-bottom: 20px;
    }

    .actions-formulaire-routine {

        display: flex;
        gap: 10px;
        margin-top: 20px;
    }

    .actions-formulaire-routine button {

        flex: 1;
        border: none;
        border-radius: 8px;
        padding: 13px;
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
    }

    .annuler-routine {

        background: #E8DED0;
        color: #65564A;
    }

    .enregistrer-routine {

        background: #65564A;
        color: white;
    }

    .message-formulaire-routine {

        color: #A65353;
        font-size: 13px;
    }

`;

document.head.appendChild(
    styleFormulaireRoutine
);


// Créer la fenêtre

const fenetreRoutine =
    document.createElement("div");

fenetreRoutine.className = "fenetre-routine";

fenetreRoutine.hidden = true;

fenetreRoutine.innerHTML = `

    <form id="formulaire-routine"
          class="formulaire-routine"
          role="dialog"
          aria-modal="true"
          aria-labelledby="titre-formulaire-routine">

        <h2 id="titre-formulaire-routine">

            Nouvelle routine

        </h2>

        <label for="routine-titre">

            Nom de la routine

        </label>

        <input id="routine-titre"
               type="text"
               required
               placeholder="Ex. Repassage">


        <label for="routine-activite">

            Activité

        </label>

        <select id="routine-activite">

            ${activitesRoutines.map(activite => `

                <option value="${activite.nom}">

                    ${activite.nom}

                </option>

            `).join("")}

        </select>

        <div id="couleur-routine"
             class="couleur-routine"></div>


        <label for="routine-frequence">

            Fréquence

        </label>

        <select id="routine-frequence">

            <option value="daily">

                Tous les jours

            </option>

            <option value="weekly" selected>

                Chaque semaine

            </option>

            <option value="week_type">

                Selon le type de semaine

            </option>

        </select>


        <div id="bloc-type-routine" hidden>

            <label for="routine-type-semaine">

                Type de semaine

            </label>

            <select id="routine-type-semaine">

                <option>Maison & réseaux</option>

                <option>Tournage</option>

                <option>
                    Maison & préparation vidéo
                </option>

                <option>Congés</option>

                <option>Autre</option>

            </select>

        </div>


        <div id="bloc-jours-routine">

            <label id="label-jours-routine">

                Jours de la semaine

            </label>

            <div class="jours-routine">

                ${["Lun", "Mar", "Mer", "Jeu",
                   "Ven", "Sam", "Dim"].map(
                    (jour, index) => `

                    <button type="button"
                            class="jour-routine"
                            data-jour="${index + 1}"
                            aria-pressed="false">

                        ${jour}

                    </button>

                `).join("")}

            </div>

            <p id="precision-jours-routine"
               class="precision-routine">

                Sélectionne un ou plusieurs jours.

            </p>

        </div>


        <label for="routine-heure">

            Heure (facultative)

        </label>

        <input id="routine-heure"
               type="time">


        <label for="routine-notes">

            Notes (facultatives)

        </label>

        <textarea id="routine-notes"
                  rows="3"
                  placeholder="Une précision si nécessaire…"
        ></textarea>


        <div id="message-formulaire-routine"
             class="message-formulaire-routine"
             aria-live="polite"></div>


        <div class="actions-formulaire-routine">

            <button type="button"
                    id="annuler-routine"
                    class="annuler-routine">

                Annuler

            </button>

            <button type="submit"
                    id="enregistrer-routine"
                    class="enregistrer-routine">

                Enregistrer

            </button>

        </div>

    </form>

`;

document.body.appendChild(fenetreRoutine);


// Les éléments du formulaire

const formulaireRoutine =
    document.getElementById("formulaire-routine");

const frequenceRoutine =
    document.getElementById("routine-frequence");

const activiteRoutine =
    document.getElementById("routine-activite");

const joursRoutineSelectionnes = new Set();


// Actualiser la couleur de l'activité

function actualiserCouleurRoutine() {

    const activite = activitesRoutines.find(

        a => a.nom === activiteRoutine.value

    );

    document.getElementById(
        "couleur-routine"
    ).style.backgroundColor =
        activite?.couleur || "#E8DED0";
}


// Actualiser les options de fréquence

function actualiserOptionsRoutine() {

    const frequence = frequenceRoutine.value;

    document.getElementById(
        "bloc-type-routine"
    ).hidden = frequence !== "week_type";

    document.getElementById(
        "bloc-jours-routine"
    ).hidden = frequence === "daily";


    document.getElementById(
        "label-jours-routine"
    ).textContent = frequence === "week_type"

        ? "Jours de la semaine (facultatif)"

        : "Jours de la semaine";


    document.getElementById(
        "precision-jours-routine"
    ).textContent = frequence === "week_type"

        ? "Sans jour sélectionné, le Post-it sera placé dans la réserve de la semaine."

        : "Sélectionne un ou plusieurs jours.";
}


// Sélectionner les jours

function afficherJoursRoutine() {

    formulaireRoutine.querySelectorAll(
        ".jour-routine"
    ).forEach(bouton => {

        const jour = Number(bouton.dataset.jour);

        const selectionne =
            joursRoutineSelectionnes.has(jour);

        bouton.classList.toggle(
            "selectionne",
            selectionne
        );

        bouton.setAttribute(
            "aria-pressed",
            String(selectionne)
        );

    });
}


formulaireRoutine.querySelectorAll(
    ".jour-routine"
).forEach(bouton => {

    bouton.addEventListener("click", () => {

        const jour = Number(bouton.dataset.jour);

        if (joursRoutineSelectionnes.has(jour)) {

            joursRoutineSelectionnes.delete(jour);

        } else {

            joursRoutineSelectionnes.add(jour);
        }

        afficherJoursRoutine();

    });
});


// Réagir aux changements du formulaire

activiteRoutine.addEventListener(
    "change",
    actualiserCouleurRoutine
);

frequenceRoutine.addEventListener(
    "change",
    actualiserOptionsRoutine
);


// Ouvrir le formulaire

function ouvrirRoutine() {

    formulaireRoutine.reset();

    joursRoutineSelectionnes.clear();

    document.getElementById(
        "titre-formulaire-routine"
    ).textContent = "Nouvelle routine";

    document.getElementById(
        "message-formulaire-routine"
    ).textContent = "";

    afficherJoursRoutine();

    actualiserCouleurRoutine();

    actualiserOptionsRoutine();

    fenetreRoutine.hidden = false;

    formulaireRoutine.scrollTop = 0;

    document.getElementById(
        "routine-titre"
    ).focus();
}


// Fermer le formulaire

function fermerRoutine() {

    fenetreRoutine.hidden = true;

    formulaireRoutine.reset();

    joursRoutineSelectionnes.clear();
}


// Les boutons

document.getElementById(
    "ajouter-routine"
).addEventListener("click", () => ouvrirRoutine());

document.getElementById(
    "annuler-routine"
).addEventListener("click", () => fermerRoutine());


// Enregistrement provisoire
// La connexion à Supabase sera ajoutée ensuite

formulaireRoutine.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        document.getElementById(
            "message-formulaire-routine"
        ).textContent =
            "Le formulaire est prêt. L'enregistrement sera activé à la prochaine étape.";

    }
);


// Fermer en cas de déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) fermerRoutine();

});

// ENREGISTREMENT ET AFFICHAGE DES ROUTINES


let routinesEnregistrees = [];

let numeroChargementRoutines = 0;

let derniereSignatureRoutines = null;

let enregistrementRoutineEnCours = false;


// Présentation des routines enregistrées

const styleListeRoutines =
    document.createElement("style");

styleListeRoutines.textContent = `

    .ligne-routine {

        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 13px 0;
        color: #65564A;
    }

    .ligne-routine + .ligne-routine {

        border-top: 1px solid #E8DED0;
    }

    .ligne-routine:first-child {

        padding-top: 0;
    }

    .ligne-routine:last-child {

        padding-bottom: 0;
    }

    .contenu-ligne-routine {

        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .titre-ligne-routine {

        font-size: 15px;
        font-weight: 500;
        margin-bottom: 5px;
    }

    .frequence-ligne-routine {

        color: #89796B;
        font-size: 12px;
        line-height: 1.5;
    }

    .notes-ligne-routine {

        color: #89796B;
        font-size: 12px;
        margin-top: 6px;
        white-space: pre-wrap;
    }

    .routine-suspendue {

        opacity: 0.55;
    }

    .statut-routine {

        font-size: 11px;
        color: #89796B;
        margin-top: 5px;
    }

`;

document.head.appendChild(
    styleListeRoutines
);


// Traduire la fréquence en texte lisible

function descriptionFrequenceRoutine(routine) {

    const nomsJours = [

        "Lundi",
        "Mardi",
        "Mercredi",
        "Jeudi",
        "Vendredi",
        "Samedi",
        "Dimanche"

    ];

    const jours = (routine.weekdays || [])

        .slice()

        .sort((a, b) => a - b)

        .map(jour => nomsJours[jour - 1])

        .filter(Boolean)

        .join(" · ");


    let description = "";


    if (routine.frequency === "daily") {

        description = "Tous les jours";

    } else if (routine.frequency === "weekly") {

        description = jours || "Chaque semaine";

    } else if (routine.frequency === "week_type") {

        description = routine.week_type || "";

        description += jours

            ? " — " + jours

            : " — Dans la réserve";
    }


    if (routine.routine_time) {

        description += " · " +

            routine.routine_time

                .slice(0, 5)

                .replace(":", "h");
    }


    return description;
}


// Créer une ligne de routine

function creerLigneRoutine(routine) {

    const ligne =
        document.createElement("div");

    ligne.className = "ligne-routine";

    ligne.dataset.routineId = routine.id;


    if (!routine.active) {

        ligne.classList.add(
            "routine-suspendue"
        );
    }


    const contenu =
        document.createElement("div");

    contenu.className =
        "contenu-ligne-routine";


    const titre =
        document.createElement("div");

    titre.className =
        "titre-ligne-routine";

    titre.textContent = routine.title;


    const frequence =
        document.createElement("div");

    frequence.className =
        "frequence-ligne-routine";

    frequence.textContent =
        descriptionFrequenceRoutine(routine);


    contenu.append(titre, frequence);


    if (routine.notes) {

        const notes =
            document.createElement("div");

        notes.className =
            "notes-ligne-routine";

        notes.textContent = routine.notes;

        contenu.appendChild(notes);
    }


    if (!routine.active) {

        const statut =
            document.createElement("div");

        statut.className = "statut-routine";

        statut.textContent = "En pause";

        contenu.appendChild(statut);
    }


    ligne.appendChild(contenu);

    return ligne;
}


// Remplir les rubriques existantes

function afficherRoutinesEnregistrees() {

    const positionVerticale = window.scrollY;

    listeRoutines.querySelectorAll(
        ".rubrique-routines"
    ).forEach(rubrique => {

        const activite =
            rubrique.dataset.activite;

        const routines =
            routinesEnregistrees.filter(

                routine =>
                    routine.category === activite

            );


        const compteur = rubrique.querySelector(
            ".compteur-routines"
        );

        compteur.textContent =

            routines.length +

            (routines.length > 1

                ? " routines"

                : " routine");


        const contenu = rubrique.querySelector(
            ".contenu-activite-routines"
        );

        contenu.replaceChildren();


        if (routines.length === 0) {

            const texte =
                document.createElement("p");

            texte.className = "routine-vide";

            texte.textContent =
                "Aucune routine pour cette activité.";

            contenu.appendChild(texte);

        } else {

            routines.forEach(routine => {

                contenu.appendChild(
                    creerLigneRoutine(routine)
                );

            });
        }

    });


    if (pageRoutines.classList.contains("active")) {

        window.scrollTo(
            window.scrollX,
            positionVerticale
        );
    }
}


// Charger les routines depuis Supabase

async function chargerRoutines() {

    const numero = ++numeroChargementRoutines;

    const message = document.getElementById(
        "message-routines"
    );


    try {

        const session = await sessionActive();

        if (!session) return;


        const { data, error } = await db

            .from("routines")

            .select("*")

            .eq("user_id", session.user.id)

            .order("position", {
                ascending: true
            })

            .order("created_at", {
                ascending: true
            })

            .order("id", {
                ascending: true
            });


        if (
            numero !== numeroChargementRoutines ||

            document.getElementById(
                "espace-application"
            ).hidden

        ) return;


        if (error) throw error;


        const nouvellesRoutines = data || [];


        const signature = JSON.stringify({

            utilisateur: session.user.id,

            routines: nouvellesRoutines

        });


        // Ne pas reconstruire un affichage identique

        if (
            signature !== derniereSignatureRoutines
        ) {

            routinesEnregistrees =
                nouvellesRoutines;

            afficherRoutinesEnregistrees();

            derniereSignatureRoutines =
                signature;
        }


        if (message.textContent) {

            message.textContent = "";
        }


    } catch (error) {

        if (
            numero !== numeroChargementRoutines
        ) return;

        console.error(error);

        message.textContent =
            "Impossible de charger les routines. Réessaie.";
    }
}


// Enregistrer une nouvelle routine

formulaireRoutine.addEventListener(

    "submit",

    async event => {

        event.preventDefault();

        event.stopImmediatePropagation();


        if (enregistrementRoutineEnCours) return;


        const message = document.getElementById(
            "message-formulaire-routine"
        );

        message.textContent = "";


        const titre = document.getElementById(
            "routine-titre"
        ).value.trim();


        const activite = activiteRoutine.value;

        const frequence = frequenceRoutine.value;


        const jours = frequence === "daily"

            ? []

            : Array.from(
                joursRoutineSelectionnes
            ).sort((a, b) => a - b);


        const typeSemaine =

            frequence === "week_type"

                ? document.getElementById(
                    "routine-type-semaine"
                ).value.trim()

                : null;


        const heure = document.getElementById(
            "routine-heure"
        ).value || null;


        const notes = document.getElementById(
            "routine-notes"
        ).value.trim();


        // Vérifier les informations

        if (!titre) {

            message.textContent =
                "Indique le nom de ta routine.";

            return;
        }


        if (
            frequence === "weekly" &&
            jours.length === 0
        ) {

            message.textContent =
                "Sélectionne au moins un jour.";

            return;
        }


        if (
            frequence === "week_type" &&
            !typeSemaine
        ) {

            message.textContent =
                "Sélectionne un type de semaine.";

            return;
        }


        const boutonEnregistrer =
            document.getElementById(
                "enregistrer-routine"
            );

        const boutonAnnuler =
            document.getElementById(
                "annuler-routine"
            );


        enregistrementRoutineEnCours = true;

        boutonEnregistrer.disabled = true;

        boutonAnnuler.disabled = true;

        boutonEnregistrer.textContent =
            "Enregistrement…";


        try {

            const session = await sessionActive();

            if (!session) {

                throw new Error(
                    "Session indisponible"
                );
            }


            const positions =
                routinesEnregistrees

                    .filter(
                        r => r.category === activite
                    )

                    .map(
                        r => Number(r.position) || 0
                    );


            const position =

                Math.max(-1, ...positions) + 1;


            const nouvelleRoutine = {

                user_id: session.user.id,

                title: titre,

                category: activite,

                frequency: frequence,

                weekdays: jours,

                week_type: typeSemaine,

                routine_time: heure,

                notes: notes,

                position: position,

                active: true,

                start_date: dateLocale()

            };


            const { error } = await db

                .from("routines")

                .insert(nouvelleRoutine)

                .select("id")

                .single();


            if (error) throw error;


            // Fermer le formulaire

            fermerRoutine();


            // Ouvrir la rubrique correspondante

            rubriquesRoutinesOuvertes.add(
                activite
            );

            listeRoutines.querySelectorAll(
                ".rubrique-routines"
            ).forEach(rubrique => {

                if (
                    rubrique.dataset.activite
                    !== activite
                ) return;


                rubrique.querySelector(
                    ".contenu-activite-routines"
                ).hidden = false;


                rubrique.querySelector(
                    ".entete-activite-routines"
                ).setAttribute(
                    "aria-expanded",
                    "true"
                );

            });


            await chargerRoutines();


        } catch (error) {

            console.error(error);

            message.textContent =
                "Impossible d'enregistrer la routine. Réessaie.";


        } finally {

            enregistrementRoutineEnCours = false;

            boutonEnregistrer.disabled = false;

            boutonAnnuler.disabled = false;

            boutonEnregistrer.textContent =
                "Enregistrer";
        }

    },

    true

);


// Actualiser à l'ouverture de l'onglet

document.querySelector(
    '[data-page="routines"]'
).addEventListener(

    "click",

    () => chargerRoutines()

);


// Synchroniser uniquement lorsque nécessaire

function actualiserRoutinesVisibles() {

    if (
        document.hidden ||

        document.getElementById(
            "espace-application"
        ).hidden ||

        !pageRoutines.classList.contains("active") ||

        !fenetreRoutine.hidden ||

        enregistrementRoutineEnCours

    ) return;


    chargerRoutines();
}


window.addEventListener(

    "focus",

    actualiserRoutinesVisibles

);


document.addEventListener(

    "visibilitychange",

    actualiserRoutinesVisibles

);


setInterval(

    actualiserRoutinesVisibles,

    15000

);


// Gérer la connexion et la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (session) {

        setTimeout(
            actualiserRoutinesVisibles,
            0
        );

    } else {

        numeroChargementRoutines++;

        routinesEnregistrees = [];

        derniereSignatureRoutines = null;

        rubriquesRoutinesOuvertes.clear();

        afficherRubriquesRoutines();
    }

});


// Premier chargement

actualiserRoutinesVisibles();

// MODIFICATION, SUSPENSION ET SUPPRESSION DES ROUTINES


let routineEnModification = null;

let actionRoutineEnCours = false;


// Présentation des boutons d'action

const styleActionsRoutines =
    document.createElement("style");

styleActionsRoutines.textContent = `

    .actions-ligne-routine {

        display: flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
    }

    .bouton-action-routine {

        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        padding: 5px;
        border: none;
        border-radius: 7px;
        background: transparent;
        color: #65564A;
        cursor: pointer;
    }

    .bouton-action-routine:hover {

        background: #E8DED0;
    }

    .bouton-action-routine:disabled {

        opacity: 0.4;
        cursor: default;
    }

    @media (max-width: 600px) {

        .actions-ligne-routine {

            gap: 2px;
        }

        .bouton-action-routine {

            width: 30px;
            height: 34px;
        }
    }

`;

document.head.appendChild(
    styleActionsRoutines
);


// Pictogrammes des actions

const pictogrammesActionsRoutines = {

    modifier: `
        <path d="M12 20H21"/>
        <path d="M16 4L20 8L8 20L3 21L4 16Z"/>
        <path d="M14 6L18 10"/>
    `,

    pause: `
        <circle cx="12" cy="12" r="9"/>
        <path d="M10 8V16M14 8V16"/>
    `,

    reprendre: `
        <circle cx="12" cy="12" r="9"/>
        <path d="M10 8L16 12L10 16Z"/>
    `,

    supprimer: `
        <path d="M3 6H21M9 6V3H15V6"/>
        <path d="M5 6L6 21H18L19 6"/>
        <path d="M10 10V17M14 10V17"/>
    `

};


// Créer un bouton d'action

function creerBoutonActionRoutine(
    icone,
    titre,
    action
) {

    const bouton =
        document.createElement("button");

    bouton.type = "button";

    bouton.className =
        "bouton-action-routine";

    bouton.title = titre;

    bouton.setAttribute(
        "aria-label",
        titre
    );

    bouton.innerHTML = `

        <svg width="20"
             height="20"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${pictogrammesActionsRoutines[icone]}

        </svg>

    `;

    bouton.addEventListener(
        "click",
        () => action(bouton)
    );

    return bouton;
}


// Ajouter les actions aux routines

const creerLigneRoutineAvantActions =
    creerLigneRoutine;

creerLigneRoutine = function(routine) {

    const ligne =
        creerLigneRoutineAvantActions(routine);

    const actions =
        document.createElement("div");

    actions.className =
        "actions-ligne-routine";


    const modifier =
        creerBoutonActionRoutine(

            "modifier",

            "Modifier la routine",

            () => modifierRoutine(routine)
        );


    const suspendre =
        creerBoutonActionRoutine(

            routine.active
                ? "pause"
                : "reprendre",

            routine.active
                ? "Suspendre la routine"
                : "Réactiver la routine",

            bouton =>
                changerStatutRoutine(
                    routine,
                    bouton
                )
        );


    const supprimer =
        creerBoutonActionRoutine(

            "supprimer",

            "Supprimer la routine",

            bouton =>
                supprimerRoutine(
                    routine,
                    bouton
                )
        );


    actions.append(
        modifier,
        suspendre,
        supprimer
    );

    ligne.appendChild(actions);

    return ligne;
};


// Réinitialiser le mode modification

const ouvrirRoutineAvantModification =
    ouvrirRoutine;

ouvrirRoutine = function() {

    if (
        enregistrementRoutineEnCours ||
        actionRoutineEnCours
    ) return;

    routineEnModification = null;

    ouvrirRoutineAvantModification();
};


const fermerRoutineAvantModification =
    fermerRoutine;

fermerRoutine = function() {

    routineEnModification = null;

    fermerRoutineAvantModification();
};


// Ouvrir une routine existante

function modifierRoutine(routine) {

    if (
        enregistrementRoutineEnCours ||
        actionRoutineEnCours
    ) return;


    ouvrirRoutine();

    routineEnModification = routine;


    document.getElementById(
        "titre-formulaire-routine"
    ).textContent = "Modifier ma routine";


    document.getElementById(
        "routine-titre"
    ).value = routine.title;


    activiteRoutine.value =
        routine.category;


    frequenceRoutine.value =
        routine.frequency;


    if (routine.week_type) {

        document.getElementById(
            "routine-type-semaine"
        ).value = routine.week_type;
    }


    joursRoutineSelectionnes.clear();

    (routine.weekdays || []).forEach(jour => {

        joursRoutineSelectionnes.add(
            Number(jour)
        );

    });


    document.getElementById(
        "routine-heure"
    ).value = routine.routine_time

        ? routine.routine_time.slice(0, 5)

        : "";


    document.getElementById(
        "routine-notes"
    ).value = routine.notes || "";


    afficherJoursRoutine();

    actualiserCouleurRoutine();

    actualiserOptionsRoutine();
}


// Enregistrer les modifications

// Ce gestionnaire intercepte uniquement
// les modifications de routines existantes.

fenetreRoutine.addEventListener(

    "submit",

    async event => {

        if (!routineEnModification) return;


        event.preventDefault();

        event.stopImmediatePropagation();


        if (enregistrementRoutineEnCours) return;


        const routine = routineEnModification;


        const message = document.getElementById(
            "message-formulaire-routine"
        );

        message.textContent = "";


        const titre = document.getElementById(
            "routine-titre"
        ).value.trim();


        const activite = activiteRoutine.value;

        const frequence = frequenceRoutine.value;


        const jours = frequence === "daily"

            ? []

            : Array.from(
                joursRoutineSelectionnes
            ).sort((a, b) => a - b);


        const typeSemaine =
            frequence === "week_type"

                ? document.getElementById(
                    "routine-type-semaine"
                ).value.trim()

                : null;


        const heure = document.getElementById(
            "routine-heure"
        ).value || null;


        const notes = document.getElementById(
            "routine-notes"
        ).value.trim();


        if (!titre) {

            message.textContent =
                "Indique le nom de ta routine.";

            return;
        }


        if (
            frequence === "weekly" &&
            jours.length === 0
        ) {

            message.textContent =
                "Sélectionne au moins un jour.";

            return;
        }


        if (
            frequence === "week_type" &&
            !typeSemaine
        ) {

            message.textContent =
                "Sélectionne un type de semaine.";

            return;
        }


        const boutonEnregistrer =
            document.getElementById(
                "enregistrer-routine"
            );

        const boutonAnnuler =
            document.getElementById(
                "annuler-routine"
            );


        enregistrementRoutineEnCours = true;

        boutonEnregistrer.disabled = true;

        boutonAnnuler.disabled = true;

        boutonEnregistrer.textContent =
            "Enregistrement…";


        try {

            const session = await sessionActive();

            if (!session) {

                throw new Error(
                    "Session indisponible"
                );
            }


            const modifications = {

                title: titre,

                category: activite,

                frequency: frequence,

                weekdays: jours,

                week_type: typeSemaine,

                routine_time: heure,

                notes: notes,

                updated_at:
                    new Date().toISOString()

            };


            // Si l'activité change,
            // placer la routine en fin de rubrique

            if (activite !== routine.category) {

                const positions =
                    routinesEnregistrees

                        .filter(
                            r => r.category === activite
                        )

                        .map(
                            r => Number(r.position) || 0
                        );


                modifications.position =
                    Math.max(-1, ...positions) + 1;
            }


            const { error } = await db

                .from("routines")

                .update(modifications)

                .eq("id", routine.id)

                .eq("user_id", session.user.id)

                .select("id")

                .single();


            if (error) throw error;


            fermerRoutine();


            // Ouvrir la rubrique de destination

            rubriquesRoutinesOuvertes.add(
                activite
            );

            listeRoutines.querySelectorAll(
                ".rubrique-routines"
            ).forEach(rubrique => {

                if (
                    rubrique.dataset.activite
                    !== activite
                ) return;


                rubrique.querySelector(
                    ".contenu-activite-routines"
                ).hidden = false;


                rubrique.querySelector(
                    ".entete-activite-routines"
                ).setAttribute(
                    "aria-expanded",
                    "true"
                );

            });


            await chargerRoutines();


        } catch (error) {

            console.error(error);

            message.textContent =
                "Impossible de modifier la routine. Réessaie.";


        } finally {

            enregistrementRoutineEnCours = false;

            boutonEnregistrer.disabled = false;

            boutonAnnuler.disabled = false;

            boutonEnregistrer.textContent =
                "Enregistrer";
        }

    },

    true

);


// Suspendre ou réactiver une routine

async function changerStatutRoutine(
    routine,
    bouton
) {

    if (
        actionRoutineEnCours ||
        enregistrementRoutineEnCours
    ) return;


    actionRoutineEnCours = true;

    bouton.disabled = true;


    try {

        const session = await sessionActive();

        if (!session) {

            throw new Error(
                "Session indisponible"
            );
        }


        const { error } = await db

            .from("routines")

            .update({

                active: !routine.active,

                updated_at:
                    new Date().toISOString()

            })

            .eq("id", routine.id)

            .eq("user_id", session.user.id)

            .select("id")

            .single();


        if (error) throw error;


        await chargerRoutines();


    } catch (error) {

        console.error(error);

        document.getElementById(
            "message-routines"
        ).textContent =
            "Impossible de changer le statut de la routine.";


    } finally {

        actionRoutineEnCours = false;

        bouton.disabled = false;
    }
}


// Supprimer définitivement une routine

async function supprimerRoutine(
    routine,
    bouton
) {

    if (
        actionRoutineEnCours ||
        enregistrementRoutineEnCours
    ) return;


    const confirmation = window.confirm(

        'Supprimer définitivement la routine « ' +

        routine.title +

        ' » ?\n\n' +

        'Les Post-it déjà créés seront conservés.'

    );


    if (!confirmation) return;


    actionRoutineEnCours = true;

    bouton.disabled = true;


    try {

        const session = await sessionActive();

        if (!session) {

            throw new Error(
                "Session indisponible"
            );
        }


        const { error } = await db

            .from("routines")

            .delete()

            .eq("id", routine.id)

            .eq("user_id", session.user.id)

            .select("id")

            .single();


        if (error) throw error;


        await chargerRoutines();


    } catch (error) {

        console.error(error);

        document.getElementById(
            "message-routines"
        ).textContent =
            "Impossible de supprimer la routine.";


    } finally {

        actionRoutineEnCours = false;

        bouton.disabled = false;
    }
}


// Actualiser les routines avec leurs actions

afficherRoutinesEnregistrees();



// SUPPRESSION DES ROUTINES AVEC CHOIX DES POST-IT

const styleSuppressionRoutine =
    document.createElement("style");

styleSuppressionRoutine.textContent = `
    .choix-suppression-routine {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 15px;
        margin-bottom: 12px;
        background: white;
        border: 1px solid #E8DED0;
        border-radius: 10px;
        cursor: pointer;
    }

    .choix-suppression-routine:has(input:checked) {
        background: #F0E8DE;
        border-color: #B4A293;
    }

    .choix-suppression-routine input {
        width: 18px;
        height: 18px;
        margin: 3px 0 0;
        padding: 0;
        flex-shrink: 0;
        accent-color: #65564A;
    }

    .choix-suppression-routine strong {
        display: block;
        font-size: 14px;
        font-weight: 500;
        margin-bottom: 6px;
    }

    .choix-suppression-routine small {
        display: block;
        color: #89796B;
        font-size: 12px;
        line-height: 1.5;
    }

    #fenetre-suppression-routine {
        z-index: 1250;
    }

    #nom-suppression-routine {
        font-weight: 500;
        overflow-wrap: anywhere;
    }
`;

document.head.appendChild(styleSuppressionRoutine);


const fenetreSuppressionRoutine =
    document.createElement("div");

fenetreSuppressionRoutine.id =
    "fenetre-suppression-routine";

fenetreSuppressionRoutine.className =
    "fenetre-routine";

fenetreSuppressionRoutine.hidden = true;

fenetreSuppressionRoutine.innerHTML = `

    <form class="formulaire-routine"
          id="formulaire-suppression-routine"
          role="dialog"
          aria-modal="true"
          aria-labelledby="titre-suppression-routine">

        <h2 id="titre-suppression-routine">
            Supprimer cette routine
        </h2>

        <p id="nom-suppression-routine"></p>

        <p class="precision-routine">
            Que souhaites-tu faire des Post-it
            déjà générés ?
        </p>

        <label class="choix-suppression-routine">

            <input type="radio"
                   name="choix-suppression-routine"
                   value="conserver"
                   checked>

            <span>
                <strong>
                    Supprimer uniquement la routine
                </strong>

                <small>
                    Conserver les Post-it déjà
                    présents dans le planning.
                </small>
            </span>

        </label>

        <label class="choix-suppression-routine">

            <input type="radio"
                   name="choix-suppression-routine"
                   value="supprimer">

            <span>
                <strong>
                    Supprimer la routine et ses
                    futurs Post-it
                </strong>

                <small>
                    Supprimer les Post-it à partir
                    d'aujourd'hui, y compris ceux
                    déplacés ou personnalisés et
                    ceux des réserves actuelles
                    et futures.
                </small>
            </span>

        </label>

        <p class="precision-routine">
            Les Post-it passés et les autres
            tâches seront conservés.
        </p>

        <div id="message-suppression-routine"
             class="message-formulaire-routine"
             aria-live="polite">
        </div>

        <div class="actions-formulaire-routine">

            <button type="button"
                    id="annuler-suppression-routine"
                    class="annuler-routine">
                Annuler
            </button>

            <button type="submit"
                    id="valider-suppression-routine"
                    class="enregistrer-routine">
                Supprimer
            </button>

        </div>

    </form>
`;

document.body.appendChild(
    fenetreSuppressionRoutine
);


const formulaireSuppressionRoutine =
    document.getElementById(
        "formulaire-suppression-routine"
    );

const boutonAnnulerSuppressionRoutine =
    document.getElementById(
        "annuler-suppression-routine"
    );

const boutonValiderSuppressionRoutine =
    document.getElementById(
        "valider-suppression-routine"
    );

const messageSuppressionRoutine =
    document.getElementById(
        "message-suppression-routine"
    );

let contexteSuppressionRoutine = null;


// Ouvrir la nouvelle fenêtre

supprimerRoutine = function(routine, bouton) {

    if (
        actionRoutineEnCours ||
        enregistrementRoutineEnCours ||
        !fenetreSuppressionRoutine.hidden
    ) return;

    contexteSuppressionRoutine = {
        routine,
        bouton
    };

    formulaireSuppressionRoutine.reset();

    messageSuppressionRoutine.textContent = "";

    document.getElementById(
        "nom-suppression-routine"
    ).textContent = routine.title;

    fenetreSuppressionRoutine.hidden = false;

    formulaireSuppressionRoutine.scrollTop = 0;

    boutonAnnulerSuppressionRoutine.focus();
};


// Fermer sans supprimer

function fermerSuppressionRoutine() {

    fenetreSuppressionRoutine.hidden = true;

    contexteSuppressionRoutine = null;

    formulaireSuppressionRoutine.reset();

    messageSuppressionRoutine.textContent = "";
}


boutonAnnulerSuppressionRoutine.addEventListener(
    "click",
    () => {
        if (!actionRoutineEnCours) {
            fermerSuppressionRoutine();
        }
    }
);


document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        !fenetreSuppressionRoutine.hidden &&
        !actionRoutineEnCours
    ) {
        fermerSuppressionRoutine();
    }
});


// Confirmer la suppression

formulaireSuppressionRoutine.addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        if (
            actionRoutineEnCours ||
            enregistrementRoutineEnCours ||
            !contexteSuppressionRoutine
        ) return;

        const { routine, bouton } =
            contexteSuppressionRoutine;

        const choix =
            formulaireSuppressionRoutine
                .querySelector(
                    'input[name="choix-suppression-routine"]:checked'
                ).value;

        const supprimerPostits =
            choix === "supprimer";

        const radios =
            formulaireSuppressionRoutine
                .querySelectorAll('input[type="radio"]');

        actionRoutineEnCours = true;

        bouton.disabled = true;

        boutonAnnulerSuppressionRoutine.disabled = true;

        boutonValiderSuppressionRoutine.disabled = true;

        radios.forEach(radio => {
            radio.disabled = true;
        });

        boutonValiderSuppressionRoutine.textContent =
            "Suppression…";

        messageSuppressionRoutine.textContent = "";

        try {

            const session = await sessionActive();

            if (
                !session ||
                session.user.id !== routine.user_id ||
                !contexteSuppressionRoutine ||
                fenetreSuppressionRoutine.hidden
            ) {
                throw new Error("Session indisponible");
            }

            const { data, error } = await db.rpc(
                "supprimer_routine_complete",
                {
                    p_routine_id: routine.id,
                    p_supprimer_postits: supprimerPostits,
                    p_aujourdhui: dateLocale()
                }
            );

            if (error) throw error;

            if (!data || data.success !== true) {
                throw new Error(
                    "Suppression non confirmée"
                );
            }

            fermerSuppressionRoutine();

            await chargerRoutines();

            if (supprimerPostits) {

                const nombre =
                    data.postits_supprimes || 0;

                alert(
                    "Routine supprimée.\n\n" +
                    nombre +
                    (nombre > 1
                        ? " Post-it supprimés."
                        : " Post-it supprimé.")
                );

            }

        } catch (error) {

            console.error(error);

            messageSuppressionRoutine.textContent =
                "Impossible de confirmer la suppression. " +
                "Vérifie ta connexion et actualise " +
                "les routines avant de réessayer.";

        } finally {

            actionRoutineEnCours = false;

            bouton.disabled = false;

            boutonAnnulerSuppressionRoutine.disabled =
                false;

            boutonValiderSuppressionRoutine.disabled =
                false;

            boutonValiderSuppressionRoutine.textContent =
                "Supprimer";

            radios.forEach(radio => {
                radio.disabled = false;
            });
        }
    }
);


// Fermer en cas de déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {
        fermerSuppressionRoutine();
    }
});
