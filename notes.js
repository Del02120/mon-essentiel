
// ==================================================
// MON ESSENTIEL — MES NOTES
// ETAPE 1 : INTERFACE ET FORMULAIRE
// ==================================================

const pageNotes = document.getElementById("notes");

const rubriquesNotesOuvertes = new Set();

let notesEnregistrees = [];


// STYLE

const styleNotes = document.createElement("style");

styleNotes.textContent = `

    .entete-notes {

        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        margin-bottom: 20px;
    }

    .entete-notes h2 {

        margin: 0 0 6px;
        color: #65564A;
    }

    .sous-titre-notes {

        color: #89796B;
        font-size: 13px;
        margin: 0;
    }

    .bouton-ajouter-note {

        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        background: #65564A;
        color: white;
        border: none;
        border-radius: 9px;
        padding: 12px 16px;
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        white-space: nowrap;
    }

    .recherche-notes {

        position: relative;
        margin-bottom: 20px;
    }

    .recherche-notes svg {

        position: absolute;
        left: 13px;
        top: 14px;
        color: #89796B;
        pointer-events: none;
    }

    .recherche-notes input {

        padding-left: 42px;
        margin: 0;
        box-sizing: border-box;
    }

    .rubrique-notes {

        border: 1px solid #E8DED0;
        border-radius: 12px;
        overflow: hidden;
        margin-bottom: 12px;
        background: white;
    }

    .entete-activite-notes {

        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 15px;
        border: none;
        color: #65564A;
        font-family: inherit;
        font-size: 16px;
        text-align: left;
        cursor: pointer;
    }

    .nom-activite-notes {

        flex: 1;
    }

    .compteur-notes {

        font-size: 13px;
        opacity: 0.8;
    }

    .chevron-notes {

        transition: transform 0.2s;
    }

    .entete-activite-notes[aria-expanded="true"]
    .chevron-notes {

        transform: rotate(180deg);
    }

    .contenu-activite-notes {

        padding: 12px;
    }

    .notes-vides {

        color: #89796B;
        font-size: 13px;
        padding: 8px;
        margin: 0;
    }

    .grille-notes {

        display: grid;
        grid-template-columns:
            repeat(auto-fill, minmax(240px, 1fr));
        gap: 12px;
    }

    .carte-note {

        background: #FAF8F3;
        border: 1px solid #E8DED0;
        border-radius: 9px;
        padding: 14px;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .carte-note h4 {

        color: #65564A;
        font-size: 16px;
        margin: 0 0 10px;
        font-weight: 500;
    }

    .texte-carte-note {

        font-size: 14px;
        line-height: 1.6;
        color: #65564A;
        white-space: pre-wrap;
    }

    .semaine-carte-note {

        font-size: 12px;
        color: #89796B;
        margin-top: 12px;
    }

    .actions-carte-note {

        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 12px;
    }

    .action-note {

        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        border: none;
        border-radius: 6px;
        padding: 8px;
        color: #89796B;
        cursor: pointer;
    }

    .action-note:hover {

        background: #E8DED0;
    }

    .fenetre-note {

        z-index: 1100;
    }

    .formulaire-note {

        max-height: 90vh;
        overflow-y: auto;
        box-sizing: border-box;
    }

    .formulaire-note textarea {

        display: block;
        width: 100%;
        min-height: 160px;
        padding: 13px;
        border: 1px solid #E8DED0;
        border-radius: 9px;
        background: #FAF8F3;
        color: #65564A;
        font-family: inherit;
        font-size: 16px;
        line-height: 1.6;
        resize: vertical;
        box-sizing: border-box;
    }

    .formulaire-note select {

        width: 100%;
        padding: 13px;
        margin-bottom: 20px;
        border: 1px solid #E8DED0;
        border-radius: 9px;
        background: #FAF8F3;
        color: #65564A;
        font-family: inherit;
        font-size: 16px;
        box-sizing: border-box;
    }

    .aide-dictee-note {

        display: flex;
        align-items: center;
        gap: 8px;
        color: #89796B;
        font-size: 12px;
        line-height: 1.5;
        margin: 9px 0 22px;
    }

    .aide-semaine-note {

        font-size: 12px;
        color: #89796B;
        line-height: 1.5;
        margin: -10px 0 16px;
    }

    .message-notes {

        color: #89796B;
        font-size: 13px;
    }

    @media (max-width: 600px) {

        .entete-notes h2 {

            font-size: 25px;
        }

        .bouton-ajouter-note {

            padding: 10px 12px;
            font-size: 13px;
        }

        .grille-notes {

            grid-template-columns: 1fr;
        }

        .formulaire-note {

            max-height: 85dvh;
        }

    }

`;

