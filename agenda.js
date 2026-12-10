
// MON ESSENTIEL
// Agenda mensuel

const styleAgenda = document.createElement("style");

styleAgenda.textContent = `
    .agenda-conteneur {
        max-width: 850px;
        margin: 0 auto;
    }

    .navigation-agenda {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin: 20px 0;
    }

    .navigation-agenda button {
        background: #E8DED0;
        color: #65564A;
        border: none;
        border-radius: 9px;
        padding: 10px 15px;
        font-size: 22px;
        cursor: pointer;
    }

    .mois-agenda {
        font-family: Georgia, serif;
        font-size: 23px;
        text-transform: capitalize;
        text-align: center;
    }

    .grille-agenda {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 5px;
        margin-bottom: 20px;
    }

    .nom-jour-agenda {
        text-align: center;
        font-size: 13px;
        color: #89796B;
        padding: 8px 0;
    }

    .jour-agenda {
        min-height: 65px;
        background: white;
        border: 1px solid #E8DED0;
        border-radius: 8px;
        color: #65564A;
        font-size: 17px;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
    }

    .jour-agenda:hover {
        background: #F3EDE4;
    }

    .aujourdhui-agenda {
        border: 2px solid #B4A293;
        font-weight: bold;
    }

    .jour-selectionne-agenda {
        background: #B4A293 !important;
        color: white;
    }

    .point-rdv-agenda {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #C96D6D;
    }

    .points-agenda {
        display: flex;
        gap: 3px;
        min-height: 7px;
    }

    .retour-agenda {
        display: block;
        margin: 0 auto 20px;
        border: 1px solid #B4A293;
        background: transparent;
        color: #65564A;
        border-radius: 8px;
        padding: 8px 15px;
        cursor: pointer;
    }

    .entete-detail-agenda {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
    }

    .entete-detail-agenda h3 {
        margin: 0;
        text-transform: capitalize;
    }

    .rdv-agenda {
        background: #EAA5A5;
        color: #65564A;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 8px;
        overflow-wrap: anywhere;
    }

    .heure-rdv-agenda {
        font-size: 12px;
        margin-bottom: 4px;
    }

    .titre-rdv-agenda {
        font-weight: 500;
        font-size: 15px;
    }

    .precision-rdv-agenda {
        font-size: 13px;
        margin-top: 5px;
        white-space: pre-wrap;
    }

    .semaine-agenda {
        background: #E8DED0;
        border-radius: 10px;
        padding: 15px;
        margin-bottom: 15px;
    }

    .semaine-agenda small {
        display: block;
        color: #89796B;
        margin-bottom: 5px;
    }

    .message-agenda {
        color: #A65C5C;
        text-align: center;
        font-size: 13px;
    }

    @media (max-width: 600px) {
        .jour-agenda {
            min-height: 45px;
            font-size: 15px;
        }

        .grille-agenda {
            gap: 4px;
        }

        .mois-agenda {
            font-size: 19px;
        }

        .nom-jour-agenda {
            font-size: 11px;
        }
    }
`;

document.head.appendChild(styleAgenda);

// Structure de la page

const pageAgenda = document.getElementById("agenda");

pageAgenda.innerHTML = `
    <div class="agenda-conteneur">

        <h2>Mon agenda</h2>

        <div class="navigation-agenda">

            <button id="mois-precedent-agenda"
                    aria-label="Mois précédent">‹</button>

            <div id="mois-agenda"
                 class="mois-agenda"></div>

            <button id="mois-suivant-agenda"
                    aria-label="Mois suivant">›</button>

        </div>

        <button id="aujourdhui-agenda"
                class="retour-agenda">
            Aujourd'hui
        </button>

        <p id="message-agenda"
           class="message-agenda"
           role="status"></p>

        <div id="grille-agenda"
             class="grille-agenda"></div>

        <div class="panel">

            <div class="entete-detail-agenda">
                <h3 id="date-selectionnee-agenda"></h3>
            </div>

            <div id="liste-rdv-agenda"></div>

        </div>

        <div class="semaine-agenda">

            <small>Type de semaine</small>

            <div id="type-semaine-agenda">
                À définir
            </div>

        </div>

    </div>
`;

// Variables de l'agenda

let moisAgenda = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
);

let jourSelectionneAgenda = dateLocale();

let rendezVousAgenda = [];
let semainesAgenda = [];

let numeroChargementAgenda = 0;

// Navigation entre les mois

function changerMoisAgenda(nombre) {

    moisAgenda = new Date(
        moisAgenda.getFullYear(),
        moisAgenda.getMonth() + nombre,
        1
    );

    jourSelectionneAgenda = dateLocale(moisAgenda);

    chargerAgenda();
}

document.getElementById("mois-precedent-agenda")
    .addEventListener("click", () => {
        changerMoisAgenda(-1);
    });

document.getElementById("mois-suivant-agenda")
    .addEventListener("click", () => {
        changerMoisAgenda(1);
    });

document.getElementById("aujourdhui-agenda")
    .addEventListener("click", () => {

        const maintenant = new Date();

        moisAgenda = new Date(
            maintenant.getFullYear(),
            maintenant.getMonth(),
            1
        );

        jourSelectionneAgenda = dateLocale();

        chargerAgenda();
    });

// Charger les données depuis Supabase

async function chargerAgenda() {

    const numero = ++numeroChargementAgenda;

    const annee = moisAgenda.getFullYear();
    const mois = moisAgenda.getMonth();

    const premierJour = dateLocale(
        new Date(annee, mois, 1)
    );

    const dernierJour = dateLocale(
        new Date(annee, mois + 1, 0)
    );

    const message = document.getElementById(
        "message-agenda"
    );

    message.textContent = "Actualisation...";

    rendezVousAgenda = [];
    semainesAgenda = [];

    afficherAgenda();

    try {

        const session = await sessionActive();

        if (numero !== numeroChargementAgenda) return;

        if (!session) {
            message.textContent = "";
            return;
        }

        const [resultatRdv, resultatSemaines] =
            await Promise.all([

                db.from("appointments")
                    .select("*")
                    .eq("user_id", session.user.id)
                    .gte("appointment_date", premierJour)
                    .lte("appointment_date", dernierJour)
                    .order("appointment_date")
                    .order("appointment_time", {
                        ascending: true,
                        nullsFirst: false
                    }),

                db.from("weeks")
                    .select("*")
                    .eq("user_id", session.user.id)
                    .gte(
                        "week_start",
                        debutSemaine(premierJour)
                    )
                    .lte(
                        "week_start",
                        debutSemaine(dernierJour)
                    )
            ]);

        if (numero !== numeroChargementAgenda) return;

        if (resultatRdv.error) {
            throw resultatRdv.error;
        }

        if (resultatSemaines.error) {
            throw resultatSemaines.error;
        }

        rendezVousAgenda = resultatRdv.data || [];
        semainesAgenda = resultatSemaines.data || [];

        message.textContent = "";

        afficherAgenda();

    } catch (error) {

        if (numero !== numeroChargementAgenda) return;

        message.textContent =
            "Impossible de charger l'agenda. Réessaie.";
    }
}

// Afficher le calendrier mensuel

function afficherAgenda() {

    const grille = document.getElementById(
        "grille-agenda"
    );

    grille.replaceChildren();

    document.getElementById("mois-agenda")
        .textContent = moisAgenda.toLocaleDateString(
            "fr-FR",
            {
                month: "long",
                year: "numeric"
            }
        );

    const jours = [
        "Lun", "Mar", "Mer", "Jeu",
        "Ven", "Sam", "Dim"
    ];

    jours.forEach(jour => {

        const nom = document.createElement("div");

        nom.className = "nom-jour-agenda";
        nom.textContent = jour;

        grille.appendChild(nom);
    });

    const annee = moisAgenda.getFullYear();
    const mois = moisAgenda.getMonth();

    const decalage =
        (new Date(annee, mois, 1).getDay() + 6) % 7;

    const nombreJours =
        new Date(annee, mois + 1, 0).getDate();

    // Cases vides avant le premier jour du mois

    for (let i = 0; i < decalage; i++) {

        grille.appendChild(
            document.createElement("div")
        );
    }

    // Création des jours

    for (let i = 1; i <= nombreJours; i++) {

        const date = dateLocale(
            new Date(annee, mois, i)
        );

        const bouton = document.createElement("button");

        bouton.type = "button";
        bouton.className = "jour-agenda";

        bouton.setAttribute(
            "aria-label",
            new Date(date + "T12:00:00")
                .toLocaleDateString("fr-FR", {
                    dateStyle: "full"
                })
        );

        if (date === dateLocale()) {

            bouton.classList.add("aujourdhui-agenda");
        }

        if (date === jourSelectionneAgenda) {

            bouton.classList.add(
                "jour-selectionne-agenda"
            );
        }

        const numero = document.createElement("span");

        numero.textContent = i;

        bouton.appendChild(numero);

        // Points rouges pour les rendez-vous

        const rdvJour = rendezVousAgenda.filter(
            rdv => rdv.appointment_date === date
        );

        const points = document.createElement("div");

        points.className = "points-agenda";

        for (
            let p = 0;
            p < Math.min(rdvJour.length, 3);
            p++
        ) {

            const point = document.createElement("span");

            point.className = "point-rdv-agenda";

            points.appendChild(point);
        }

        bouton.appendChild(points);

        bouton.addEventListener("click", () => {

            jourSelectionneAgenda = date;

            afficherAgenda();
        });

        grille.appendChild(bouton);
    }

    afficherDetailAgenda();
}

