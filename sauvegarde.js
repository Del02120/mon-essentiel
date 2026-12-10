// ==================================================
// MON ESSENTIEL — SAUVEGARDE ET RESTAURATION
// ==================================================

let sauvegardeEnCours = false;

const boutonSauvegarde =
    document.getElementById("sauvegarder-parametres");

const informationSauvegarde =
    document.createElement("p");

informationSauvegarde.className =
    "precision-parametres";

informationSauvegarde.style.padding = "10px";
informationSauvegarde.style.background = "#FAF8F3";
informationSauvegarde.style.borderRadius = "8px";

boutonSauvegarde.after(informationSauvegarde);


// AFFICHER LA DERNIERE SAUVEGARDE

async function afficherDerniereSauvegarde() {

    informationSauvegarde.textContent =
        "Dernière sauvegarde : aucune sur cet appareil";

    try {

        const session = await sessionActive();

        if (!session) return;

        const date = localStorage.getItem(
            "mon-essentiel-sauvegarde-" + session.user.id
        );

        if (date) {

            informationSauvegarde.textContent =
                "Dernière sauvegarde sur cet appareil : " +
                new Date(date).toLocaleString("fr-FR");

        }

    } catch (error) {

        console.error(error);

    }

}


// TELECHARGER LA SAUVEGARDE

