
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

// ==================================================
// MON ESSENTIEL — MES NOTES
// ETAPE 2 : ENREGISTREMENT ET GESTION
// ==================================================

let noteEnModification = null;
let enregistrementNoteEnCours = false;
let suppressionNoteEnCours = false;
let numeroChargementNotes = 0;
let derniereSignatureNotes = null;

const messageNotes =
    document.getElementById("message-notes");

const messageFormulaireNote =
    document.getElementById("message-formulaire-note");

const boutonEnregistrerNote =
    document.getElementById("enregistrer-note");

const boutonAnnulerNote =
    document.getElementById("annuler-note");


// NORMALISER LA RECHERCHE
// Recherche insensible aux accents et majuscules

function normaliserRechercheNote(texte) {

    return String(texte || "")

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .toLowerCase()

        .trim();

}


// CREER UN BOUTON D'ACTION

function creerActionNote(icone, titre, action) {

    const bouton = document.createElement("button");

    bouton.type = "button";

    bouton.className = "action-note";

    bouton.title = titre;

    bouton.setAttribute("aria-label", titre);

    bouton.innerHTML = iconeNote(icone, 19);

    bouton.addEventListener("click", action);

    return bouton;

}


// CREER UNE CARTE DE NOTE

function creerCarteNote(note) {

    const carte = document.createElement("article");

    carte.className = "carte-note";

    carte.dataset.noteId = note.id;


    const titre = document.createElement("h4");

    titre.textContent = note.title;

    carte.appendChild(titre);


    if (note.content) {

        const contenu = document.createElement("div");

        contenu.className = "texte-carte-note";

        contenu.textContent = note.content;

        carte.appendChild(contenu);

    }


    if (note.target_week) {

        const semaine = document.createElement("div");

        semaine.className = "semaine-carte-note";

        semaine.textContent =

            "Semaine du " +

            formaterDatePlanning(note.target_week) +

            " au " +

            formaterDatePlanning(

                ajouterJoursPlanning(

                    note.target_week, 6

                )

            );

        carte.appendChild(semaine);

    }


    const actions = document.createElement("div");

    actions.className = "actions-carte-note";


    actions.append(

        creerActionNote(

            "modifier",

            "Modifier cette note",

            () => modifierNote(note)

        ),

        creerActionNote(

            "supprimer",

            "Supprimer cette note",

            () => supprimerNote(note)

        )

    );


    carte.appendChild(actions);

    return carte;

}


// AFFICHER LES NOTES DANS LES RUBRIQUES

function afficherNotesEnregistrees() {

    const recherche =

        normaliserRechercheNote(rechercheNotes.value);


    const notesFiltrees = notesEnregistrees.filter(

        note => normaliserRechercheNote(

            note.title + " " + (note.content || "")

        ).includes(recherche)

    );


    afficherRubriquesNotes();


    for (const rubrique of listeNotes.querySelectorAll(

        ".rubrique-notes"

    )) {

        const activite = rubrique.dataset.activite;


        const notesActivite = notesFiltrees.filter(

            note => note.category === activite

        );


        const compteur = rubrique.querySelector(

            ".compteur-notes"

        );

        compteur.textContent = notesActivite.length;


        const contenu = rubrique.querySelector(

            ".contenu-activite-notes"

        );

        const entete = rubrique.querySelector(

            ".entete-activite-notes"

        );


        contenu.replaceChildren();


        // Pendant une recherche, ouvrir les rubriques
        // contenant des resultats.

        if (recherche) {

            rubrique.hidden = notesActivite.length === 0;

            contenu.hidden = notesActivite.length === 0;

            entete.setAttribute(

                "aria-expanded",

                notesActivite.length > 0

            );

        }


        if (notesActivite.length === 0) {

            const vide = document.createElement("p");

            vide.className = "notes-vides";

            vide.textContent =

                "Aucune note pour le moment.";

            contenu.appendChild(vide);

            continue;

        }


        const grille = document.createElement("div");

        grille.className = "grille-notes";


        for (const note of notesActivite) {

            grille.appendChild(creerCarteNote(note));

        }


        contenu.appendChild(grille);

    }


    if (recherche && notesFiltrees.length === 0) {

        const vide = document.createElement("p");

        vide.className = "notes-vides";

        vide.textContent =

            "Aucune note ne correspond à ta recherche.";

        listeNotes.appendChild(vide);

    }

}


