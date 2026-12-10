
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

// ==================================================
// ENREGISTREMENT ET GESTION DES POST-IT DE LA RESERVE
// ==================================================


let numeroChargementReserve = 0;

let derniereSignatureReserve = null;

let semaineReserveAffichee = null;

let contexteFormulaireReserve = null;

let enregistrementReserveEnCours = false;

let actionReserveEnCours = false;


// Présentation complémentaire

const styleGestionReserve =
    document.createElement("style");

styleGestionReserve.textContent = `

    .destination-formulaire-reserve {

        background: #E8DED0;
        color: #65564A;
        border-radius: 9px;
        padding: 12px;
        margin-bottom: 18px;
        font-size: 14px;
        line-height: 1.6;
    }

    .destination-formulaire-reserve strong {

        display: block;
        font-weight: 500;
    }

    .precision-formulaire-reserve {

        font-size: 12px;
        color: #89796B;
    }

    .titre-postit-reserve {

        font-weight: 500;
        line-height: 1.4;
    }

    .actions-postit-reserve .bouton-reserve {

        width: 28px;
        height: 28px;
        padding: 4px;
    }

    .actions-postit-reserve svg {

        width: 17px;
        height: 17px;
    }

`;

document.head.appendChild(
    styleGestionReserve
);


// Adapter le formulaire de Post-it existant

const champDatePourReserve =
    document.getElementById("postit-date");

const champHeurePourReserve =
    document.getElementById("postit-time");


const labelDatePourReserve =

    formulairePostit.querySelector(
        'label[for="postit-date"]'
    ) ||

    (
        champDatePourReserve
            .previousElementSibling
            ?.tagName === "LABEL"

        ? champDatePourReserve
            .previousElementSibling

        : null
    );


const labelHeurePourReserve =

    formulairePostit.querySelector(
        'label[for="postit-time"]'
    ) ||

    (
        champHeurePourReserve
            .previousElementSibling
            ?.tagName === "LABEL"

        ? champHeurePourReserve
            .previousElementSibling

        : null
    );


const dateReserveEtaitObligatoire =
    champDatePourReserve.required;


const destinationFormulaireReserve =
    document.createElement("div");

destinationFormulaireReserve.className =
    "destination-formulaire-reserve";

destinationFormulaireReserve.hidden = true;


destinationFormulaireReserve.innerHTML = `

    <strong>Ma réserve</strong>

    <span class="precision-formulaire-reserve">
    </span>

`;


const emplacementDestinationReserve =

    labelDatePourReserve
        ?.contains(champDatePourReserve)

    ? labelDatePourReserve

    : labelDatePourReserve ||
        champDatePourReserve;


emplacementDestinationReserve.before(
    destinationFormulaireReserve
);


// Afficher ou masquer les champs date et heure

function adapterFormulairePourReserve(actif) {

    champDatePourReserve.hidden = actif;

    champHeurePourReserve.hidden = actif;


    champDatePourReserve.required = actif

        ? false

        : dateReserveEtaitObligatoire;


    if (labelDatePourReserve) {

        labelDatePourReserve.hidden = actif;
    }


    if (labelHeurePourReserve) {

        labelHeurePourReserve.hidden = actif;
    }


    destinationFormulaireReserve.hidden =
        !actif;
}


// Restaurer le formulaire normal

const ouvrirPostitAvantReserve =
    ouvrirPostit;

ouvrirPostit = function(tache = null) {

    contexteFormulaireReserve = null;

    adapterFormulairePourReserve(false);

    ouvrirPostitAvantReserve(tache);
};


const fermerPostitAvantReserve =
    fermerPostit;

fermerPostit = function() {

    contexteFormulaireReserve = null;

    adapterFormulairePourReserve(false);

    fermerPostitAvantReserve();
};


// Ouvrir un Post-it de la réserve

function ouvrirPostitReserve(tache = null) {

    if (
        enregistrementReserveEnCours ||
        actionReserveEnCours
    ) return;


    const semaine = lundiPlanning;


    ouvrirPostit(tache);


    contexteFormulaireReserve = {

        semaine: semaine,

        tache: tache
    };


    adapterFormulairePourReserve(true);


    const dimanche =
        ajouterJoursPlanning(semaine, 6);


    destinationFormulaireReserve.querySelector(

        ".precision-formulaire-reserve"

    ).textContent =

        "Semaine du " +

        formaterDatePlanning(semaine) +

        " au " +

        formaterDatePlanning(dimanche);


    document.getElementById(

        "titre-formulaire-postit"

    ).textContent = tache

        ? "Modifier mon Post-it"

        : "Nouveau Post-it";


    champDatePourReserve.value = "";

    champHeurePourReserve.value = "";


    document.getElementById(

        "message-formulaire-postit"

    ).textContent = "";
}