// Afficher les rendez-vous du jour sélectionné

function afficherDetailAgenda() {

    document.getElementById("date-selectionnee-agenda")
        .textContent = new Date(
            jourSelectionneAgenda + "T12:00:00"
        ).toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });

    const liste = document.getElementById(
        "liste-rdv-agenda"
    );

    liste.replaceChildren();

    const rdvJour = rendezVousAgenda.filter(
        rdv =>
            rdv.appointment_date === jourSelectionneAgenda
    );

    if (rdvJour.length === 0) {

        const texte = document.createElement("p");

        texte.className = "placeholder";
        texte.textContent = "Aucun rendez-vous prévu.";

        liste.appendChild(texte);
    }

    rdvJour.forEach(rdv => {

        const carte = document.createElement("div");

        carte.className = "rdv-agenda";
        carte.dataset.rdvId = rdv.id;

        if (rdv.appointment_time) {

            const heure = document.createElement("div");

            heure.className = "heure-rdv-agenda";

            heure.textContent =
                rdv.appointment_time.slice(0, 5);

            carte.appendChild(heure);
        }

        const titre = document.createElement("div");

        titre.className = "titre-rdv-agenda";
        titre.textContent = rdv.title;

        carte.appendChild(titre);

        if (rdv.location) {

            const lieu = document.createElement("div");

            lieu.className = "precision-rdv-agenda";
            lieu.textContent = "📍 " + rdv.location;

            carte.appendChild(lieu);
        }

        if (rdv.notes) {

            const notes = document.createElement("div");

            notes.className = "precision-rdv-agenda";
            notes.textContent = rdv.notes;

            carte.appendChild(notes);
        }

        liste.appendChild(carte);
    });

    // Afficher le type de semaine correspondant

    const lundi = debutSemaine(jourSelectionneAgenda);

    const semaine = semainesAgenda.find(
        element => element.week_start === lundi
    );

    document.getElementById("type-semaine-agenda")
        .textContent = semaine?.week_type || "À définir";
}

// Actualiser à l'ouverture de l'agenda

document.querySelector('[data-page="agenda"]')
    .addEventListener("click", chargerAgenda);

window.addEventListener("focus", () => {

    if (
        pageAgenda.classList.contains("active") &&
        !document.getElementById("espace-application").hidden
    ) {

        chargerAgenda();
    }
});

// Effacer les données à la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        numeroChargementAgenda++;

        rendezVousAgenda = [];
        semainesAgenda = [];

        document.getElementById("message-agenda")
            .textContent = "";

        afficherAgenda();
    }
});

afficherAgenda();

// MON ESSENTIEL
// Formulaire des rendez-vous

const styleFormulaireRdv = document.createElement("style");

styleFormulaireRdv.textContent = `
    .ajouter-rdv-agenda {
        width: 36px;
        height: 36px;
        border: none;
        border-radius: 50%;
        background: #65564A;
        color: white;
        font-size: 24px;
        cursor: pointer;
        flex-shrink: 0;
    }

    .fenetre-rdv {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.35);
        z-index: 1100;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 15px;
    }

    .formulaire-rdv {
        background: #FAF8F3;
        color: #65564A;
        border-radius: 18px;
        padding: 25px;
        width: 100%;
        max-width: 450px;
        max-height: 90dvh;
        overflow-y: auto;
        box-sizing: border-box;
        box-shadow: 0 8px 30px rgba(0,0,0,0.15);
    }

    .formulaire-rdv h2 {
        font-size: 25px;
        margin-top: 0;
        margin-bottom: 20px;
    }

    .formulaire-rdv input,
    .formulaire-rdv select,
    .formulaire-rdv textarea {
        width: 100%;
        box-sizing: border-box;
        background: white;
        color: #65564A;
        border: 1px solid #E8DED0;
        border-radius: 9px;
        padding: 12px;
        font-size: 16px;
        font-family: inherit;
        margin-bottom: 18px;
    }

    .formulaire-rdv textarea {
        min-height: 65px;
        resize: vertical;
    }

    .ligne-date-rdv {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 12px;
    }

    .bloc-recurrence-rdv {
        background: #F0E9DF;
        padding: 14px;
        border-radius: 10px;
        margin-bottom: 18px;
    }

    .bloc-recurrence-rdv select:last-child {
        margin-bottom: 0;
    }

    .actions-formulaire-rdv {
        display: flex;
        gap: 10px;
        margin-top: 10px;
    }

    .actions-formulaire-rdv button {
        flex: 1;
        padding: 13px;
        border: none;
        border-radius: 9px;
        font-size: 15px;
        cursor: pointer;
    }

    .annuler-rdv {
        background: #E8DED0;
        color: #65564A;
    }

    .enregistrer-rdv {
        background: #65564A;
        color: white;
    }

    .enregistrer-rdv:disabled {
        opacity: 0.5;
        cursor: wait;
    }

    .message-formulaire-rdv {
        font-size: 13px;
        color: #A65C5C;
    }

    @media (max-width: 600px) {
        .formulaire-rdv {
            padding: 18px;
        }
    }
`;

document.head.appendChild(styleFormulaireRdv);


// Bouton + dans l'agenda

const boutonAjouterRdv = document.createElement("button");

boutonAjouterRdv.type = "button";
boutonAjouterRdv.className = "ajouter-rdv-agenda";
boutonAjouterRdv.textContent = "+";
boutonAjouterRdv.title = "Ajouter un rendez-vous";

boutonAjouterRdv.setAttribute(
    "aria-label",
    "Ajouter un rendez-vous"
);

document.querySelector(".entete-detail-agenda")
    .appendChild(boutonAjouterRdv);


// Création du formulaire

const fenetreRdv = document.createElement("div");

fenetreRdv.className = "fenetre-rdv";
fenetreRdv.hidden = true;

fenetreRdv.innerHTML = `
    <form id="formulaire-rdv" class="formulaire-rdv">

        <h2 id="titre-formulaire-rdv">
            Nouveau rendez-vous
        </h2>

        <label for="rdv-titre">Intitulé</label>

        <input id="rdv-titre"
               type="text"
               placeholder="Mon rendez-vous..."
               maxlength="200"
               required>

        <div class="ligne-date-rdv">

            <div>
                <label for="rdv-date">Date</label>

                <input id="rdv-date"
                       type="date"
                       required>
            </div>

            <div>
                <label for="rdv-heure">Heure</label>

                <input id="rdv-heure"
                       type="time">
            </div>

        </div>

        <label for="rdv-activite">Activité</label>

        <select id="rdv-activite">
            <option value="">Non précisée</option>
            <option>Maison</option>
            <option>SoDelange</option>
            <option>Coachings</option>
            <option>Administratif</option>
            <option>Famille</option>
            <option>Pour moi</option>
        </select>

        <div class="bloc-recurrence-rdv">

            <label for="rdv-frequence">
                Répétition
            </label>

            <select id="rdv-frequence">

                <option value="none">
                    Ne pas répéter
                </option>

                <option value="daily">
                    Tous les jours
                </option>

                <option value="weekly">
                    Toutes les semaines
                </option>

                <option value="biweekly">
                    Toutes les deux semaines
                </option>

                <option value="monthly">
                    Tous les mois
                </option>

            </select>

            <div id="options-fin-rdv" hidden>

                <label for="rdv-type-fin">
                    Fin de la répétition
                </label>

                <select id="rdv-type-fin">

                    <option value="never">
                        Sans date de fin
                    </option>

                    <option value="date">
                        Jusqu'à une date précise
                    </option>

                </select>

                <div id="bloc-date-fin-rdv" hidden>

                    <label for="rdv-date-fin">
                        Date de fin
                    </label>

                    <input id="rdv-date-fin"
                           type="date">

                </div>

            </div>

        </div>

        <label for="rdv-lieu">
            Lieu (facultatif)
        </label>

        <input id="rdv-lieu"
               type="text"
               placeholder="Indiquer le lieu...">

        <label for="rdv-notes">
            Notes (facultatives)
        </label>

        <textarea id="rdv-notes"
                  placeholder="Une précision..."></textarea>

        <p id="message-formulaire-rdv"
           class="message-formulaire-rdv"
           role="alert"></p>

        <div class="actions-formulaire-rdv">

            <button type="button"
                    id="annuler-rdv"
                    class="annuler-rdv">
                Annuler
            </button>

            <button type="submit"
                    id="enregistrer-rdv"
                    class="enregistrer-rdv">
                Enregistrer
            </button>

        </div>

    </form>
`;

