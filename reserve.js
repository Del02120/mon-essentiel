
// ==================================================
// MON ESSENTIEL — RESERVE HEBDOMADAIRE
// ==================================================


// Présentation de la réserve

const styleReserve = document.createElement("style");

styleReserve.textContent = `

    .reserve-planning {

        background: #F0EAE1;
        border: 1px solid #D5C7B8;
        border-radius: 12px;
        padding: 14px;
        margin: 0 0 18px;
    }

    .entete-reserve {

        display: flex;
        align-items: center;
        gap: 10px;
    }

    .titre-reserve {

        display: flex;
        align-items: center;
        gap: 8px;
        color: #65564A;
        font-size: 16px;
        font-weight: 500;
    }

    .compteur-reserve {

        font-size: 12px;
        color: #89796B;
        white-space: nowrap;
    }

    .actions-reserve {

        display: flex;
        align-items: center;
        gap: 6px;
        margin-left: auto;
    }

    .bouton-reserve {

        display: flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border: none;
        border-radius: 8px;
        padding: 5px;
        background: transparent;
        color: #65564A;
        cursor: pointer;
    }

    .bouton-reserve:hover {

        background: #E8DED0;
    }

    .bouton-reserve:disabled {

        opacity: 0.4;
        cursor: default;
    }

    .fleche-reserve {

        transition: transform 0.2s ease;
    }

    #replier-reserve[aria-expanded="false"]
    .fleche-reserve {

        transform: rotate(180deg);
    }

    .contenu-reserve {

        margin-top: 12px;
    }

    .liste-reserve {

        display: grid;
        grid-template-columns:
            repeat(auto-fill, minmax(160px, 1fr));
        gap: 9px;
        min-height: 65px;
        align-items: start;
    }

    .reserve-vide {

        grid-column: 1 / -1;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 65px;
        margin: 0;
        padding: 10px;
        border: 1px dashed #D5C7B8;
        border-radius: 8px;
        color: #89796B;
        font-size: 13px;
        text-align: center;
        line-height: 1.5;
    }

    .message-reserve {

        font-size: 13px;
        color: #89796B;
    }

    .message-reserve:empty {

        display: none;
    }

    .postit-reserve {

        display: flex;
        flex-direction: column;
        gap: 5px;
        padding: 10px;
        border-radius: 7px;
        color: #65564A;
        font-size: 14px;
        overflow-wrap: anywhere;
        min-width: 0;
    }

    .actions-postit-reserve {

        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 4px;
    }

    @media (max-width: 600px) {

        .reserve-planning {

            padding: 10px;
        }

        .entete-reserve {

            gap: 6px;
        }

        .titre-reserve {

            font-size: 15px;
        }

        .compteur-reserve {

            font-size: 11px;
        }

        .liste-reserve {

            grid-template-columns:
                repeat(2, minmax(0, 1fr));
        }

        .actions-reserve {

            gap: 2px;
        }
    }

`;

document.head.appendChild(styleReserve);


// Pictogrammes

const pictogrammesReserve = {

    reserve: `
        <path d="M4 4H20L22 14V20H2V14Z"/>
        <path d="M2 14H8L10 17H14L16 14H22"/>
    `,

    ajouter: `
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 8V16M8 12H16"/>
    `,

    fleche: `
        <path d="M6 15L12 9L18 15"/>
    `,

    modifier: `
        <path d="M12 20H21"/>
        <path d="M16 4L20 8L8 20L3 21L4 16Z"/>
        <path d="M14 6L18 10"/>
    `,

    terminer: `
        <path d="M5 12L10 17L19 7"/>
    `,

    deplacer: `
        <circle cx="9" cy="5" r="1"/>
        <circle cx="15" cy="5" r="1"/>
        <circle cx="9" cy="12" r="1"/>
        <circle cx="15" cy="12" r="1"/>
        <circle cx="9" cy="19" r="1"/>
        <circle cx="15" cy="19" r="1"/>
    `

};


function iconeReserve(nom, classe = "") {

    return `

        <svg class="${classe}"
             width="20"
             height="20"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${pictogrammesReserve[nom] || ""}

        </svg>

    `;
}


// Création de la réserve

const panneauReserve =
    document.createElement("div");

panneauReserve.id = "reserve-planning";

panneauReserve.className = "reserve-planning";


panneauReserve.innerHTML = `

    <div class="entete-reserve">

        <div class="titre-reserve">

            ${iconeReserve("reserve")}

            <span>Ma réserve</span>

        </div>

        <span class="compteur-reserve"
              id="compteur-reserve">

            0 Post-it

        </span>

        <div class="actions-reserve">

            <button type="button"
                    class="bouton-reserve"
                    id="ajouter-reserve"
                    title="Ajouter un Post-it"
                    aria-label="Ajouter un Post-it dans la réserve"
                    disabled>

                ${iconeReserve("ajouter")}

            </button>

            <button type="button"
                    class="bouton-reserve"
                    id="replier-reserve"
                    title="Replier la réserve"
                    aria-label="Replier la réserve"
                    aria-controls="contenu-reserve"
                    aria-expanded="true">

                ${iconeReserve(
                    "fleche",
                    "fleche-reserve"
                )}

            </button>

        </div>

    </div>

    <div class="contenu-reserve"
         id="contenu-reserve">

        <p class="message-reserve"
           id="message-reserve"></p>

        <div class="liste-reserve"
             id="liste-reserve">

            <p class="reserve-vide">

                Les Post-it sans jour défini
                apparaîtront ici.

            </p>

        </div>

    </div>

`;


// Insérer la réserve au-dessus du planning

const defilementPourReserve =
    pagePlanning.querySelector(
        ".planning-defilement"
    );

defilementPourReserve.before(
    panneauReserve
);


// Variables de la réserve

const listeReserve =
    document.getElementById("liste-reserve");

const contenuReserve =
    document.getElementById("contenu-reserve");

const boutonReplierReserve =
    document.getElementById("replier-reserve");

const boutonAjouterReserve =
    document.getElementById("ajouter-reserve");

const compteurReserve =
    document.getElementById("compteur-reserve");

const messageReserve =
    document.getElementById("message-reserve");


let reserveOuverte = true;

let tachesReserve = [];


// Replier ou déplier la réserve

function afficherEtatReserve() {

    contenuReserve.hidden = !reserveOuverte;

    boutonReplierReserve.setAttribute(

        "aria-expanded",

        String(reserveOuverte)

    );


    const titre = reserveOuverte

        ? "Replier la réserve"

        : "Déplier la réserve";


    boutonReplierReserve.title = titre;

    boutonReplierReserve.setAttribute(

        "aria-label",

        titre

    );
}


boutonReplierReserve.addEventListener(

    "click",

    () => {

        reserveOuverte = !reserveOuverte;

        afficherEtatReserve();

    }

);


afficherEtatReserve();