// CHARGER LES NOTES DEPUIS SUPABASE

async function chargerNotes() {

    if (

        enregistrementNoteEnCours ||

        suppressionNoteEnCours ||

        !fenetreNote.hidden

    ) return;


    const numero = ++numeroChargementNotes;


    try {

        const session = await sessionActive();

        if (!session) return;


        const { data, error } = await db

            .from("ideas")

            .select("*")

            .eq("user_id", session.user.id)

            .order("updated_at", {

                ascending: false

            })

            .order("id", {

                ascending: true

            });


        if (error) throw error;


        if (

            numero !== numeroChargementNotes ||

            document.getElementById(

                "espace-application"

            ).hidden ||

            !fenetreNote.hidden ||

            enregistrementNoteEnCours ||

            suppressionNoteEnCours

        ) return;


        const nouvellesNotes = data || [];

        const signature = JSON.stringify(nouvellesNotes);


        messageNotes.hidden = true;


        // Ne pas reconstruire l'affichage inutilement.

        if (signature === derniereSignatureNotes) return;


        derniereSignatureNotes = signature;

        notesEnregistrees = nouvellesNotes;

        afficherNotesEnregistrees();


    } catch (error) {

        if (numero !== numeroChargementNotes) return;

        console.error("Chargement des notes :", error);

        messageNotes.textContent =

            "Impossible de charger tes notes. " +
            "Vérifie ta connexion.";

        messageNotes.hidden = false;

    }

}


// ACTIVER LA RECHERCHE

rechercheNotes.addEventListener(

    "input",

    afficherNotesEnregistrees

);


// OUVRIR UNE NOUVELLE NOTE

const ouvrirNoteAvantEnregistrement = ouvrirNote;


ouvrirNote = function() {

    if (enregistrementNoteEnCours) return;

    noteEnModification = null;

    ouvrirNoteAvantEnregistrement();

    boutonEnregistrerNote.textContent = "Enregistrer";

};


// FERMER LE FORMULAIRE

const fermerNoteAvantEnregistrement = fermerNote;


fermerNote = function() {

    fermerNoteAvantEnregistrement();

    noteEnModification = null;

};


// Remplacer les anciens boutons par des boutons
// utilisant les nouvelles fonctions.

document.getElementById("ajouter-note")

    .removeEventListener(

        "click",

        ouvrirNoteAvantEnregistrement

    );


document.getElementById("ajouter-note")

    .addEventListener("click", () => ouvrirNote());


boutonAnnulerNote.removeEventListener(

    "click",

    fermerNoteAvantEnregistrement

);


boutonAnnulerNote.addEventListener("click", () => {

    if (!enregistrementNoteEnCours) {

        fermerNote();

    }

});


// MODIFIER UNE NOTE EXISTANTE

function modifierNote(note) {

    if (

        enregistrementNoteEnCours ||

        suppressionNoteEnCours

    ) return;


    ouvrirNote();

    noteEnModification = { ...note };


    document.getElementById(

        "titre-formulaire-note"

    ).textContent = "Modifier ma note";


    document.getElementById(

        "note-titre"

    ).value = note.title;


    activiteNote.value = note.category;


    document.getElementById(

        "note-contenu"

    ).value = note.content || "";


    semaineNote.value = note.target_week || "";


    actualiserCouleurNote();

    actualiserSemaineNote();

}


// ENREGISTRER UNE NOUVELLE NOTE
// OU MODIFIER UNE NOTE EXISTANTE