document.body.appendChild(fenetreRdv);


// Variables du formulaire

const formulaireRdv =
    document.getElementById("formulaire-rdv");

const frequenceRdv =
    document.getElementById("rdv-frequence");

const typeFinRdv =
    document.getElementById("rdv-type-fin");

const dateFinRdv =
    document.getElementById("rdv-date-fin");

let enregistrementRdvEnCours = false;


// Afficher les options de récurrence

function actualiserOptionsRdv() {

    const recurrent =
        frequenceRdv.value !== "none";

    const avecDateFin =
        recurrent && typeFinRdv.value === "date";

    document.getElementById("options-fin-rdv")
        .hidden = !recurrent;

    document.getElementById("bloc-date-fin-rdv")
        .hidden = !avecDateFin;

    dateFinRdv.required = avecDateFin;

    dateFinRdv.min =
        document.getElementById("rdv-date").value;
}

frequenceRdv.addEventListener(
    "change",
    actualiserOptionsRdv
);

typeFinRdv.addEventListener(
    "change",
    actualiserOptionsRdv
);

document.getElementById("rdv-date")
    .addEventListener("change", actualiserOptionsRdv);


// Ouvrir et fermer le formulaire

function ouvrirRdv() {

    formulaireRdv.reset();

    document.getElementById("titre-formulaire-rdv")
        .textContent = "Nouveau rendez-vous";

    document.getElementById("rdv-date")
        .value = jourSelectionneAgenda;

    document.getElementById("message-formulaire-rdv")
        .textContent = "";

    actualiserOptionsRdv();

    fenetreRdv.hidden = false;

    document.getElementById("rdv-titre").focus();
}

function fermerRdv() {

    if (enregistrementRdvEnCours) return;

    fenetreRdv.hidden = true;

    formulaireRdv.reset();
}

boutonAjouterRdv.addEventListener(
    "click",
    ouvrirRdv
);

document.getElementById("annuler-rdv")
    .addEventListener("click", fermerRdv);


// Enregistrer un rendez-vous

formulaireRdv.addEventListener("submit", async event => {

    event.preventDefault();

    if (enregistrementRdvEnCours) return;

    const bouton =
        document.getElementById("enregistrer-rdv");

    const annuler =
        document.getElementById("annuler-rdv");

    const message =
        document.getElementById("message-formulaire-rdv");

    message.textContent = "";

    const titre =
        document.getElementById("rdv-titre").value.trim();

    const date =
        document.getElementById("rdv-date").value;

    const frequence = frequenceRdv.value;

    const fin =
        frequence !== "none" &&
        typeFinRdv.value === "date"
            ? dateFinRdv.value
            : null;

    if (!titre || !date) {

        message.textContent =
            "Indique un intitulé et une date.";

        return;
    }

    if (
        frequence !== "none" &&
        typeFinRdv.value === "date" &&
        (!fin || fin < date)
    ) {

        message.textContent =
            "Vérifie la date de fin de la répétition.";

        return;
    }

    const valeurs = {

        title: titre,

        appointment_time:
            document.getElementById("rdv-heure").value
            || null,

        category:
            document.getElementById("rdv-activite").value
            || null,

        location:
            document.getElementById("rdv-lieu").value.trim(),

        notes:
            document.getElementById("rdv-notes").value.trim()
    };

    enregistrementRdvEnCours = true;

    bouton.disabled = true;
    annuler.disabled = true;
    bouton.textContent = "Enregistrement...";

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        let resultat;

        if (frequence === "none") {

            resultat = await db
                .from("appointments")
                .insert({
                    ...valeurs,
                    user_id: session.user.id,
                    appointment_date: date
                })
                .select("id")
                .single();

        } else {

            resultat = await db
                .from("appointment_series")
                .insert({
                    ...valeurs,
                    user_id: session.user.id,
                    start_date: date,
                    end_date: fin,
                    frequency: frequence
                })
                .select("id")
                .single();
        }

        if (resultat.error) {
            throw resultat.error;
        }

        fenetreRdv.hidden = true;

        formulaireRdv.reset();

        jourSelectionneAgenda = date;

        const dateRdv = new Date(date + "T12:00:00");

        moisAgenda = new Date(
            dateRdv.getFullYear(),
            dateRdv.getMonth(),
            1
        );

        await chargerAgenda();

        if (frequence !== "none") {

            document.getElementById("message-agenda")
                .textContent =
                    "Série de rendez-vous enregistrée.";
        }

    } catch (error) {

        console.error(error);

        message.textContent =
            "Impossible d'enregistrer le rendez-vous. Réessaie.";

    } finally {

        enregistrementRdvEnCours = false;

        bouton.disabled = false;
        annuler.disabled = false;
        bouton.textContent = "Enregistrer";
    }
});


// Fermer le formulaire à la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        fenetreRdv.hidden = true;

        formulaireRdv.reset();
    }
});

// MON ESSENTIEL
// Affichage des rendez-vous récurrents

let seriesAgenda = [];
let exceptionsAgenda = [];

// Calculer le nombre de jours entre deux dates

function differenceJoursRdv(debut, fin) {

    return Math.round(
        (
            Date.parse(fin + "T00:00:00Z") -
            Date.parse(debut + "T00:00:00Z")
        ) / 86400000
    );
}

// Vérifier si une série se répète à une date donnée

function serieActiveCeJour(serie, jour) {

    if (jour < serie.start_date) return false;

    if (
        serie.end_date &&
        jour > serie.end_date
    ) return false;

    const difference = differenceJoursRdv(
        serie.start_date,
        jour
    );

    switch (serie.frequency) {

        case "daily":
            return true;

        case "weekly":
            return difference % 7 === 0;

        case "biweekly":
            return difference % 14 === 0;

        case "monthly": {

            const debut = new Date(
                serie.start_date + "T12:00:00"
            );

            const date = new Date(
                jour + "T12:00:00"
            );

            const dernierJourDuMois = new Date(
                date.getFullYear(),
                date.getMonth() + 1,
                0
            ).getDate();

            const jourAttendu = Math.min(
                debut.getDate(),
                dernierJourDuMois
            );

            return date.getDate() === jourAttendu;
        }

        default:
            return false;
    }
}

// Construire un rendez-vous à partir d'une série

function construireOccurrenceRdv(
    serie,
    dateOriginale,
    exception = null
) {

    return {

        id: serie.id + "_" + dateOriginale,

        series_id: serie.id,

        original_date: dateOriginale,

        appointment_date:
            exception?.new_date || dateOriginale,

        appointment_time:
            exception
                ? exception.new_time
                : serie.appointment_time,

        title:
            exception?.title ?? serie.title,

        category:
            exception?.category ?? serie.category,

        location:
            exception?.location ?? serie.location,

        notes:
            exception?.notes ?? serie.notes,

        frequency: serie.frequency,

        recurring: true,

        exception_id: exception?.id || null
    };
}

// Générer les occurrences sur une période

function genererOccurrencesRdv(
    series,
    exceptions,
    premierJour,
    dernierJour
) {

    const occurrences = [];

    const exceptionsParDate = new Map(
        exceptions.map(exception => [
            exception.series_id + "_" +
            exception.original_date,
            exception
        ])
    );

    const seriesParId = new Map(
        series.map(serie => [
            serie.id,
            serie
        ])
    );

    const occurrencesAjoutees = new Set();

    function ajouterOccurrence(
        serie,
        dateOriginale,
        exception
    ) {

        if (exception?.cancelled) return;

        if (
            !serieActiveCeJour(
                serie,
                dateOriginale
            )
        ) return;

        const rdv = construireOccurrenceRdv(
            serie,
            dateOriginale,
            exception
        );

        if (
            rdv.appointment_date < premierJour ||
            rdv.appointment_date > dernierJour
        ) return;

        if (occurrencesAjoutees.has(rdv.id)) return;

        occurrencesAjoutees.add(rdv.id);

        occurrences.push(rdv);
    }

    // Occurrences habituelles

    for (
        let jour = premierJour;
        jour <= dernierJour;
        jour = ajouterJoursPlanning(jour, 1)
    ) {

        series.forEach(serie => {

            if (!serieActiveCeJour(serie, jour)) {
                return;
            }

            const exception = exceptionsParDate.get(
                serie.id + "_" + jour
            );

            ajouterOccurrence(
                serie,
                jour,
                exception
            );
        });
    }

    // Rendez-vous déplacés depuis une autre période

    exceptions.forEach(exception => {

        if (
            exception.cancelled ||
            !exception.new_date ||
            exception.new_date < premierJour ||
            exception.new_date > dernierJour
        ) return;

        const serie = seriesParId.get(
            exception.series_id
        );

        if (!serie) return;

        ajouterOccurrence(
            serie,
            exception.original_date,
            exception
        );
    });

    return occurrences;
}