document.head.appendChild(styleNotes);


// PICTOGRAMMES

const pictogrammesNotes = {

    ajouter: `
        <path d="M12 5V19M5 12H19"/>
    `,

    recherche: `
        <circle cx="10.5" cy="10.5" r="6.5"/>
        <path d="M16 16L21 21"/>
    `,

    chevron: `
        <path d="M6 9L12 15L18 9"/>
    `,

    micro: `
        <rect x="9" y="2" width="6"
              height="13" rx="3"/>
        <path d="M5 10V12A7 7 0 0 0 19 12V10
                 M12 19V22M8 22H16"/>
    `,

    modifier: `
        <path d="M4 20L8 19L20 7L17 4L5 16Z
                 M14 7L17 10"/>
    `,

    supprimer: `
        <path d="M3 6H21M9 6V3H15V6
                 M5 6L6 21H18L19 6
                 M10 10V17M14 10V17"/>
    `,

    postit: `
        <rect x="3" y="5" width="18"
              height="16" rx="2"/>
        <path d="M7 3V7M17 3V7M3 10H21
                 M12 13V18M9.5 15.5H14.5"/>
    `

};


function iconeNote(nom, taille = 20, classe = "") {

    return `

        <svg width="${taille}"
             height="${taille}"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             class="${classe}"
             aria-hidden="true">

            ${pictogrammesNotes[nom] || ""}

        </svg>

    `;

}


// PAGE PRINCIPALE

pageNotes.innerHTML = `

    <div class="entete-notes">

        <div>

            <h2>Mes notes</h2>

            <p class="sous-titre-notes">

                Tout ce que je souhaite garder en tête.

            </p>

        </div>

        <button type="button"
                id="ajouter-note"
                class="bouton-ajouter-note">

            ${iconeNote("ajouter", 18)}

            Nouvelle note

        </button>

    </div>

    <div class="recherche-notes">

        ${iconeNote("recherche")}

        <input type="search"
               id="rechercher-note"
               placeholder="Rechercher une note…"
               aria-label="Rechercher une note">

    </div>

    <p id="message-notes"
       class="message-notes"
       role="status"
       hidden>
    </p>

    <div id="liste-notes"></div>

`;


const listeNotes =
    document.getElementById("liste-notes");

const rechercheNotes =
    document.getElementById("rechercher-note");


// AFFICHER LES RUBRIQUES PAR ACTIVITE

function afficherRubriquesNotes() {

    listeNotes.replaceChildren();


    for (const activite of activitesRoutines) {

        const rubrique =
            document.createElement("section");

        rubrique.className = "rubrique-notes";

        rubrique.dataset.activite = activite.nom;


        const ouverte =

            rubriquesNotesOuvertes.has(activite.nom);


        const entete =
            document.createElement("button");

        entete.type = "button";

        entete.className = "entete-activite-notes";

        entete.style.background = activite.couleur;

        entete.setAttribute("aria-expanded", ouverte);


        entete.innerHTML = `

            ${iconeRoutine(activite.icone)}

            <span class="nom-activite-notes"></span>

            <span class="compteur-notes">0</span>

            ${iconeNote("chevron", 18, "chevron-notes")}

        `;


        entete.querySelector(

            ".nom-activite-notes"

        ).textContent = activite.nom;


        const contenu =
            document.createElement("div");

        contenu.className = "contenu-activite-notes";

        contenu.hidden = !ouverte;

        contenu.innerHTML = `

            <p class="notes-vides">

                Aucune note pour le moment.

            </p>

        `;


        entete.addEventListener("click", () => {

            const estOuverte =

                rubriquesNotesOuvertes.has(activite.nom);


            if (estOuverte) {

                rubriquesNotesOuvertes.delete(

                    activite.nom

                );

            } else {

                rubriquesNotesOuvertes.add(

                    activite.nom

                );

            }


            contenu.hidden = estOuverte;

            entete.setAttribute(

                "aria-expanded",

                !estOuverte

            );

        });


        rubrique.append(entete, contenu);

        listeNotes.appendChild(rubrique);

    }

}