async function sauvegarderMonEssentiel() {

    if (sauvegardeEnCours) return;

    sauvegardeEnCours = true;

    boutonSauvegarde.disabled = true;

    informationSauvegarde.textContent =
        "Préparation de ta sauvegarde…";

    try {

        const session = await sessionActive();

        if (!session) {

            throw new Error("Utilisateur non connecté");

        }

        const { data, error } = await db.rpc(
            "sauvegarder_mon_essentiel"
        );

        if (error) throw error;

        const tables = [
            "tasks",
            "appointments",
            "appointment_series",
            "appointment_exceptions",
            "routines",
            "routine_occurrences",
            "ideas",
            "weeks",
            "settings"
        ];

        if (
            !data ||
            data.application !== "Mon essentiel" ||
            data.version !== 1 ||
            !data.donnees ||
            !tables.every(
                table => Array.isArray(data.donnees[table])
            )
        ) {

            throw new Error("Sauvegarde incomplète");

        }

        const fichier = new Blob(
            [JSON.stringify(data, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(fichier);

        const lien = document.createElement("a");

        lien.href = url;

        lien.download =
            "Mon-essentiel-" +
            dateLocale() +
            ".json";

        document.body.appendChild(lien);

        lien.click();

        lien.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 60000);

        try {

            localStorage.setItem(
                "mon-essentiel-sauvegarde-" +
                session.user.id,
                data.date_sauvegarde
            );

        } catch (error) {

            console.warn(error);

        }

        await afficherDerniereSauvegarde();

        alert(
            "Ta sauvegarde est prête.\n\n" +
            "Vérifie que le fichier a bien été téléchargé " +
            "et conserve-le dans un dossier privé."
        );

    } catch (error) {

        console.error(error);

        informationSauvegarde.textContent =
            "La sauvegarde a échoué. Réessaie.";

        alert(
            "Impossible de sauvegarder tes données.\n" +
            "Aucune donnée n'a été modifiée."
        );

    } finally {

        sauvegardeEnCours = false;

        boutonSauvegarde.disabled = false;

    }

}


// ACTIVATION DU BOUTON

boutonSauvegarde.addEventListener(
    "click",
    event => {

        event.preventDefault();

        event.stopImmediatePropagation();

        sauvegarderMonEssentiel();

    },
    true
);


// ACTUALISATION DU COMPTE

db.auth.onAuthStateChange(() => {

    setTimeout(afficherDerniereSauvegarde, 0);

});


// INITIALISATION

afficherDerniereSauvegarde();
// ==================================================
// RESTAURATION — SELECTION ET VERIFICATION
// ==================================================

const tablesRestauration = [
    "tasks",
    "appointments",
    "appointment_series",
    "appointment_exceptions",
    "routines",
    "routine_occurrences",
    "ideas",
    "weeks",
    "settings"
];

let fichierRestaurationValide = null;
let lectureRestaurationEnCours = false;

const boutonRestauration =
    document.getElementById("restaurer-parametres");

const fenetreRestauration =
    document.createElement("div");

fenetreRestauration.className = "fenetre-postit";
fenetreRestauration.style.zIndex = "1300";
fenetreRestauration.hidden = true;

fenetreRestauration.innerHTML = `

    <div class="formulaire-postit"
         style="max-height:85vh;overflow-y:auto;">

        <h3>Restaurer mes données</h3>

        <p class="precision-parametres">
            Sélectionne un fichier de sauvegarde
            de Mon essentiel.
        </p>

        <input type="file"
               id="fichier-restauration"
               accept=".json,application/json"
               style="margin-top:15px;">

        <div id="recapitulatif-restauration"
             hidden
             style="background:#FAF8F3;
                    padding:15px;
                    border-radius:9px;
                    line-height:1.8;
                    font-size:14px;">
        </div>

        <p id="message-restauration"
           role="status"
           style="font-size:13px;
                  line-height:1.6;">
        </p>

        <p style="color:#A66D39;
                  font-size:13px;
                  line-height:1.6;">

            Attention : la restauration remplacera
            les données actuelles sur tous
            tes appareils.

        </p>

        <div class="actions-formulaire">

            <button type="button"
                    id="annuler-restauration">
                Annuler
            </button>

            <button type="button"
                    id="valider-restauration"
                    disabled>
                Restaurer
            </button>

        </div>

    </div>

`;

document.body.appendChild(fenetreRestauration);

const champFichierRestauration =
    document.getElementById("fichier-restauration");

const recapitulatifRestauration =
    document.getElementById("recapitulatif-restauration");

const messageRestauration =
    document.getElementById("message-restauration");

const boutonValiderRestauration =
    document.getElementById("valider-restauration");

const boutonAnnulerRestauration =
    document.getElementById("annuler-restauration");


// OUVERTURE DE LA FENETRE

function ouvrirRestauration() {

    if (sauvegardeEnCours) return;

    fichierRestaurationValide = null;

    champFichierRestauration.value = "";

    recapitulatifRestauration.replaceChildren();

    recapitulatifRestauration.hidden = true;

    messageRestauration.textContent = "";

    boutonValiderRestauration.disabled = true;

    fenetreRestauration.hidden = false;

}


// FERMETURE DE LA FENETRE

function fermerRestauration() {

    if (lectureRestaurationEnCours || restaurationEnCours || sauvegardeSecuriteEnCours) return;

    fichierRestaurationValide = null;

    champFichierRestauration.value = "";

    fenetreRestauration.hidden = true;

}


// VERIFICATION DU FICHIER

async function verifierFichierRestauration() {

    if (lectureRestaurationEnCours || restaurationEnCours || sauvegardeSecuriteEnCours) return;

    fichierRestaurationValide = null;

    recapitulatifRestauration.hidden = true;

    boutonValiderRestauration.disabled = true;

    messageRestauration.textContent = "";

    const fichier =
        champFichierRestauration.files[0];

    if (!fichier) return;

    lectureRestaurationEnCours = true;

    champFichierRestauration.disabled = true;

    boutonAnnulerRestauration.disabled = true;

    messageRestauration.style.color = "#89796B";

    messageRestauration.textContent =
        "Vérification du fichier…";

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error(
                "Utilisateur non connecté."
            );
        }

        const sauvegarde =
            JSON.parse(await fichier.text());

        if (
            !sauvegarde ||
            sauvegarde.application !== "Mon essentiel" ||
            sauvegarde.version !== 1 ||
            !sauvegarde.donnees
        ) {

            throw new Error(
                "Ce fichier n'est pas une sauvegarde " +
                "compatible avec Mon essentiel."
            );

        }

        const dateSauvegarde =
            new Date(sauvegarde.date_sauvegarde);

        if (
            typeof sauvegarde.date_sauvegarde !== "string" ||
            Number.isNaN(dateSauvegarde.getTime())
        ) {

            throw new Error(
                "Date de sauvegarde incorrecte."
            );

        }

        for (const table of tablesRestauration) {

            const lignes =
                sauvegarde.donnees[table];

            if (!Array.isArray(lignes)) {

                throw new Error(
                    "Sauvegarde incomplète : " + table
                );

            }

            for (const ligne of lignes) {

                if (
                    !ligne ||
                    typeof ligne !== "object" ||
                    Array.isArray(ligne) ||
                    ligne.user_id !== session.user.id
                ) {

                    throw new Error(
                        "Ce fichier contient des données " +
                        "invalides ou appartenant " +
                        "à un autre compte."
                    );

                }

            }

        }

        const sessionActuelle =
            await sessionActive();

        if (
            !sessionActuelle ||
            sessionActuelle.user.id !== session.user.id ||
            fenetreRestauration.hidden
        ) {

            throw new Error(
                "La session a changé."
            );

        }

        fichierRestaurationValide = sauvegarde;

        afficherRecapitulatifRestauration(
            sauvegarde
        );

        messageRestauration.style.color = "#668461";

        messageRestauration.textContent =
            "Format du fichier vérifié. " +
            "Aucune donnée n'a été modifiée.";

    } catch (error) {

        fichierRestaurationValide = null;

        recapitulatifRestauration.hidden = true;

        messageRestauration.style.color = "#B65B5B";

        messageRestauration.textContent =
            error instanceof SyntaxError
                ? "Ce fichier JSON est illisible."
                : error.message;

    } finally {

        lectureRestaurationEnCours = false;

        champFichierRestauration.disabled = false;

        boutonAnnulerRestauration.disabled = false;

    }

}