// Récupérer tous les rendez-vous d'une période

async function recupererRdvPeriode(
    premierJour,
    dernierJour
) {

    const session = await sessionActive();

    if (!session) {
        throw new Error("Session expirée");
    }

    const utilisateur = session.user.id;

    const [
        resultatSimples,
        resultatSeries,
        resultatExceptions
    ] = await Promise.all([

        db.from("appointments")
            .select("*")
            .eq("user_id", utilisateur)
            .gte("appointment_date", premierJour)
            .lte("appointment_date", dernierJour),

        db.from("appointment_series")
            .select("*")
            .eq("user_id", utilisateur),

        db.from("appointment_exceptions")
            .select("*")
            .eq("user_id", utilisateur)
            .or(
                "and(original_date.gte." +
                premierJour +
                ",original_date.lte." +
                dernierJour +
                "),and(new_date.gte." +
                premierJour +
                ",new_date.lte." +
                dernierJour +
                ")"
            )
    ]);

    if (resultatSimples.error) {
        throw resultatSimples.error;
    }

    if (resultatSeries.error) {
        throw resultatSeries.error;
    }

    if (resultatExceptions.error) {
        throw resultatExceptions.error;
    }

    const simples = resultatSimples.data || [];

    const series = resultatSeries.data || [];

    const exceptions = resultatExceptions.data || [];

    const occurrences = genererOccurrencesRdv(
        series,
        exceptions,
        premierJour,
        dernierJour
    );

    const rendezVous = [
        ...simples,
        ...occurrences
    ];

    // Trier par date puis par heure

    rendezVous.sort((a, b) => {

        const comparaisonDate =
            a.appointment_date.localeCompare(
                b.appointment_date
            );

        if (comparaisonDate !== 0) {
            return comparaisonDate;
        }

        return (
            a.appointment_time || "99:99"
        ).localeCompare(
            b.appointment_time || "99:99"
        );
    });

    return {
        rendezVous,
        series,
        exceptions
    };
}

// Nouveau chargement de l'agenda

const chargerAgendaSansRecurrence = chargerAgenda;

chargerAgenda = async function() {

    const numero = ++numeroChargementAgenda;

    const annee = moisAgenda.getFullYear();

    const mois = moisAgenda.getMonth();

    const premierJour = dateLocale(
        new Date(annee, mois, 1)
    );

    const dernierJour = dateLocale(
        new Date(annee, mois + 1, 0)
    );

    const message = document.getElementById(
        "message-agenda"
    );

    message.textContent = "Actualisation...";

    rendezVousAgenda = [];
    semainesAgenda = [];
    seriesAgenda = [];
    exceptionsAgenda = [];

    afficherAgenda();

    try {

        const session = await sessionActive();

        if (numero !== numeroChargementAgenda) {
            return;
        }

        if (!session) {

            message.textContent = "";

            return;
        }

        const [resultatRdv, resultatSemaines] =
            await Promise.all([

                recupererRdvPeriode(
                    premierJour,
                    dernierJour
                ),

                db.from("weeks")
                    .select("*")
                    .eq("user_id", session.user.id)
                    .gte(
                        "week_start",
                        debutSemaine(premierJour)
                    )
                    .lte(
                        "week_start",
                        debutSemaine(dernierJour)
                    )
            ]);

        if (numero !== numeroChargementAgenda) {
            return;
        }

        if (resultatSemaines.error) {
            throw resultatSemaines.error;
        }

        rendezVousAgenda = resultatRdv.rendezVous;

        seriesAgenda = resultatRdv.series;

        exceptionsAgenda = resultatRdv.exceptions;

        semainesAgenda = resultatSemaines.data || [];

        message.textContent = "";

        afficherAgenda();

    } catch (error) {

        if (numero !== numeroChargementAgenda) {
            return;
        }

        console.error(error);

        message.textContent =
            "Impossible de charger l'agenda. Réessaie.";
    }
};

// Remplacer l'ancien événement d'ouverture

const boutonOngletAgenda = document.querySelector(
    '[data-page="agenda"]'
);

boutonOngletAgenda.removeEventListener(
    "click",
    chargerAgendaSansRecurrence
);

boutonOngletAgenda.addEventListener(
    "click",
    chargerAgenda
);

// Indiquer visuellement les rendez-vous récurrents

const styleRecurrenceAgenda =
    document.createElement("style");

styleRecurrenceAgenda.textContent = `

    .indication-recurrence-rdv {
        font-size: 11px;
        margin-top: 6px;
        opacity: 0.8;
    }

`;

document.head.appendChild(styleRecurrenceAgenda);

const afficherDetailAgendaSansRecurrence =
    afficherDetailAgenda;

afficherDetailAgenda = function() {

    afficherDetailAgendaSansRecurrence();

    const frequences = {

        daily: "Tous les jours",

        weekly: "Toutes les semaines",

        biweekly: "Toutes les deux semaines",

        monthly: "Tous les mois"
    };

    document.querySelectorAll(
        "#liste-rdv-agenda .rdv-agenda"
    ).forEach(carte => {

        const rdv = rendezVousAgenda.find(
            element =>
                element.id === carte.dataset.rdvId
        );

        if (!rdv?.recurring) return;

        const indication =
            document.createElement("div");

        indication.className =
            "indication-recurrence-rdv";

        indication.textContent =
            "↻ " + frequences[rdv.frequency];

        carte.appendChild(indication);
    });
};

// Effacer les séries à la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        seriesAgenda = [];
        exceptionsAgenda = [];
    }
});

// Actualiser si l'agenda est déjà ouvert

if (
    pageAgenda.classList.contains("active") &&
    !document.getElementById("espace-application").hidden
) {

    chargerAgenda();
}

// MON ESSENTIEL
// Modification et suppression des rendez-vous simples

const styleActionsRdv = document.createElement("style");

styleActionsRdv.textContent = `

    .actions-rdv-agenda {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 6px;
    }

    .actions-rdv-agenda button {
        background: transparent;
        border: none;
        color: #65564A;
        font-size: 19px;
        padding: 5px 8px;
        border-radius: 6px;
        cursor: pointer;
    }

    .actions-rdv-agenda button:hover {
        background: rgba(255,255,255,0.5);
    }

    .actions-rdv-agenda button:disabled {
        opacity: 0.4;
    }

`;

document.head.appendChild(styleActionsRdv);


// Variables de modification

let rdvEnModification = null;
let suppressionRdvEnCours = false;


// Réinitialiser le formulaire lors d'un nouvel ajout

boutonAjouterRdv.addEventListener("click", () => {

    rdvEnModification = null;

    frequenceRdv.disabled = false;
});


// Ouvrir un rendez-vous existant

function modifierRdvSimple(rdv) {

    ouvrirRdv();

    rdvEnModification = rdv;

    document.getElementById("titre-formulaire-rdv")
        .textContent = "Modifier mon rendez-vous";

    document.getElementById("rdv-titre")
        .value = rdv.title;

    document.getElementById("rdv-date")
        .value = rdv.appointment_date;

    document.getElementById("rdv-heure")
        .value = rdv.appointment_time?.slice(0, 5) || "";

    document.getElementById("rdv-activite")
        .value = rdv.category || "";

    document.getElementById("rdv-lieu")
        .value = rdv.location || "";

    document.getElementById("rdv-notes")
        .value = rdv.notes || "";

    frequenceRdv.value = "none";

    frequenceRdv.disabled = true;

    actualiserOptionsRdv();
}


// Annuler la modification

document.getElementById("annuler-rdv")
    .addEventListener("click", () => {

        if (enregistrementRdvEnCours) return;

        rdvEnModification = null;

        frequenceRdv.disabled = false;
    });


// Enregistrer les modifications

