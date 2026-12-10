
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