formulaireNote.addEventListener(

    "submit",

    async event => {

        event.preventDefault();

        event.stopImmediatePropagation();


        if (enregistrementNoteEnCours) return;


        const titre = document.getElementById(

            "note-titre"

        ).value.trim();


        const activite = activiteNote.value;


        const contenu = document.getElementById(

            "note-contenu"

        ).value.trim();


        const semaine = semaineNote.value

            ? debutSemaine(semaineNote.value)

            : null;


        if (!titre || !activite) {

            messageFormulaireNote.textContent =

                "Indique un titre et une activité.";

            return;

        }


        const ancienneNote = noteEnModification;


        enregistrementNoteEnCours = true;

        boutonEnregistrerNote.disabled = true;

        boutonAnnulerNote.disabled = true;

        boutonEnregistrerNote.textContent =

            "Enregistrement…";

        messageFormulaireNote.textContent = "";


        try {

            const session = await sessionActive();

            if (!session) {

                throw new Error("Session indisponible");

            }


            const valeurs = {

                title: titre,

                category: activite,

                content: contenu,

                target_week: semaine,

                note_type: "note",

                updated_at: new Date().toISOString()

            };


            let resultat;


            if (ancienneNote) {

                resultat = await db

                    .from("ideas")

                    .update(valeurs)

                    .eq("id", ancienneNote.id)

                    .eq("user_id", session.user.id)

                    .eq(

                        "updated_at",

                        ancienneNote.updated_at

                    )

                    .select("id")

                    .single();

            } else {

                resultat = await db

                    .from("ideas")

                    .insert({

                        ...valeurs,

                        user_id: session.user.id

                    })

                    .select("id")

                    .single();

            }


            if (resultat.error) throw resultat.error;


            rubriquesNotesOuvertes.add(activite);

            rechercheNotes.value = "";

            derniereSignatureNotes = null;

            fermerNote();


        } catch (error) {

            console.error(

                "Enregistrement de la note :", error

            );


            messageFormulaireNote.textContent =

                "Impossible d'enregistrer cette note. " +
                "Vérifie ta connexion. Elle a peut-être " +
                "été modifiée sur un autre appareil.";


        } finally {

            enregistrementNoteEnCours = false;

            boutonEnregistrerNote.disabled = false;

            boutonAnnulerNote.disabled = false;

            boutonEnregistrerNote.textContent =

                "Enregistrer";

        }


        if (fenetreNote.hidden) {

            await chargerNotes();

        }

    },

    true

);


// SUPPRIMER UNE NOTE

async function supprimerNote(note) {

    if (

        suppressionNoteEnCours ||

        enregistrementNoteEnCours

    ) return;


    const confirmation = window.confirm(

        "Supprimer définitivement la note « " +

        note.title +

        " » ?"

    );


    if (!confirmation) return;


    suppressionNoteEnCours = true;


    try {

        const session = await sessionActive();

        if (!session) {

            throw new Error("Session indisponible");

        }


        const { error } = await db

            .from("ideas")

            .delete()

            .eq("id", note.id)

            .eq("user_id", session.user.id)

            .eq("updated_at", note.updated_at)

            .select("id")

            .single();


        if (error) throw error;


        derniereSignatureNotes = null;


    } catch (error) {

        console.error("Suppression de la note :", error);

        window.alert(

            "Impossible de supprimer cette note. " +
            "Actualise l'application et réessaie."

        );


    } finally {

        suppressionNoteEnCours = false;

    }


    await chargerNotes();

}


// SYNCHRONISATION ENTRE LES APPAREILS

function actualiserNotesVisibles() {

    if (

        document.hidden ||

        document.getElementById(

            "espace-application"

        ).hidden ||

        !pageNotes.classList.contains("active") ||

        !fenetreNote.hidden ||

        enregistrementNoteEnCours ||

        suppressionNoteEnCours

    ) return;


    chargerNotes();

}


document.querySelector('[data-page="notes"]')

    .addEventListener("click", () => {

        chargerNotes();

    });


window.addEventListener(

    "focus",

    actualiserNotesVisibles

);


document.addEventListener(

    "visibilitychange",

    actualiserNotesVisibles

);


setInterval(actualiserNotesVisibles, 15000);


// GESTION DE LA CONNEXION

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        numeroChargementNotes++;

        derniereSignatureNotes = null;

        notesEnregistrees = [];

        noteEnModification = null;

        rubriquesNotesOuvertes.clear();

        rechercheNotes.value = "";

        fermerNote();

        afficherRubriquesNotes();

        messageNotes.hidden = true;

    } else {

        setTimeout(actualiserNotesVisibles, 0);

    }

});


actualiserNotesVisibles();

// ==================================================
// MON ESSENTIEL — MES NOTES
// ETAPE 3 : LIAISON AVEC L'AGENDA
// ==================================================

const styleNotesAgenda = document.createElement("style");