formulaireRdv.addEventListener("submit", async event => {

    if (!rdvEnModification) return;

    event.preventDefault();

    event.stopImmediatePropagation();

    if (enregistrementRdvEnCours) return;

    const rdv = rdvEnModification;

    const bouton = document.getElementById(
        "enregistrer-rdv"
    );

    const annuler = document.getElementById(
        "annuler-rdv"
    );

    const message = document.getElementById(
        "message-formulaire-rdv"
    );

    const titre = document.getElementById(
        "rdv-titre"
    ).value.trim();

    const date = document.getElementById(
        "rdv-date"
    ).value;

    if (!titre || !date) {

        message.textContent =
            "Indique un intitulé et une date.";

        return;
    }

    const valeurs = {

        title: titre,

        appointment_date: date,

        appointment_time:
            document.getElementById("rdv-heure").value
            || null,

        category:
            document.getElementById("rdv-activite").value
            || null,

        location:
            document.getElementById("rdv-lieu")
                .value.trim(),

        notes:
            document.getElementById("rdv-notes")
                .value.trim(),

        updated_at: new Date().toISOString()
    };

    enregistrementRdvEnCours = true;

    bouton.disabled = true;
    annuler.disabled = true;

    bouton.textContent = "Enregistrement...";

    message.textContent = "";

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        const { error } = await db
            .from("appointments")
            .update(valeurs)
            .eq("id", rdv.id)
            .eq("user_id", session.user.id)
            .select("id")
            .single();

        if (error) throw error;

        fenetreRdv.hidden = true;

        formulaireRdv.reset();

        rdvEnModification = null;

        frequenceRdv.disabled = false;

        jourSelectionneAgenda = date;

        const nouvelleDate = new Date(
            date + "T12:00:00"
        );

        moisAgenda = new Date(
            nouvelleDate.getFullYear(),
            nouvelleDate.getMonth(),
            1
        );

        await chargerAgenda();

    } catch (error) {

        console.error(error);

        message.textContent =
            "Impossible de modifier le rendez-vous.";

    } finally {

        enregistrementRdvEnCours = false;

        bouton.disabled = false;
        annuler.disabled = false;

        bouton.textContent = "Enregistrer";
    }

}, true);


// Supprimer un rendez-vous simple

async function supprimerRdvSimple(rdv, bouton) {

    if (suppressionRdvEnCours) return;

    const confirmation = window.confirm(
        'Supprimer le rendez-vous "' +
        rdv.title +
        '" ?'
    );

    if (!confirmation) return;

    suppressionRdvEnCours = true;

    bouton.disabled = true;

    const message = document.getElementById(
        "message-agenda"
    );

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        const { error } = await db
            .from("appointments")
            .delete()
            .eq("id", rdv.id)
            .eq("user_id", session.user.id)
            .select("id")
            .single();

        if (error) throw error;

        await chargerAgenda();

    } catch (error) {

        console.error(error);

        message.textContent =
            "Impossible de supprimer le rendez-vous.";

    } finally {

        suppressionRdvEnCours = false;

        bouton.disabled = false;
    }
}


// Ajouter les boutons aux rendez-vous simples

function installerActionsRdv() {

    document.querySelectorAll(
        "#liste-rdv-agenda .rdv-agenda"
    ).forEach(carte => {

        if (
            carte.querySelector(".actions-rdv-agenda")
        ) return;

        const rdv = rendezVousAgenda.find(
            element =>
                element.id === carte.dataset.rdvId
        );

        if (!rdv || rdv.recurring) return;

        const actions = document.createElement("div");

        actions.className = "actions-rdv-agenda";

        const modifier = document.createElement("button");

        modifier.type = "button";
        modifier.textContent = "✎";
        modifier.title = "Modifier le rendez-vous";

        modifier.setAttribute(
            "aria-label",
            "Modifier " + rdv.title
        );

        modifier.addEventListener("click", () => {

            modifierRdvSimple(rdv);
        });

        const supprimer = document.createElement("button");

        supprimer.type = "button";
        supprimer.textContent = "🗑";
        supprimer.title = "Supprimer le rendez-vous";

        supprimer.setAttribute(
            "aria-label",
            "Supprimer " + rdv.title
        );

        supprimer.addEventListener("click", () => {

            supprimerRdvSimple(rdv, supprimer);
        });

        actions.append(modifier, supprimer);

        carte.appendChild(actions);
    });
}


// Intégrer les actions à l'affichage de l'agenda

const afficherDetailAgendaAvantActions =
    afficherDetailAgenda;

afficherDetailAgenda = function() {

    afficherDetailAgendaAvantActions();

    installerActionsRdv();
};


// Réinitialiser à la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        rdvEnModification = null;

        frequenceRdv.disabled = false;
    }
});

installerActionsRdv();

// MON ESSENTIEL
// Gestion des exceptions aux rendez-vous récurrents

let occurrenceRdvEnModification = null;

// Ouvrir le formulaire pour une occurrence

function modifierOccurrenceRdv(rdv) {

    if (enregistrementRdvEnCours) return;

    ouvrirRdv();

    rdvEnModification = null;
    occurrenceRdvEnModification = rdv;

    document.getElementById("titre-formulaire-rdv")
        .textContent = "Modifier ce rendez-vous";

    document.getElementById("rdv-titre")
        .value = rdv.title;

    document.getElementById("rdv-date")
        .value = rdv.appointment_date;

    document.getElementById("rdv-heure")
        .value = rdv.appointment_time?.slice(0, 5) || "";

    document.getElementById("rdv-activite")
        .value = rdv.category || "";

    document.getElementById("rdv-lieu")
        .value = rdv.location || "";

    document.getElementById("rdv-notes")
        .value = rdv.notes || "";

    frequenceRdv.value = "none";
    frequenceRdv.disabled = true;

    actualiserOptionsRdv();

    document.getElementById("message-formulaire-rdv")
        .textContent =
            "Seul ce rendez-vous sera modifié.";
}


// Réinitialiser lors d'un nouvel ajout

boutonAjouterRdv.addEventListener("click", () => {

    occurrenceRdvEnModification = null;
});

document.getElementById("annuler-rdv")
    .addEventListener("click", () => {

        if (enregistrementRdvEnCours) return;

        occurrenceRdvEnModification = null;

        frequenceRdv.disabled = false;
    });


// Enregistrer une exception

formulaireRdv.addEventListener("submit", async event => {

    if (!occurrenceRdvEnModification) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if (enregistrementRdvEnCours) return;

    const rdv = occurrenceRdvEnModification;

    const bouton = document.getElementById(
        "enregistrer-rdv"
    );

    const annuler = document.getElementById(
        "annuler-rdv"
    );

    const message = document.getElementById(
        "message-formulaire-rdv"
    );

    const titre = document.getElementById(
        "rdv-titre"
    ).value.trim();

    const date = document.getElementById(
        "rdv-date"
    ).value;

    if (!titre || !date) {

        message.textContent =
            "Indique un intitulé et une date.";

        return;
    }

    const valeurs = {

        series_id: rdv.series_id,

        original_date: rdv.original_date,

        cancelled: false,

        new_date: date,

        new_time:
            document.getElementById("rdv-heure").value
            || null,

        title: titre,

        category:
            document.getElementById("rdv-activite").value,

        location:
            document.getElementById("rdv-lieu")
                .value.trim(),

        notes:
            document.getElementById("rdv-notes")
                .value.trim(),

        updated_at: new Date().toISOString()
    };

    enregistrementRdvEnCours = true;

    bouton.disabled = true;
    annuler.disabled = true;

    bouton.textContent = "Enregistrement...";
    message.textContent = "";

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        const { error } = await db
            .from("appointment_exceptions")
            .upsert({

                ...valeurs,

                user_id: session.user.id

            }, {

                onConflict: "series_id,original_date"

            })
            .select("id")
            .single();

        if (error) throw error;

        fenetreRdv.hidden = true;

        formulaireRdv.reset();

        occurrenceRdvEnModification = null;

        frequenceRdv.disabled = false;

        jourSelectionneAgenda = date;

        const nouvelleDate = new Date(
            date + "T12:00:00"
        );

        moisAgenda = new Date(
            nouvelleDate.getFullYear(),
            nouvelleDate.getMonth(),
            1
        );

        await chargerAgenda();

    } catch (error) {

        console.error(error);

        message.textContent =
            "Impossible de modifier ce rendez-vous.";

    } finally {

        enregistrementRdvEnCours = false;

        bouton.disabled = false;
        annuler.disabled = false;

        bouton.textContent = "Enregistrer";
    }

}, true);


// Annuler une seule occurrence

async function supprimerOccurrenceRdv(rdv, bouton) {

    if (suppressionRdvEnCours) return;

    const confirmation = window.confirm(

        'Supprimer uniquement le rendez-vous "' +

        rdv.title +

        '" du ' +

        new Date(
            rdv.appointment_date + "T12:00:00"
        ).toLocaleDateString("fr-FR") +

        " ?\n\nLes autres rendez-vous seront conservés."
    );

    if (!confirmation) return;

    suppressionRdvEnCours = true;

    bouton.disabled = true;

    const message = document.getElementById(
        "message-agenda"
    );

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        const { error } = await db
            .from("appointment_exceptions")
            .upsert({

                user_id: session.user.id,

                series_id: rdv.series_id,

                original_date: rdv.original_date,

                cancelled: true,

                updated_at: new Date().toISOString()

            }, {

                onConflict: "series_id,original_date"

            })
            .select("id")
            .single();

        if (error) throw error;

        await chargerAgenda();

    } catch (error) {

        console.error(error);

        message.textContent =
            "Impossible d'annuler ce rendez-vous.";

    } finally {

        suppressionRdvEnCours = false;

        bouton.disabled = false;
    }
}