// AFFICHAGE DU RECAPITULATIF

function afficherRecapitulatifRestauration(
    sauvegarde
) {

    const donnees = sauvegarde.donnees;

    const date =
        new Date(sauvegarde.date_sauvegarde);

    recapitulatifRestauration.replaceChildren();

    const titre = document.createElement("strong");

    titre.textContent =
        "Sauvegarde du " +
        date.toLocaleString("fr-FR");

    recapitulatifRestauration.appendChild(titre);

    const elements = [

        [
            "Post-it du planning",
            donnees.tasks.filter(
                tache => tache.task_date !== null
            ).length
        ],

        [
            "Post-it de la réserve",
            donnees.tasks.filter(
                tache => tache.task_date === null
            ).length
        ],

        [
            "Routines",
            donnees.routines.length
        ],

        [
            "Rendez-vous simples",
            donnees.appointments.length
        ],

        [
            "Séries de rendez-vous récurrents",
            donnees.appointment_series.length
        ],

        [
            "Notes",
            donnees.ideas.length
        ],

        [
            "Semaines enregistrées",
            donnees.weeks.length
        ]

    ];

    for (const [nom, nombre] of elements) {

        const ligne = document.createElement("div");

        ligne.style.display = "flex";

        ligne.style.justifyContent = "space-between";

        ligne.style.gap = "12px";

        const libelle =
            document.createElement("span");

        libelle.textContent = nom;

        const valeur =
            document.createElement("strong");

        valeur.textContent = nombre;

        ligne.append(libelle, valeur);

        recapitulatifRestauration.appendChild(ligne);

    }

    recapitulatifRestauration.hidden = false;

}


// ACTIVATION DES BOUTONS

boutonRestauration.addEventListener(
    "click",
    event => {

        event.preventDefault();

        event.stopImmediatePropagation();

        ouvrirRestauration();

    },
    true
);

champFichierRestauration.addEventListener(
    "change",
    verifierFichierRestauration
);

boutonAnnulerRestauration.addEventListener(
    "click",
    fermerRestauration
);

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        fichierRestaurationValide = null;

        fenetreRestauration.hidden = true;

        boutonValiderRestauration.disabled = true;

    }

});
// ==================================================
// RESTAURATION — SAUVEGARDE DE SECURITE
// ==================================================

let sauvegardeSecuritePrete = false;
let donneesSecuriteRestauration = null;
let compteSecuriteRestauration = null;
let restaurationEnCours = false;
let sauvegardeSecuriteEnCours = false;

const panneauSecuriteRestauration =
    document.createElement("div");

panneauSecuriteRestauration.hidden = true;

panneauSecuriteRestauration.style.cssText = `
    background:#FAF8F3;
    border:1px solid #E8DED0;
    border-radius:9px;
    padding:15px;
    margin:15px 0;
    font-size:13px;
    line-height:1.6;
`;

panneauSecuriteRestauration.innerHTML = `

    <strong>Avant de restaurer mes données</strong>

    <button type="button"
            id="sauvegarde-securite-restauration"
            style="width:100%;margin:12px 0;
                   padding:12px;border:1px solid #B4A293;
                   border-radius:8px;background:white;
                   color:#65564A;cursor:pointer;">

        Télécharger la sauvegarde de sécurité

    </button>

    <p id="message-sauvegarde-securite"
       role="status"></p>

    <div id="confirmations-restauration">

        <label style="display:flex;gap:10px;
                      align-items:flex-start;">

            <input type="checkbox"
                   style="width:auto;margin:4px 0;"
                   disabled>

            <span>
                J'ai vérifié que ma sauvegarde
                de sécurité est bien téléchargée.
            </span>

        </label>

        <label style="display:flex;gap:10px;
                      align-items:flex-start;">

            <input type="checkbox"
                   style="width:auto;margin:4px 0;"
                   disabled>

            <span>
                J'ai fermé Mon essentiel
                sur mes autres appareils.
            </span>

        </label>

        <label style="display:flex;gap:10px;
                      align-items:flex-start;">

            <input type="checkbox"
                   style="width:auto;margin:4px 0;"
                   disabled>

            <span>
                J'accepte le remplacement
                de mes données actuelles.
            </span>

        </label>

    </div>

`;