styleNotesAgenda.textContent = `

    .panneau-notes-agenda {

        margin-top: 18px;
        padding: 18px;
        background: white;
        border: 1px solid #E8DED0;
        border-radius: 12px;
    }

    .entete-notes-agenda {

        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
        color: #65564A;
    }

    .entete-notes-agenda h3 {

        flex: 1;
        font-size: 16px;
        font-weight: 500;
        margin: 0;
    }

    .compteur-notes-agenda {

        font-size: 13px;
        color: #89796B;
    }

    .periode-notes-agenda {

        font-size: 12px;
        color: #89796B;
        margin: -5px 0 15px;
    }

    .carte-note-agenda {

        padding: 13px;
        margin-bottom: 10px;
        border-radius: 9px;
        color: #65564A;
        overflow-wrap: anywhere;
    }

    .carte-note-agenda:last-child {

        margin-bottom: 0;
    }

    .activite-note-agenda {

        font-size: 12px;
        opacity: 0.8;
        margin-bottom: 6px;
    }

    .titre-note-agenda {

        font-size: 15px;
        font-weight: 500;
        margin-bottom: 6px;
    }

    .contenu-note-agenda {

        font-size: 13px;
        line-height: 1.6;
        white-space: pre-wrap;
    }

    .actions-note-agenda {

        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 8px;
    }

    .actions-note-agenda .action-note {

        color: #65564A;
    }

    .actions-note-agenda .action-note:hover {

        background: rgba(255,255,255,0.5);
    }

`;

document.head.appendChild(styleNotesAgenda);


// CREER LE PANNEAU SOUS LE TYPE DE SEMAINE

const panneauNotesAgenda = document.createElement("section");

panneauNotesAgenda.className = "panneau-notes-agenda";

panneauNotesAgenda.hidden = true;

panneauNotesAgenda.innerHTML = `

    <div class="entete-notes-agenda">

        <svg width="22"
             height="22"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <rect x="5" y="3" width="15"
                  height="18" rx="2"/>

            <path d="M3 7H7M3 12H7M3 17H7
                     M10 8H16M10 12H16M10 16H14"/>

        </svg>

        <h3>Mes notes pour cette semaine</h3>

        <span id="compteur-notes-agenda"
              class="compteur-notes-agenda">
        </span>

    </div>

    <p id="periode-notes-agenda"
       class="periode-notes-agenda">
    </p>

    <div id="liste-notes-agenda"></div>

`;

nouveauBandeauAgenda.after(panneauNotesAgenda);


const listeNotesAgenda =
    document.getElementById("liste-notes-agenda");

const compteurNotesAgenda =
    document.getElementById("compteur-notes-agenda");

const periodeNotesAgenda =
    document.getElementById("periode-notes-agenda");


let numeroChargementNotesAgenda = 0;

let derniereSignatureNotesAgenda = null;

let semaineNotesAgendaAffichee = null;


// CREER UNE CARTE DE NOTE DANS L'AGENDA

function creerCarteNoteAgenda(note) {

    const carte = document.createElement("article");

    carte.className = "carte-note-agenda";

    carte.dataset.noteId = note.id;

    carte.style.background =

        couleursActivites[note.category] ||

        "#E8DED0";


    const activite = document.createElement("div");

    activite.className = "activite-note-agenda";

    activite.textContent = note.category;


    const titre = document.createElement("div");

    titre.className = "titre-note-agenda";

    titre.textContent = note.title;


    carte.append(activite, titre);


    if (note.content) {

        const contenu = document.createElement("div");

        contenu.className = "contenu-note-agenda";

        contenu.textContent = note.content;

        carte.appendChild(contenu);

    }


    const actions = document.createElement("div");

    actions.className = "actions-note-agenda";


    actions.appendChild(

        creerActionNote(

            "modifier",

            "Modifier cette note",

            () => modifierNote(note)

        )

    );


    carte.appendChild(actions);

    return carte;

}


// AFFICHER LES NOTES DE LA SEMAINE

function afficherNotesAgenda(notes, lundi) {

    listeNotesAgenda.replaceChildren();


    compteurNotesAgenda.textContent =

        notes.length;


    periodeNotesAgenda.textContent =

        "Du " +

        formaterDatePlanning(lundi) +

        " au " +

        formaterDatePlanning(

            ajouterJoursPlanning(lundi, 6)

        );


    // Ne pas encombrer l'agenda si aucune note
    // n'est associee a la semaine.

    panneauNotesAgenda.hidden = notes.length === 0;


    for (const note of notes) {

        listeNotesAgenda.appendChild(

            creerCarteNoteAgenda(note)

        );

    }

}