// Ajouter les boutons aux rendez-vous récurrents

function installerActionsOccurrencesRdv() {

    document.querySelectorAll(
        "#liste-rdv-agenda .rdv-agenda"
    ).forEach(carte => {

        if (
            carte.querySelector(".actions-rdv-agenda")
        ) return;

        const rdv = rendezVousAgenda.find(
            element =>
                element.id === carte.dataset.rdvId
        );

        if (!rdv?.recurring) return;

        const actions = document.createElement("div");

        actions.className = "actions-rdv-agenda";

        const modifier = document.createElement("button");

        modifier.type = "button";
        modifier.textContent = "✎";
        modifier.title = "Modifier ce rendez-vous";

        modifier.setAttribute(
            "aria-label",
            "Modifier " + rdv.title
        );

        modifier.addEventListener("click", () => {

            modifierOccurrenceRdv(rdv);
        });

        const supprimer = document.createElement("button");

        supprimer.type = "button";
        supprimer.textContent = "🗑";
        supprimer.title = "Annuler ce rendez-vous";

        supprimer.setAttribute(
            "aria-label",
            "Annuler " + rdv.title
        );

        supprimer.addEventListener("click", () => {

            supprimerOccurrenceRdv(rdv, supprimer);
        });

        actions.append(modifier, supprimer);

        carte.appendChild(actions);
    });
}


// Intégrer les actions à l'affichage

const afficherDetailAgendaAvantOccurrences =
    afficherDetailAgenda;

afficherDetailAgenda = function() {

    afficherDetailAgendaAvantOccurrences();

    installerActionsOccurrencesRdv();
};


// Réinitialiser à la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        occurrenceRdvEnModification = null;

        frequenceRdv.disabled = false;
    }
});

installerActionsOccurrencesRdv();

// MON ESSENTIEL
// Choix de la portée des modifications

const stylePorteeRdv = document.createElement("style");

stylePorteeRdv.textContent = `

    .choix-portee-rdv {
        display: flex;
        align-items: center;
        gap: 10px;
        background: white;
        border: 1px solid #E8DED0;
        border-radius: 9px;
        padding: 14px;
        margin-bottom: 10px;
        cursor: pointer;
        font-size: 14px;
    }

    .choix-portee-rdv input {
        width: auto;
        margin: 0;
        accent-color: #65564A;
    }

    .choix-portee-rdv span {
        flex: 1;
    }

    .description-portee-rdv {
        font-size: 14px;
        color: #89796B;
        margin-bottom: 20px;
    }

`;

document.head.appendChild(stylePorteeRdv);


// Création de la fenêtre de choix

const fenetrePorteeRdv =
    document.createElement("div");

fenetrePorteeRdv.className = "fenetre-rdv";
fenetrePorteeRdv.hidden = true;

fenetrePorteeRdv.innerHTML = `

    <form id="formulaire-portee-rdv"
          class="formulaire-rdv">

        <h2 id="titre-portee-rdv">
            Rendez-vous récurrent
        </h2>

        <p class="description-portee-rdv"
           id="description-portee-rdv">
            Quels rendez-vous sont concernés ?
        </p>

        <label class="choix-portee-rdv">

            <input type="radio"
                   name="portee-rdv"
                   value="unique"
                   checked>

            <span>
                Uniquement ce rendez-vous
            </span>

        </label>

        <label class="choix-portee-rdv">

            <input type="radio"
                   name="portee-rdv"
                   value="suivants">

            <span>
                Ce rendez-vous et les suivants
            </span>

        </label>

        <label class="choix-portee-rdv">

            <input type="radio"
                   name="portee-rdv"
                   value="tous">

            <span>
                Toute la série
            </span>

        </label>

        <p id="message-portee-rdv"
           class="message-formulaire-rdv"
           role="status"></p>

        <div class="actions-formulaire-rdv">

            <button type="button"
                    id="annuler-portee-rdv"
                    class="annuler-rdv">
                Annuler
            </button>

            <button type="submit"
                    id="continuer-portee-rdv"
                    class="enregistrer-rdv">
                Continuer
            </button>

        </div>

    </form>

`;

document.body.appendChild(fenetrePorteeRdv);


// Variables de la fenêtre

const formulairePorteeRdv =
    document.getElementById("formulaire-portee-rdv");

let choixRdvActif = null;


// Ouvrir la fenêtre

function ouvrirChoixPorteeRdv(rdv, action, bouton) {

    if (
        enregistrementRdvEnCours ||
        suppressionRdvEnCours
    ) return;

    formulairePorteeRdv.reset();

    choixRdvActif = {
        rdv,
        action,
        bouton
    };

    document.getElementById("titre-portee-rdv")
        .textContent =
            action === "modifier"
                ? "Modifier un rendez-vous"
                : "Supprimer un rendez-vous";

    document.getElementById("description-portee-rdv")
        .textContent =
            rdv.title +
            " — Quels rendez-vous sont concernés ?";

    document.getElementById("message-portee-rdv")
        .textContent = "";

    fenetrePorteeRdv.hidden = false;
}


// Fermer la fenêtre

function fermerChoixPorteeRdv() {

    fenetrePorteeRdv.hidden = true;

    choixRdvActif = null;

    formulairePorteeRdv.reset();
}

document.getElementById("annuler-portee-rdv")
    .addEventListener(
        "click",
        fermerChoixPorteeRdv
    );


// Conserver les fonctions déjà validées

const modifierOccurrenceRdvOriginal =
    modifierOccurrenceRdv;

const supprimerOccurrenceRdvOriginal =
    supprimerOccurrenceRdv;


// Rediriger les boutons vers la fenêtre de choix

modifierOccurrenceRdv = function(rdv) {

    ouvrirChoixPorteeRdv(
        rdv,
        "modifier",
        null
    );
};

supprimerOccurrenceRdv = function(rdv, bouton) {

    ouvrirChoixPorteeRdv(
        rdv,
        "supprimer",
        bouton
    );
};


// Traiter le choix

formulairePorteeRdv.addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        if (!choixRdvActif) return;

        const portee =
            formulairePorteeRdv.querySelector(
                'input[name="portee-rdv"]:checked'
            ).value;

        const {
            rdv,
            action,
            bouton
        } = choixRdvActif;

        // Modification ou suppression ponctuelle

        if (portee === "unique") {

            fermerChoixPorteeRdv();

            if (action === "modifier") {

                modifierOccurrenceRdvOriginal(rdv);

            } else {

                await supprimerOccurrenceRdvOriginal(
                    rdv,
                    bouton
                );
            }

            return;
        }

        // Les autres possibilités seront
        // activées à la prochaine étape.

        document.getElementById("message-portee-rdv")
            .textContent =
                "Cette option sera disponible à la prochaine étape.";

    }
);


// Fermer la fenêtre à la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        fermerChoixPorteeRdv();
    }
});

// MON ESSENTIEL
// Suppression des séries de rendez-vous

async function supprimerSerieRdv(rdv, portee) {

    if (suppressionRdvEnCours) return;

    const dateAffichee = new Date(
        rdv.appointment_date + "T12:00:00"
    ).toLocaleDateString("fr-FR");

    const messageConfirmation =
        portee === "tous"

        ? 'Supprimer toute la série "' +
          rdv.title +
          '" ?\n\nTous les rendez-vous, même passés, seront supprimés définitivement.'

        : 'Supprimer le rendez-vous du ' +
          dateAffichee +
          ' et tous les suivants ?\n\nLes rendez-vous précédents seront conservés.';

    if (!window.confirm(messageConfirmation)) {
        return;
    }

    suppressionRdvEnCours = true;

    const bouton = document.getElementById(
        "continuer-portee-rdv"
    );

    const annuler = document.getElementById(
        "annuler-portee-rdv"
    );

    const message = document.getElementById(
        "message-portee-rdv"
    );

    bouton.disabled = true;
    annuler.disabled = true;

    bouton.textContent = "Suppression...";
    message.textContent = "";

    try {

        const session = await sessionActive();

        if (!session) {
            throw new Error("Session expirée");
        }

        const { error } = await db.rpc(
            "supprimer_serie_rdv",
            {

                p_series_id: rdv.series_id,

                p_date: rdv.original_date,

                p_portee: portee

            }
        );

        if (error) throw error;

        fermerChoixPorteeRdv();

        await chargerAgenda();

        document.getElementById("message-agenda")
            .textContent =
                portee === "tous"

                ? "La série a été supprimée."

                : "Ce rendez-vous et les suivants ont été supprimés.";

    } catch (error) {

        console.error(error);

        message.textContent =
            "Impossible de supprimer les rendez-vous. Réessaie.";

    } finally {

        suppressionRdvEnCours = false;

        bouton.disabled = false;
        annuler.disabled = false;

        bouton.textContent = "Continuer";
    }
}