messageRestauration.after(
    panneauSecuriteRestauration
);

const boutonSauvegardeSecurite =
    document.getElementById(
        "sauvegarde-securite-restauration"
    );

const messageSauvegardeSecurite =
    document.getElementById(
        "message-sauvegarde-securite"
    );

const confirmationsRestauration =
    panneauSecuriteRestauration.querySelectorAll(
        'input[type="checkbox"]'
    );


// REINITIALISER LES PROTECTIONS

function reinitialiserSecuriteRestauration() {

    sauvegardeSecuritePrete = false;
    donneesSecuriteRestauration = null;
    compteSecuriteRestauration = null;

    messageSauvegardeSecurite.textContent = "";

    confirmationsRestauration.forEach(caseConfirmation => {

        caseConfirmation.checked = false;

        caseConfirmation.disabled = true;

    });

    boutonValiderRestauration.disabled = true;

}


// ACTUALISER LE BOUTON RESTAURER

function actualiserValidationRestauration() {

    const confirmationsValidees =
        Array.from(confirmationsRestauration)
            .every(caseConfirmation =>
                caseConfirmation.checked
            );

    boutonValiderRestauration.disabled = !(
        fichierRestaurationValide &&
        sauvegardeSecuritePrete &&
        confirmationsValidees &&
        !sauvegardeSecuriteEnCours &&
        !lectureRestaurationEnCours &&
        !restaurationEnCours
    );

}

confirmationsRestauration.forEach(caseConfirmation => {

    caseConfirmation.addEventListener(
        "change",
        actualiserValidationRestauration
    );

});


// TELECHARGER LA SAUVEGARDE DE SECURITE

async function creerSauvegardeSecurite() {

    if (
        sauvegardeSecuriteEnCours ||
        !fichierRestaurationValide
    ) return;

    reinitialiserSecuriteRestauration();

    sauvegardeSecuriteEnCours = true;

    boutonSauvegardeSecurite.disabled = true;

    boutonAnnulerRestauration.disabled = true;

    champFichierRestauration.disabled = true;

    messageSauvegardeSecurite.style.color =
        "#89796B";

    messageSauvegardeSecurite.textContent =
        "Préparation de la sauvegarde de sécurité…";

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error("Utilisateur non connecté");
        }

        const { data, error } = await db.rpc(
            "sauvegarder_mon_essentiel"
        );

        if (error) throw error;

        if (
            !data ||
            data.application !== "Mon essentiel" ||
            data.version !== 1 ||
            !data.donnees ||
            !tablesRestauration.every(table =>
                Array.isArray(data.donnees[table]) &&
                data.donnees[table].every(ligne =>
                    ligne.user_id === session.user.id
                )
            )
        ) {

            throw new Error(
                "Sauvegarde de sécurité incomplète"
            );

        }

        const sessionActuelle = await sessionActive();

        if (
            !sessionActuelle ||
            sessionActuelle.user.id !== session.user.id ||
            fenetreRestauration.hidden ||
            !fichierRestaurationValide
        ) {

            throw new Error("La session a changé");

        }

        const fichier = new Blob(
            [JSON.stringify(data, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(fichier);

        const lien = document.createElement("a");

        lien.href = url;

        lien.download =
            "Mon-essentiel-SECURITE-" +
            new Date().toISOString()
                .replace(/[:.]/g, "-") +
            ".json";

        document.body.appendChild(lien);

        lien.click();

        lien.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 60000);

        donneesSecuriteRestauration = data;
        compteSecuriteRestauration = session.user.id;
        sauvegardeSecuritePrete = true;

        confirmationsRestauration.forEach(
            caseConfirmation => {
                caseConfirmation.disabled = false;
            }
        );

        messageSauvegardeSecurite.style.color =
            "#668461";

        messageSauvegardeSecurite.textContent =
            "Téléchargement lancé. Vérifie que le fichier " +
            "est bien présent sur ton Mac avant de continuer.";

    } catch (error) {

        console.error(error);

        reinitialiserSecuriteRestauration();

        messageSauvegardeSecurite.style.color =
            "#B65B5B";

        messageSauvegardeSecurite.textContent =
            "Impossible de créer la sauvegarde de sécurité. " +
            "Réessaie avant de continuer.";

    } finally {

        sauvegardeSecuriteEnCours = false;

        boutonSauvegardeSecurite.disabled = false;

        boutonAnnulerRestauration.disabled = false;

        champFichierRestauration.disabled = false;

        actualiserValidationRestauration();

    }

}