// CHARGER LES NOTES DEPUIS SUPABASE

async function chargerNotesAgenda() {

    if (

        document.hidden ||

        document.getElementById(

            "espace-application"

        ).hidden ||

        !pageAgenda.classList.contains("active") ||

        !fenetreNote.hidden ||

        enregistrementNoteEnCours ||

        suppressionNoteEnCours

    ) return;


    const numero = ++numeroChargementNotesAgenda;


    const lundi = debutSemaine(

        jourSelectionneAgenda

    );


    if (semaineNotesAgendaAffichee !== lundi) {

        panneauNotesAgenda.hidden = true;

        listeNotesAgenda.replaceChildren();

        derniereSignatureNotesAgenda = null;

        semaineNotesAgendaAffichee = lundi;

    }


    try {

        const session = await sessionActive();

        if (!session) return;


        const { data, error } = await db

            .from("ideas")

            .select("*")

            .eq("user_id", session.user.id)

            .eq("target_week", lundi)

            .order("updated_at", {

                ascending: false

            })

            .order("id", {

                ascending: true

            });


        if (error) throw error;


        if (

            numero !== numeroChargementNotesAgenda ||

            lundi !== debutSemaine(jourSelectionneAgenda) ||

            document.getElementById(

                "espace-application"

            ).hidden ||

            !pageAgenda.classList.contains("active") ||

            !fenetreNote.hidden ||

            enregistrementNoteEnCours ||

            suppressionNoteEnCours

        ) return;


        const notes = data || [];


        const signature = JSON.stringify({

            lundi,

            notes

        });


        if (

            signature === derniereSignatureNotesAgenda

        ) return;


        afficherNotesAgenda(notes, lundi);

        derniereSignatureNotesAgenda = signature;


    } catch (error) {

        if (numero !== numeroChargementNotesAgenda) return;


        console.error(

            "Chargement des notes dans l'agenda :", error

        );


        derniereSignatureNotesAgenda = null;

        panneauNotesAgenda.hidden = false;

        compteurNotesAgenda.textContent = "";

        periodeNotesAgenda.textContent = "";

        listeNotesAgenda.replaceChildren();


        const message = document.createElement("p");

        message.className = "message-notes";

        message.textContent =

            "Impossible de charger les notes de cette semaine. " +
            "Une nouvelle tentative sera effectuée.";


        listeNotesAgenda.appendChild(message);

    }

}


// LIAISON AVEC L'AFFICHAGE DE L'AGENDA

const afficherDetailAgendaAvantNotes =

    afficherDetailAgenda;


afficherDetailAgenda = function() {

    afficherDetailAgendaAvantNotes();

    chargerNotesAgenda();

};


// ACTUALISER APRES UNE MODIFICATION DE NOTE

const chargerNotesAvantLiaisonAgenda = chargerNotes;


chargerNotes = async function() {

    await chargerNotesAvantLiaisonAgenda();

    await chargerNotesAgenda();

};


// ACTUALISER A L'OUVERTURE DE L'AGENDA

document.querySelector('[data-page="agenda"]')

    .addEventListener("click", () => {

        setTimeout(chargerNotesAgenda, 0);

    });


// SYNCHRONISATION ENTRE LES APPAREILS

window.addEventListener(

    "focus",

    chargerNotesAgenda

);


document.addEventListener(

    "visibilitychange",

    chargerNotesAgenda

);


setInterval(chargerNotesAgenda, 15000);


// EFFACER LES DONNEES A LA DECONNEXION

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        numeroChargementNotesAgenda++;

        derniereSignatureNotesAgenda = null;

        semaineNotesAgendaAffichee = null;

        listeNotesAgenda.replaceChildren();

        compteurNotesAgenda.textContent = "";

        periodeNotesAgenda.textContent = "";

        panneauNotesAgenda.hidden = true;

    } else {

        setTimeout(chargerNotesAgenda, 0);

    }

});


chargerNotesAgenda();

// ==================================================
// MON ESSENTIEL — MES NOTES
// ETAPE 4 : CREER UN POST-IT DEPUIS UNE NOTE
// ==================================================

let contextePostitDepuisNote = null;
let creationPostitDepuisNoteEnCours = false;