// Activer les nouvelles options de suppression

formulairePorteeRdv.addEventListener(
    "submit",
    async event => {

        if (!choixRdvActif) return;

        const portee =
            formulairePorteeRdv.querySelector(
                'input[name="portee-rdv"]:checked'
            ).value;

        const { rdv, action } = choixRdvActif;

        if (
            action !== "supprimer" ||
            portee === "unique"
        ) return;

        event.preventDefault();

        event.stopImmediatePropagation();

        await supprimerSerieRdv(rdv, portee);

    },
    true
);

// MON ESSENTIEL
// Modification des séries de rendez-vous

let serieRdvEnModification = null;


// Préserver le jour de référence des répétitions

serieActiveCeJour = function(serie, jour) {

    if (jour < serie.start_date) return false;

    if (
        serie.end_date &&
        jour > serie.end_date
    ) return false;

    const ancre =
        serie.recurrence_anchor ||
        serie.start_date;

    const difference =
        differenceJoursRdv(ancre, jour);

    switch (serie.frequency) {

        case "daily":

            return true;

        case "weekly":

            return difference % 7 === 0;

        case "biweekly":

            return difference % 14 === 0;

        case "monthly": {

            const debut = new Date(
                ancre + "T12:00:00"
            );

            const date = new Date(
                jour + "T12:00:00"
            );

            const dernierJourDuMois = new Date(
                date.getFullYear(),
                date.getMonth() + 1,
                0
            ).getDate();

            return date.getDate() === Math.min(
                debut.getDate(),
                dernierJourDuMois
            );
        }

        default:

            return false;
    }
};


// Ouvrir le formulaire de modification

function modifierSerieRdv(rdv, portee) {

    const serie = seriesAgenda.find(
        element => element.id === rdv.series_id
    );

    if (!serie) {

        document.getElementById("message-agenda")
            .textContent = "Série introuvable.";

        return;
    }

    ouvrirRdv();

    rdvEnModification = null;
    occurrenceRdvEnModification = null;

    serieRdvEnModification = {
        rdv,
        serie,
        portee
    };

    document.getElementById("titre-formulaire-rdv")
        .textContent =
            portee === "tous"
                ? "Modifier toute la série"
                : "Modifier ce rendez-vous et les suivants";

    document.getElementById("rdv-titre")
        .value = serie.title;

    document.getElementById("rdv-date")
        .value = rdv.original_date;

    document.getElementById("rdv-heure")
        .value =
            serie.appointment_time?.slice(0, 5) || "";

    document.getElementById("rdv-activite")
        .value = serie.category || "";

    document.getElementById("rdv-lieu")
        .value = serie.location || "";

    document.getElementById("rdv-notes")
        .value = serie.notes || "";

    frequenceRdv.disabled = false;

    frequenceRdv.value = serie.frequency;

    typeFinRdv.value =
        serie.end_date ? "date" : "never";

    dateFinRdv.value = serie.end_date || "";

    actualiserOptionsRdv();

    document.getElementById("message-formulaire-rdv")
        .textContent =
            portee === "tous"

            ? "Les rendez-vous passés seront également concernés."

            : "Les rendez-vous précédents seront conservés.";
}


// Réinitialiser le formulaire

boutonAjouterRdv.addEventListener("click", () => {

    serieRdvEnModification = null;
});

document.getElementById("annuler-rdv")
    .addEventListener("click", () => {

        if (enregistrementRdvEnCours) return;

        serieRdvEnModification = null;

        frequenceRdv.disabled = false;
    });


// Activer les choix de modification multiple

formulairePorteeRdv.addEventListener(
    "submit",
    event => {

        if (!choixRdvActif) return;

        const portee =
            formulairePorteeRdv.querySelector(
                'input[name="portee-rdv"]:checked'
            ).value;

        const { rdv, action } = choixRdvActif;

        if (
            action !== "modifier" ||
            portee === "unique"
        ) return;

        event.preventDefault();

        event.stopImmediatePropagation();

        fermerChoixPorteeRdv();

        modifierSerieRdv(rdv, portee);

    },
    true
);


// Enregistrer la modification de la série

formulaireRdv.addEventListener(
    "submit",
    async event => {

        if (!serieRdvEnModification) return;

        event.preventDefault();

        event.stopImmediatePropagation();

        if (enregistrementRdvEnCours) return;

        const {
            rdv,
            serie,
            portee
        } = serieRdvEnModification;

        const bouton = document.getElementById(
            "enregistrer-rdv"
        );

        const annuler = document.getElementById(
            "annuler-rdv"
        );

        const message = document.getElementById(
            "message-formulaire-rdv"
        );

        const titre = document.getElementById(
            "rdv-titre"
        ).value.trim();

        const date = document.getElementById(
            "rdv-date"
        ).value;

        const frequence = frequenceRdv.value;

        const fin =
            typeFinRdv.value === "date"
                ? dateFinRdv.value
                : null;


        // Vérifier les informations

        if (!titre || !date) {

            message.textContent =
                "Indique un intitulé et une date.";

            return;
        }

        if (frequence === "none") {

            message.textContent =
                "Choisis une fréquence de répétition.";

            return;
        }

        if (
            portee === "suivants" &&
            date < rdv.original_date
        ) {

            message.textContent =
                "Choisis une date identique ou postérieure à la date d'origine.";

            return;
        }

        if (
            typeFinRdv.value === "date" &&
            (!fin || fin < date)
        ) {

            message.textContent =
                "Vérifie la date de fin de répétition.";

            return;
        }


        // Avertir en cas de changement du calendrier

        const changementCalendrier =
            date !== rdv.original_date ||
            frequence !== serie.frequency;

        let confirmation =
            portee === "tous"

            ? "Modifier toute la série, y compris les rendez-vous passés ?"

            : "Modifier ce rendez-vous et tous les suivants ?";

        if (changementCalendrier) {

            confirmation +=
                "\n\nLe changement de date ou de fréquence réinitialisera les exceptions individuelles de la partie modifiée.";
        }

        if (!window.confirm(confirmation)) return;


        // Enregistrer dans Supabase

        enregistrementRdvEnCours = true;

        bouton.disabled = true;
        annuler.disabled = true;

        bouton.textContent = "Enregistrement...";

        message.textContent = "";

        try {

            const session = await sessionActive();

            if (!session) {

                throw new Error("Session expirée");
            }

            const { error } = await db.rpc(

                "modifier_serie_rdv",

                {

                    p_series_id: serie.id,

                    p_date_originale: rdv.original_date,

                    p_portee: portee,

                    p_titre: titre,

                    p_nouvelle_date: date,

                    p_heure:
                        document.getElementById(
                            "rdv-heure"
                        ).value || null,

                    p_categorie:
                        document.getElementById(
                            "rdv-activite"
                        ).value || null,

                    p_lieu:
                        document.getElementById(
                            "rdv-lieu"
                        ).value.trim(),

                    p_notes:
                        document.getElementById(
                            "rdv-notes"
                        ).value.trim(),

                    p_frequence: frequence,

                    p_date_fin: fin

                }
            );

            if (error) throw error;

            fenetreRdv.hidden = true;

            formulaireRdv.reset();

            serieRdvEnModification = null;

            frequenceRdv.disabled = false;

            jourSelectionneAgenda = date;

            const nouvelleDate = new Date(
                date + "T12:00:00"
            );

            moisAgenda = new Date(
                nouvelleDate.getFullYear(),
                nouvelleDate.getMonth(),
                1
            );

            await chargerAgenda();

            document.getElementById("message-agenda")
                .textContent =
                    "Les rendez-vous ont été modifiés.";

        } catch (error) {

            console.error(error);

            message.textContent =
                "Impossible de modifier la série. Réessaie.";

        } finally {

            enregistrementRdvEnCours = false;

            bouton.disabled = false;
            annuler.disabled = false;

            bouton.textContent = "Enregistrer";
        }

    },
    true
);


// Réinitialiser à la déconnexion

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        serieRdvEnModification = null;

        frequenceRdv.disabled = false;
    }
});

// MON ESSENTIEL
// Gestion des types de semaines

const typesSemaines = {

    "Maison & réseaux": "house",

    "Tournage": "video",

    "Maison & préparation vidéo": "clipboard",

    "Congés": "sun",

    "Autre": "calendar",

    "À définir": "help"
};


// Pictogrammes

const pictogrammesSemaines = {

    house: '<path d="M3 10L12 3L21 10V21H15V14H9V21H3Z"/>',

    video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="M16 10L22 6V18L16 14"/>',

    clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 11H15M9 15H15M9 19H13"/>',

    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M5 19L7 17M17 7L19 5"/>',

    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2V8M17 2V8M3 10H21M7 14H9M12 14H14M7 17H9"/>',

    help: '<circle cx="12" cy="12" r="10"/><path d="M9 8C9 4 16 4 16 8C16 11 12 11 12 14M12 17H12.01"/>'
};