// Activer le bouton d'ajout

boutonAjouterReserve.disabled = false;


boutonAjouterReserve.addEventListener(

    "click",

    () => {

        reserveOuverte = true;

        afficherEtatReserve();

        ouvrirPostitReserve();
    }

);


// Créer les boutons des Post-it

function creerBoutonPostitReserve(
    icone,
    titre,
    action
) {

    const bouton =
        document.createElement("button");

    bouton.type = "button";

    bouton.className = "bouton-reserve";

    bouton.title = titre;

    bouton.setAttribute(
        "aria-label",
        titre
    );

    bouton.innerHTML =
        iconeReserve(icone);


    bouton.addEventListener(

        "click",

        () => action(bouton)

    );


    return bouton;
}


// Créer un Post-it de la réserve

function creerPostitReserve(tache) {

    const carte =
        document.createElement("div");

    carte.className = "postit-reserve";

    carte.dataset.taskId = tache.id;


    carte.style.backgroundColor =

        couleursActivites[tache.category] ||

        "#E8DED0";


    const titre =
        document.createElement("div");

    titre.className =
        "titre-postit-reserve";

    titre.textContent = tache.title;


    const actions =
        document.createElement("div");

    actions.className =
        "actions-postit-reserve";


    const modifier =
        creerBoutonPostitReserve(

            "modifier",

            "Modifier le Post-it",

            () => ouvrirPostitReserve(tache)
        );


    const terminer =
        creerBoutonPostitReserve(

            "terminer",

            "Terminer le Post-it",

            bouton =>
                terminerPostitReserve(
                    tache,
                    bouton
                )
        );


    actions.append(
        modifier,
        terminer
    );


    carte.append(
        titre,
        actions
    );


    return carte;
}


// Afficher les Post-it de la réserve

function afficherTachesReserve() {

    const positionVerticale =
        window.scrollY;


    compteurReserve.textContent =

        tachesReserve.length + " Post-it";


    listeReserve.replaceChildren();


    if (tachesReserve.length === 0) {

        const texte =
            document.createElement("p");

        texte.className = "reserve-vide";

        texte.textContent =
            "Les Post-it sans jour défini apparaîtront ici.";


        listeReserve.appendChild(texte);

    } else {

        tachesReserve.forEach(tache => {

            listeReserve.appendChild(
                creerPostitReserve(tache)
            );

        });
    }


    if (
        pagePlanning.classList.contains("active")
    ) {

        window.scrollTo(
            window.scrollX,
            positionVerticale
        );
    }
}


// Charger la réserve de la semaine affichée

async function chargerReserve() {

    const numero =
        ++numeroChargementReserve;

    const semaine = lundiPlanning;


    if (
        semaineReserveAffichee !== semaine
    ) {

        tachesReserve = [];

        derniereSignatureReserve = null;

        semaineReserveAffichee = semaine;

        afficherTachesReserve();

        messageReserve.textContent =
            "Chargement de la réserve…";
    }


    try {

        const session = await sessionActive();

        if (!session) return;


        const { data, error } = await db

            .from("tasks")

            .select("*")

            .eq("user_id", session.user.id)

            .eq("week_start", semaine)

            .is("task_date", null)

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

            numero !== numeroChargementReserve ||

            semaine !== lundiPlanning ||

            document.getElementById(
                "espace-application"
            ).hidden

        ) return;


        if (error) throw error;


        const nouvellesTaches = data || [];


        const signature = JSON.stringify({

            utilisateur: session.user.id,

            semaine: semaine,

            taches: nouvellesTaches

        });


        if (
            signature !== derniereSignatureReserve
        ) {

            tachesReserve = nouvellesTaches;

            afficherTachesReserve();

            derniereSignatureReserve =
                signature;
        }


        if (messageReserve.textContent) {

            messageReserve.textContent = "";
        }


    } catch (error) {

        if (
            numero !== numeroChargementReserve
        ) return;


        console.error(error);


        messageReserve.textContent =
            "Impossible de charger la réserve. Réessaie.";
    }
}


// Enregistrer un Post-it de la réserve

// Intercepter uniquement les formulaires
// ouverts depuis la réserve.