// PRESENTATION

const stylePostitDepuisNote =
    document.createElement("style");

stylePostitDepuisNote.textContent = `

    .origine-postit-note {

        background: #E8DED0;
        color: #65564A;
        border-radius: 9px;
        padding: 12px;
        margin-bottom: 18px;
        font-size: 13px;
        line-height: 1.5;
    }

    .destination-postit-note {

        margin-bottom: 18px;
        color: #65564A;
    }

    .destination-postit-note label {

        display: flex;
        align-items: center;
        gap: 9px;
        font-size: 14px;
        margin-bottom: 12px;
        cursor: pointer;
    }

    .destination-postit-note input[type="radio"] {

        width: 18px;
        height: 18px;
        margin: 0;
        accent-color: #65564A;
        flex-shrink: 0;
    }

    .precision-postit-note {

        font-size: 12px;
        line-height: 1.5;
        color: #89796B;
        margin: -10px 0 18px;
    }

    .confirmation-postit-note {

        position: fixed;
        bottom: 25px;
        left: 50%;
        transform: translateX(-50%);
        background: #65564A;
        color: white;
        border-radius: 10px;
        padding: 14px 20px;
        font-size: 14px;
        text-align: center;
        width: max-content;
        max-width: 85%;
        box-sizing: border-box;
        z-index: 2000;
        box-shadow: 0 4px 15px #00000020;
    }

`;

document.head.appendChild(stylePostitDepuisNote);


// ELEMENTS DU FORMULAIRE EXISTANT

const titrePostitNote =
    document.getElementById("postit-titre");

const activitePostitNote =
    document.getElementById("postit-activite");

const datePostitNote =
    document.getElementById("postit-date");

const heurePostitNote =
    document.getElementById("postit-time");

const contenuPostitNote =
    document.getElementById("postit-notes");

const enregistrerPostitNote =
    document.getElementById("enregistrer-postit");

const annulerPostitNote =
    document.getElementById("annuler-postit");

const messagePostitNote =
    document.getElementById("message-formulaire-postit");

const labelDatePostitNote =
    formulairePostit.querySelector(
        'label[for="postit-date"]'
    );

const labelHeurePostitNote =
    formulairePostit.querySelector(
        'label[for="postit-time"]'
    );

const texteInitialLabelDatePostitNote =
    labelDatePostitNote.textContent;


// RAPPEL DE LA CONSERVATION DE LA NOTE

const originePostitNote =
    document.createElement("div");

originePostitNote.className = "origine-postit-note";

originePostitNote.hidden = true;

originePostitNote.textContent =
    "Ta note originale sera conservée.";

document.getElementById(
    "titre-formulaire-postit"
).after(originePostitNote);


// CHOIX DE LA DESTINATION

const destinationPostitNote =
    document.createElement("div");

destinationPostitNote.className =
    "destination-postit-note";

destinationPostitNote.hidden = true;

destinationPostitNote.innerHTML = `

    <p>Destination</p>

    <label>

        <input type="radio"
               name="destination-note-postit"
               value="jour"
               checked>

        Un jour précis

    </label>

    <label>

        <input type="radio"
               name="destination-note-postit"
               value="reserve">

        La réserve d'une semaine

    </label>

`;

labelDatePostitNote.before(destinationPostitNote);


const precisionPostitNote =
    document.createElement("p");

precisionPostitNote.className =
    "precision-postit-note";

precisionPostitNote.hidden = true;

datePostitNote.after(precisionPostitNote);


// MESSAGE DE CONFIRMATION

const confirmationPostitNote =
    document.createElement("div");

confirmationPostitNote.className =
    "confirmation-postit-note";

confirmationPostitNote.setAttribute(
    "role", "status"
);

confirmationPostitNote.hidden = true;

document.body.appendChild(confirmationPostitNote);

let minuterieConfirmationPostitNote = null;


function confirmerCreationPostitNote(texte) {

    clearTimeout(minuterieConfirmationPostitNote);

    confirmationPostitNote.textContent = texte;

    confirmationPostitNote.hidden = false;

    minuterieConfirmationPostitNote = setTimeout(

        () => {

            confirmationPostitNote.hidden = true;

        },

        4500

    );

}


// RECUPERER LA DESTINATION CHOISIE