function iconeTypeSemaine(type) {

    const nom =
        typesSemaines[type] || "help";

    return `
        <svg width="36"
             height="36"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${pictogrammesSemaines[nom]}

        </svg>
    `;
}


// Présentation des bandeaux

const styleTypesSemaines =
    document.createElement("style");

styleTypesSemaines.textContent = `

    .bandeau-type-semaine {

        display: flex;
        align-items: center;
        gap: 18px;
        padding: 18px;
        border-radius: 12px;
        background: #343231;
        color: #FFFFFF;
        text-align: left;
        margin: 15px 0;
    }

    .bandeau-type-semaine.non-definie {

        background: #E8DED0;
        color: #65564A;
    }

    .icone-type-semaine {

        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 42px;
    }

    .contenu-type-semaine {

        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .label-type-semaine {

        font-size: 10px;
        letter-spacing: 1.8px;
        opacity: 0.75;
        margin-bottom: 5px;
    }

    .titre-type-semaine {

        font-size: 19px;
        font-weight: 500;
    }

    .precision-type-semaine {

        font-size: 13px;
        opacity: 0.85;
        margin-top: 5px;
        white-space: pre-wrap;
    }

    .modifier-type-semaine {

        border: none;
        background: transparent;
        color: inherit;
        font-size: 23px;
        cursor: pointer;
        padding: 8px;
    }

    .formulaire-rdv select,
    .formulaire-rdv textarea {

        width: 100%;
        box-sizing: border-box;
        border: 1px solid #E8DED0;
        border-radius: 9px;
        padding: 12px;
        background: #FAF8F3;
        color: #65564A;
        font-family: inherit;
        font-size: 16px;
        margin-bottom: 18px;
    }

`;

document.head.appendChild(styleTypesSemaines);


// Créer un bandeau réutilisable

function afficherBandeauSemaine(
    conteneur,
    semaine,
    action = null
) {

    const type =
        semaine?.week_type || "À définir";

    const precision =
        semaine?.notes || "";

    conteneur.replaceChildren();

    conteneur.classList.add(
        "bandeau-type-semaine"
    );

    conteneur.classList.toggle(
        "non-definie",
        type === "À définir"
    );

    const icone = document.createElement("div");

    icone.className = "icone-type-semaine";

    icone.innerHTML = iconeTypeSemaine(type);

    const contenu = document.createElement("div");

    contenu.className = "contenu-type-semaine";

    const label = document.createElement("div");

    label.className = "label-type-semaine";
    label.textContent = "MA SEMAINE";

    const titre = document.createElement("div");

    titre.className = "titre-type-semaine";
    titre.textContent = type;

    contenu.append(label, titre);

    if (precision) {

        const detail = document.createElement("div");

        detail.className = "precision-type-semaine";

        detail.textContent = precision;

        contenu.appendChild(detail);
    }

    conteneur.append(icone, contenu);

    if (action) {

        const bouton = document.createElement("button");

        bouton.type = "button";

        bouton.className = "modifier-type-semaine";

        bouton.textContent = "✎";

        bouton.title = "Modifier le type de semaine";

        bouton.setAttribute(
            "aria-label",
            "Modifier le type de semaine"
        );

        bouton.addEventListener("click", action);

        conteneur.appendChild(bouton);
    }
}


// Créer la fenêtre de modification

const fenetreTypeSemaine =
    document.createElement("div");

fenetreTypeSemaine.className = "fenetre-rdv";

fenetreTypeSemaine.hidden = true;

fenetreTypeSemaine.innerHTML = `

    <form id="formulaire-type-semaine"
          class="formulaire-rdv">

        <h2>Ma semaine</h2>

        <p id="periode-type-semaine"
           class="description-portee-rdv"></p>

        <label for="choix-type-semaine">
            Type de semaine
        </label>

        <select id="choix-type-semaine">

            ${Object.keys(typesSemaines).map(
                type =>
                    '<option value="' +
                    type +
                    '">' +
                    type +
                    '</option>'
            ).join("")}

        </select>

        <label for="precision-semaine">
            Précision facultative
        </label>

        <textarea id="precision-semaine"
                  rows="3"
                  placeholder="Une précision sur ma semaine..."></textarea>

        <p id="message-type-semaine"
           class="message-formulaire-rdv"
           role="status"></p>

        <div class="actions-formulaire-rdv">

            <button type="button"
                    id="annuler-type-semaine"
                    class="annuler-rdv">
                Annuler
            </button>

            <button type="submit"
                    id="enregistrer-type-semaine"
                    class="enregistrer-rdv">
                Enregistrer
            </button>

        </div>

    </form>

`;

document.body.appendChild(fenetreTypeSemaine);


let semaineEnModification = null;

let enregistrementSemaineEnCours = false;


// Ouvrir la fenêtre

function ouvrirTypeSemaine(lundi) {

    if (enregistrementSemaineEnCours) return;

    semaineEnModification = lundi;

    const semaine = semainesAgenda.find(
        element => element.week_start === lundi
    );

    const dimanche = ajouterJoursPlanning(lundi, 6);

    const formatDate = date =>
        new Date(date + "T12:00:00")
            .toLocaleDateString("fr-FR", {

                day: "numeric",
                month: "long",
                year: "numeric"
            });

    document.getElementById("periode-type-semaine")
        .textContent =
            "Du " +
            formatDate(lundi) +
            " au " +
            formatDate(dimanche);

    document.getElementById("choix-type-semaine")
        .value = semaine?.week_type || "À définir";

    document.getElementById("precision-semaine")
        .value = semaine?.notes || "";

    document.getElementById("message-type-semaine")
        .textContent = "";

    fenetreTypeSemaine.hidden = false;
}


// Fermer la fenêtre

document.getElementById("annuler-type-semaine")
    .addEventListener("click", () => {

        if (enregistrementSemaineEnCours) return;

        fenetreTypeSemaine.hidden = true;

        semaineEnModification = null;
    });


// Enregistrer dans Supabase

document.getElementById("formulaire-type-semaine")
    .addEventListener("submit", async event => {

        event.preventDefault();

        if (
            enregistrementSemaineEnCours ||
            !semaineEnModification
        ) return;

        const lundi = semaineEnModification;

        const type = document.getElementById(
            "choix-type-semaine"
        ).value;

        const precision = document.getElementById(
            "precision-semaine"
        ).value.trim();

        const bouton = document.getElementById(
            "enregistrer-type-semaine"
        );

        const annuler = document.getElementById(
            "annuler-type-semaine"
        );

        const message = document.getElementById(
            "message-type-semaine"
        );

        enregistrementSemaineEnCours = true;

        bouton.disabled = true;
        annuler.disabled = true;

        bouton.textContent = "Enregistrement...";

        message.textContent = "";

        try {

            const session = await sessionActive();

            if (!session) {
                throw new Error("Session expirée");
            }

            const { error } = await db
                .from("weeks")
                .upsert({

                    user_id: session.user.id,

                    week_start: lundi,

                    week_type: type,

                    notes: precision,

                    updated_at: new Date().toISOString()

                }, {

                    onConflict: "user_id,week_start"

                })
                .select("id")
                .single();

            if (error) throw error;

            fenetreTypeSemaine.hidden = true;

            semaineEnModification = null;

            await chargerAgenda();

        } catch (error) {

            console.error(error);

            message.textContent =
                "Impossible d'enregistrer la semaine.";

        } finally {

            enregistrementSemaineEnCours = false;

            bouton.disabled = false;
            annuler.disabled = false;

            bouton.textContent = "Enregistrer";
        }
    });


// Intégrer le bandeau dans l'agenda

const ancienBandeauAgenda =
    document.querySelector("#agenda .semaine-agenda");

const nouveauBandeauAgenda =
    document.createElement("div");

ancienBandeauAgenda.after(nouveauBandeauAgenda);

ancienBandeauAgenda.hidden = true;


function actualiserTypeSemaineAgenda() {

    const lundi = debutSemaine(
        jourSelectionneAgenda
    );

    const semaine = semainesAgenda.find(
        element => element.week_start === lundi
    );

    afficherBandeauSemaine(

        nouveauBandeauAgenda,

        semaine,

        () => ouvrirTypeSemaine(lundi)
    );
}


const afficherDetailAvantTypeSemaine =
    afficherDetailAgenda;

afficherDetailAgenda = function() {

    afficherDetailAvantTypeSemaine();

    actualiserTypeSemaineAgenda();
};


db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        fenetreTypeSemaine.hidden = true;

        semaineEnModification = null;
    }
});

actualiserTypeSemaineAgenda();