fenetrePostit.addEventListener(

    "submit",

    async event => {

        if (!contexteFormulaireReserve) return;


        event.preventDefault();

        event.stopImmediatePropagation();


        if (enregistrementReserveEnCours) return;


        const contexte =
            contexteFormulaireReserve;


        const message =
            document.getElementById(
                "message-formulaire-postit"
            );

        message.textContent = "";


        const titre =
            document.getElementById(
                "postit-titre"
            ).value.trim();


        const activite =
            document.getElementById(
                "postit-activite"
            ).value;


        const notes =
            document.getElementById(
                "postit-notes"
            ).value.trim();


        if (!titre) {

            message.textContent =
                "Indique le titre de ton Post-it.";

            return;
        }


        const boutonEnregistrer =
            document.getElementById(
                "enregistrer-postit"
            );

        const boutonAnnuler =
            document.getElementById(
                "annuler-postit"
            );


        enregistrementReserveEnCours = true;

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


            const valeurs = {

                title: titre,

                category: activite,

                task_date: null,

                task_time: null,

                week_start: contexte.semaine,

                notes: notes,

                updated_at:
                    new Date().toISOString()

            };


            if (contexte.tache) {

                // Modifier un Post-it existant

                const { error } = await db

                    .from("tasks")

                    .update(valeurs)

                    .eq(
                        "id",
                        contexte.tache.id
                    )

                    .eq(
                        "user_id",
                        session.user.id
                    )

                    .eq(
                        "week_start",
                        contexte.semaine
                    )

                    .is("task_date", null)

                    .select("id")

                    .single();


                if (error) throw error;


            } else {

                // Calculer la position
                // dans la réserve concernée

                const resultatPosition = await db

                    .from("tasks")

                    .select("position")

                    .eq(
                        "user_id",
                        session.user.id
                    )

                    .eq(
                        "week_start",
                        contexte.semaine
                    )

                    .is("task_date", null)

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
                                resultatPosition
                                    .data.position
                            ) || 0
                        ) + 1

                        : 0;


                valeurs.user_id =
                    session.user.id;


                const { error } = await db

                    .from("tasks")

                    .insert(valeurs)

                    .select("id")

                    .single();


                if (error) throw error;
            }


            fermerPostit();


            await chargerReserve();


        } catch (error) {

            console.error(error);


            message.textContent =
                "Impossible d'enregistrer le Post-it. Réessaie.";


        } finally {

            enregistrementReserveEnCours = false;

            boutonEnregistrer.disabled = false;

            boutonAnnuler.disabled = false;

            boutonEnregistrer.textContent =
                "Enregistrer";
        }

    },

    true

);


// Terminer un Post-it de la réserve

async function terminerPostitReserve(
    tache,
    bouton
) {

    if (

        actionReserveEnCours ||

        enregistrementReserveEnCours

    ) return;


    actionReserveEnCours = true;

    bouton.disabled = true;


    try {

        const session = await sessionActive();

        if (!session) {

            throw new Error(
                "Session indisponible"
            );
        }


        const { error } = await db

            .from("tasks")

            .delete()

            .eq("id", tache.id)

            .eq("user_id", session.user.id)

            .eq("week_start", tache.week_start)

            .is("task_date", null)

            .select("id")

            .single();


        if (error) throw error;


        await chargerReserve();


    } catch (error) {

        console.error(error);


        messageReserve.textContent =
            "Impossible de terminer le Post-it.";


    } finally {

        actionReserveEnCours = false;

        bouton.disabled = false;
    }
}


// Relier la réserve au planning

const chargerPlanningAvantReserve =
    chargerPlanning;


chargerPlanning = async function() {

    const chargement =
        chargerPlanningAvantReserve();

    if (

        pagePlanning.classList.contains("active") &&

        !document.getElementById(
            "espace-application"
        ).hidden &&

        fenetrePostit.hidden &&

        !enregistrementReserveEnCours &&

        !actionReserveEnCours &&

        !glisserPlanningActif &&

        !sauvegardeGlisserPlanning

    ) {

        await Promise.all([

            chargement,

            chargerReserve()

        ]);

    } else {

        await chargement;
    }
};


// Actualisation à l'ouverture du planning

document.querySelector(

    '[data-page="planning"]'

).addEventListener(

    "click",

    () => chargerReserve()

);


// Synchronisation entre les appareils

function actualiserReserveVisible() {

    if (

        document.hidden ||

        document.getElementById(
            "espace-application"
        ).hidden ||

        !pagePlanning.classList.contains("active") ||

        !fenetrePostit.hidden ||

        enregistrementReserveEnCours ||

        actionReserveEnCours ||

        glisserPlanningActif ||

        sauvegardeGlisserPlanning

    ) return;


    chargerReserve();
}


window.addEventListener(

    "focus",

    actualiserReserveVisible

);


document.addEventListener(

    "visibilitychange",

    actualiserReserveVisible

);


setInterval(

    actualiserReserveVisible,

    15000

);


// Gestion de la connexion

db.auth.onAuthStateChange((event, session) => {

    if (session) {

        setTimeout(

            actualiserReserveVisible,

            0

        );

    } else {

        numeroChargementReserve++;

        tachesReserve = [];

        derniereSignatureReserve = null;

        semaineReserveAffichee = null;


        if (contexteFormulaireReserve) {

            fermerPostit();
        }


        afficherTachesReserve();

        messageReserve.textContent = "";
    }

});


actualiserReserveVisible();