function destinationChoisiePostitNote() {

    return destinationPostitNote.querySelector(

        'input[name="destination-note-postit"]:checked'

    )?.value || "jour";

}


// ACTUALISER LES CHAMPS SELON LA DESTINATION

function actualiserDestinationPostitNote() {

    if (!contextePostitDepuisNote) return;

    const reserve =
        destinationChoisiePostitNote() === "reserve";

    labelDatePostitNote.textContent = reserve

        ? "Semaine souhaitée"

        : "Jour";

    labelHeurePostitNote.hidden = reserve;

    heurePostitNote.hidden = reserve;

    precisionPostitNote.hidden = !reserve;


    if (reserve && datePostitNote.value) {

        const lundi =
            debutSemaine(datePostitNote.value);

        precisionPostitNote.textContent =

            "Réserve du " +

            formaterDatePlanning(lundi) +

            " au " +

            formaterDatePlanning(

                ajouterJoursPlanning(lundi, 6)

            );

    } else {

        precisionPostitNote.textContent =

            "Choisis une date dans la semaine souhaitée.";

    }

}


destinationPostitNote.addEventListener(

    "change",

    actualiserDestinationPostitNote

);

datePostitNote.addEventListener(

    "change",

    actualiserDestinationPostitNote

);


// RESTAURER LE FORMULAIRE HABITUEL

function restaurerFormulairePostitNote() {

    contextePostitDepuisNote = null;

    originePostitNote.hidden = true;

    destinationPostitNote.hidden = true;

    precisionPostitNote.hidden = true;

    labelDatePostitNote.textContent =
        texteInitialLabelDatePostitNote;

    labelHeurePostitNote.hidden = false;

    heurePostitNote.hidden = false;

    enregistrerPostitNote.textContent =
        "Enregistrer";

}


const ouvrirPostitAvantNotes = ouvrirPostit;

ouvrirPostit = function(tache = null) {

    restaurerFormulairePostitNote();

    ouvrirPostitAvantNotes(tache);

};


const fermerPostitAvantNotes = fermerPostit;

fermerPostit = function() {

    restaurerFormulairePostitNote();

    fermerPostitAvantNotes();

};


// OUVRIR UN POST-IT DEPUIS UNE NOTE

function creerPostitDepuisNote(note) {

    if (

        creationPostitDepuisNoteEnCours ||

        enregistrementNoteEnCours ||

        suppressionNoteEnCours ||

        enregistrementReserveEnCours ||

        !fenetrePostit.hidden ||

        !fenetreNote.hidden

    ) return;


    ouvrirPostit();


    contextePostitDepuisNote = {

        noteId: note.id

    };


    document.getElementById(

        "titre-formulaire-postit"

    ).textContent = "Créer un Post-it";


    titrePostitNote.value = note.title;

    activitePostitNote.value = note.category;

    contenuPostitNote.value = note.content || "";

    heurePostitNote.value = "";

    datePostitNote.value =

        note.target_week || dateLocale();


    destinationPostitNote.querySelector(

        note.target_week

            ? 'input[value="reserve"]'

            : 'input[value="jour"]'

    ).checked = true;


    originePostitNote.hidden = false;

    destinationPostitNote.hidden = false;

    enregistrerPostitNote.textContent =
        "Créer le Post-it";


    actualiserDestinationPostitNote();

}


// AJOUTER LE BOUTON DANS L'ONGLET NOTES

const creerCarteNoteAvantPostit = creerCarteNote;

creerCarteNote = function(note) {

    const carte =
        creerCarteNoteAvantPostit(note);

    carte.querySelector(

        ".actions-carte-note"

    ).prepend(

        creerActionNote(

            "postit",

            "Créer un Post-it",

            () => creerPostitDepuisNote(note)

        )

    );

    return carte;

};


// AJOUTER LE BOUTON DANS L'AGENDA

const creerCarteNoteAgendaAvantPostit =
    creerCarteNoteAgenda;

creerCarteNoteAgenda = function(note) {

    const carte =
        creerCarteNoteAgendaAvantPostit(note);

    carte.querySelector(

        ".actions-note-agenda"

    ).prepend(

        creerActionNote(

            "postit",

            "Créer un Post-it",

            () => creerPostitDepuisNote(note)

        )

    );

    return carte;

};


// ANNULER LA CREATION DEPUIS UNE NOTE