boutonSauvegardeSecurite.addEventListener(
    "click",
    creerSauvegardeSecurite
);


// AFFICHER LES PROTECTIONS APRES VERIFICATION

const afficherRecapitulatifAvantSecurite =
    afficherRecapitulatifRestauration;

afficherRecapitulatifRestauration = function(sauvegarde) {

    afficherRecapitulatifAvantSecurite(sauvegarde);

    reinitialiserSecuriteRestauration();

    panneauSecuriteRestauration.hidden = false;

};


// REINITIALISER LORS DU CHANGEMENT DE FICHIER

champFichierRestauration.addEventListener(
    "change",
    () => {

        reinitialiserSecuriteRestauration();

        panneauSecuriteRestauration.hidden = true;

    },
    true
);


// REINITIALISER LORS DE L'OUVERTURE

const ouvrirRestaurationAvantSecurite =
    ouvrirRestauration;

ouvrirRestauration = function() {

    if (
        sauvegardeEnCours ||
        sauvegardeSecuriteEnCours
    ) return;

    ouvrirRestaurationAvantSecurite();

    reinitialiserSecuriteRestauration();

    panneauSecuriteRestauration.hidden = true;

};


// REINITIALISER LORS DE LA DECONNEXION

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        reinitialiserSecuriteRestauration();

        panneauSecuriteRestauration.hidden = true;

    }

});


// RESTAURATION REELLE — COMPTE DE TEST UNIQUEMENT

const generationDisponibleAvantRestauration = generationRoutinesDisponible;
generationRoutinesDisponible = function() {
    return fenetreRestauration.hidden &&
        !restaurationEnCours &&
        generationDisponibleAvantRestauration();
};

boutonValiderRestauration.addEventListener("click", async () => {
    if (boutonValiderRestauration.disabled || restaurationEnCours ||
        !fichierRestaurationValide || !donneesSecuriteRestauration ||
        !sauvegardeSecuritePrete ||
        !Array.from(confirmationsRestauration).every(c => c.checked)) return;

    const cible = fichierRestaurationValide;
    const securite = donneesSecuriteRestauration;
    const compte = compteSecuriteRestauration;
    restaurationEnCours = true;
    boutonValiderRestauration.disabled = true;
    boutonAnnulerRestauration.disabled = true;
    boutonSauvegardeSecurite.disabled = true;
    champFichierRestauration.disabled = true;
    confirmationsRestauration.forEach(c => c.disabled = true);
    let appelLance = false;
    let rechargement = false;
    try {
        const session = await sessionActive();
        if (!session || session.user.id !== compte || fenetreRestauration.hidden ||
            fichierRestaurationValide !== cible || donneesSecuriteRestauration !== securite) {
            throw new Error("La session a changé. Recommence la procédure.");
        }
        if (session.user.email !== "test-restauration@example.com") {
            alert("Mode test : aucune restauration réelle sur ton compte personnel.");
            return;
        }
        messageRestauration.style.color = "#89796B";
        messageRestauration.textContent = "Restauration en cours…";
        appelLance = true;
        const { data, error } = await db.rpc("restaurer_mon_essentiel_securise", {
            p_sauvegarde: cible,
            p_sauvegarde_securite: securite,
            p_confirmation: true
        });
        if (error) throw error;
        if (!data || data.success !== true) throw new Error("Résultat non confirmé");
        rechargement = true;
        alert("Restauration réussie. Mon essentiel va se recharger.");
        window.location.reload();
    } catch (error) {
        console.error(error);
        messageRestauration.style.color = "#B65B5B";
        messageRestauration.textContent = (appelLance ?
            "Restauration non confirmée. Vérifie tes données avant de recommencer. " :
            "Restauration non lancée. ") + (error.message || "Erreur inconnue");
    } finally {
        if (!rechargement) {
            restaurationEnCours = false;
            reinitialiserSecuriteRestauration();
            boutonAnnulerRestauration.disabled = false;
            boutonSauvegardeSecurite.disabled = false;
            champFichierRestauration.disabled = false;
        }
    }
});
