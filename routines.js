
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