annulerPostitNote.addEventListener(

    "click",

    event => {

        if (!contextePostitDepuisNote) return;

        event.preventDefault();

        event.stopImmediatePropagation();

        if (!creationPostitDepuisNoteEnCours) {

            fermerPostit();

        }

    },

    true

);


// ENREGISTRER LE POST-IT
// Intercepter uniquement les creations depuis une note.

document.addEventListener(

    "submit",

    async event => {

        if (

            event.target !== formulairePostit ||

            !contextePostitDepuisNote

        ) return;


        event.preventDefault();

        event.stopImmediatePropagation();


        if (creationPostitDepuisNoteEnCours) return;


        const titre = titrePostitNote.value.trim();

        const activite = activitePostitNote.value;

        const date = datePostitNote.value;

        const contenu = contenuPostitNote.value;

        const reserve =

            destinationChoisiePostitNote() === "reserve";


        if (!titre || !activite || !date) {

            messagePostitNote.textContent =

                "Indique un titre, une activité et une date.";

            return;

        }


        if (titre.length > 200) {

            messagePostitNote.textContent =

                "Le titre doit contenir 200 caractères maximum.";

            return;

        }


        const lundi = debutSemaine(date);


        const valeurs = {

            title: titre,

            category: activite,

            task_date: reserve ? null : date,

            week_start: lundi,

            task_time: reserve

                ? null

                : heurePostitNote.value || null,

            notes: contenu,

            updated_at: new Date().toISOString()

        };


        creationPostitDepuisNoteEnCours = true;

        enregistrerPostitNote.disabled = true;

        annulerPostitNote.disabled = true;

        enregistrerPostitNote.textContent =
            "Création…";

        messagePostitNote.textContent = "";


        let creationReussie = false;


        try {

            const session = await sessionActive();

            if (!session) {

                throw new Error("Session indisponible");

            }


            // Placer le nouveau Post-it en derniere position.

            let requetePosition = db

                .from("tasks")

                .select("position")

                .eq("user_id", session.user.id);


            if (reserve) {

                requetePosition = requetePosition

                    .eq("week_start", lundi)

                    .is("task_date", null);

            } else {

                requetePosition = requetePosition

                    .eq("task_date", date);

            }


            const resultatPosition = await requetePosition

                .order("position", {

                    ascending: false,

                    nullsFirst: false

                })

                .limit(1)

                .maybeSingle();


            if (resultatPosition.error) {

                throw resultatPosition.error;

            }


            valeurs.position =

                resultatPosition.data

                    ? (

                        Number(

                            resultatPosition.data.position

                        ) || 0

                    ) + 1

                    : 0;


            valeurs.user_id = session.user.id;


            const { error } = await db

                .from("tasks")

                .insert(valeurs)

                .select("id")

                .single();


            if (error) throw error;


            creationReussie = true;

            fermerPostit();


        } catch (error) {

            console.error(

                "Création du Post-it depuis une note :",

                error

            );


            messagePostitNote.textContent =

                "Impossible de créer le Post-it. " +

                "Vérifie ta connexion et réessaie.";


        } finally {

            creationPostitDepuisNoteEnCours = false;

            enregistrerPostitNote.disabled = false;

            annulerPostitNote.disabled = false;

            enregistrerPostitNote.textContent =

                contextePostitDepuisNote

                    ? "Créer le Post-it"

                    : "Enregistrer";

        }


        if (creationReussie) {

            confirmerCreationPostitNote(

                reserve

                    ? "Post-it créé dans la réserve du " +

                      formaterDatePlanning(lundi)

                    : "Post-it créé pour le " +

                      formaterDatePlanning(date)

            );


            await chargerAccueil();


            if (pagePlanning.classList.contains("active")) {

                await chargerPlanning();

            }

        }

    },

    true

);


// RESTAURER LE FORMULAIRE A LA DECONNEXION

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        if (contextePostitDepuisNote) {

            fermerPostit();

        }

        clearTimeout(minuterieConfirmationPostitNote);

        confirmationPostitNote.hidden = true;

    }

});


// ACTUALISER LES CARTES AVEC LE NOUVEAU BOUTON

derniereSignatureNotes = null;

derniereSignatureNotesAgenda = null;

afficherNotesEnregistrees();

actualiserNotesVisibles();

chargerNotesAgenda();