afficherRubriquesNotes();


// FENETRE DE CREATION D'UNE NOTE

const fenetreNote = document.createElement("div");

fenetreNote.className = "fenetre-postit fenetre-note";

fenetreNote.hidden = true;


fenetreNote.innerHTML = `

    <form id="formulaire-note"
          class="formulaire-postit formulaire-note">

        <h2 id="titre-formulaire-note">

            Nouvelle note

        </h2>

        <label for="note-titre">Titre</label>

        <input type="text"
               id="note-titre"
               placeholder="Donner un titre à ma note…"
               required>

        <label for="note-activite">Activité</label>

        <select id="note-activite"></select>

        <label for="note-contenu">Contenu</label>

        <textarea id="note-contenu"
                  rows="6"
                  placeholder="Écrire ou dicter librement…">
        </textarea>

        <div class="aide-dictee-note">

            ${iconeNote("micro", 18)}

            <span>

                Tu peux utiliser la dictée vocale
                de ton appareil.

            </span>

        </div>

        <label for="note-semaine">

            Semaine envisagée (facultatif)

        </label>

        <input type="date"
               id="note-semaine">

        <p id="aide-semaine-note"
           class="aide-semaine-note">

            Choisis une date dans la semaine souhaitée
            ou laisse ce champ vide.

        </p>

        <p id="message-formulaire-note"
           class="message-notes"
           role="status">
        </p>

        <div class="actions-formulaire">

            <button type="button"
                    id="annuler-note"
                    class="annuler-postit">

                Annuler

            </button>

            <button type="submit"
                    id="enregistrer-note"
                    class="enregistrer-postit">

                Enregistrer

            </button>

        </div>

    </form>

`;


document.body.appendChild(fenetreNote);


const formulaireNote =
    document.getElementById("formulaire-note");

const activiteNote =
    document.getElementById("note-activite");

const semaineNote =
    document.getElementById("note-semaine");


// REMPLIR LES ACTIVITES

for (const activite of activitesRoutines) {

    const option = document.createElement("option");

    option.value = activite.nom;

    option.textContent = activite.nom;

    activiteNote.appendChild(option);

}


// COULEUR DU CHAMP ACTIVITE

function actualiserCouleurNote() {

    activiteNote.style.background =

        couleursActivites[activiteNote.value] ||

        "#FAF8F3";

}


activiteNote.addEventListener(

    "change",

    actualiserCouleurNote

);


// APERCU DE LA SEMAINE CHOISIE

function actualiserSemaineNote() {

    const aide =

        document.getElementById("aide-semaine-note");


    if (!semaineNote.value) {

        aide.textContent =

            "Choisis une date dans la semaine " +
            "souhaitée ou laisse ce champ vide.";

        return;

    }


    const lundi = debutSemaine(semaineNote.value);

    const dimanche = ajouterJoursPlanning(lundi, 6);


    aide.textContent =

        "Semaine du " +

        formaterDatePlanning(lundi) +

        " au " +

        formaterDatePlanning(dimanche);

}


semaineNote.addEventListener(

    "change",

    actualiserSemaineNote

);


// OUVERTURE ET FERMETURE

function ouvrirNote() {

    formulaireNote.reset();

    document.getElementById("note-contenu").value = "";

    document.getElementById(

        "titre-formulaire-note"

    ).textContent = "Nouvelle note";

    document.getElementById(

        "message-formulaire-note"

    ).textContent = "";


    actualiserCouleurNote();

    actualiserSemaineNote();

    fenetreNote.hidden = false;

}


function fermerNote() {

    fenetreNote.hidden = true;

}


document.getElementById("ajouter-note")

    .addEventListener("click", ouvrirNote);


document.getElementById("annuler-note")

    .addEventListener("click", fermerNote);


// ENREGISTREMENT PROVISOIRE
// Sera remplace lors de la prochaine etape.

formulaireNote.addEventListener("submit", event => {

    event.preventDefault();

    document.getElementById(

        "message-formulaire-note"

    ).textContent =

        "Le formulaire est prêt. " +
        "L'enregistrement sera activé à la prochaine étape.";

});


// FERMETURE A LA DECONNEXION

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        fermerNote();

        notesEnregistrees = [];

        rubriquesNotesOuvertes.clear();

        rechercheNotes.value = "";

        afficherRubriquesNotes();

    }

});
