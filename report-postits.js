
// ==================================================
// MON ESSENTIEL — REPORT DES POST-IT
// ==================================================

let contexteReportPostit = null;
let reportPostitEnCours = false;


// PRESENTATION

const styleReportPostit = document.createElement("style");

styleReportPostit.textContent = `

    .bouton-report-postit {

        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        width: 100%;
        padding: 12px;
        margin: 0 0 12px;
        border: 1px solid #B4A293;
        border-radius: 9px;
        background: transparent;
        color: #65564A;
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        box-sizing: border-box;
    }

    .bouton-report-postit:hover {

        background: #E8DED0;
    }

    .fenetre-report-postit {

        z-index: 1200;
    }

    .apercu-report-postit {

        padding: 14px;
        border-radius: 9px;
        margin-bottom: 20px;
        overflow-wrap: anywhere;
        color: #65564A;
    }

    .activite-report-postit {

        font-size: 12px;
        margin-bottom: 5px;
        opacity: 0.8;
    }

    .titre-report-postit {

        font-size: 16px;
        font-weight: 500;
    }

    .choix-report-postit {

        display: flex;
        align-items: center;
        gap: 10px;
        padding: 11px 8px;
        margin-bottom: 5px;
        border-radius: 8px;
        font-size: 14px;
        color: #65564A;
        cursor: pointer;
        line-height: 1.5;
    }

    .choix-report-postit:has(input:checked) {

        background: #E8DED0;
    }

    .choix-report-postit input {

        width: 17px;
        height: 17px;
        margin: 0;
        flex-shrink: 0;
        accent-color: #65564A;
    }

    .precision-report-postit {

        background: #F0EAE1;
        border-radius: 8px;
        padding: 12px;
        margin: 12px 0;
        color: #65564A;
        font-size: 13px;
        line-height: 1.6;
    }

    .date-report-postit {

        margin-top: 15px;
    }

`;

document.head.appendChild(styleReportPostit);


// BOUTON DANS LE FORMULAIRE DE POST-IT

const boutonReportPostit =
    document.createElement("button");

boutonReportPostit.type = "button";

boutonReportPostit.className =
    "bouton-report-postit";

boutonReportPostit.hidden = true;

boutonReportPostit.innerHTML = `

    <svg width="20"
         height="20"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.5"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">

        <rect x="3" y="5" width="18"
              height="16" rx="2"/>

        <path d="M7 3V7M17 3V7M3 10H21"/>
        <path d="M8 15H16M13 12L16 15L13 18"/>

    </svg>

    Reporter mon Post-it

`;

formulairePostit.querySelector(

    ".actions-formulaire"

).before(boutonReportPostit);


// Afficher le bouton pour les Post-it existants

const ouvrirPostitAvantReport = ouvrirPostit;

ouvrirPostit = function(tache = null) {

    ouvrirPostitAvantReport(tache);

    boutonReportPostit.hidden = !tache;

};


// CREATION DE LA FENETRE DE REPORT

const fenetreReportPostit =
    document.createElement("div");

fenetreReportPostit.className =
    "fenetre-postit fenetre-report-postit";

fenetreReportPostit.hidden = true;

fenetreReportPostit.innerHTML = `

    <form id="formulaire-report-postit"
          class="formulaire-postit">

        <h2>Reporter mon Post-it</h2>

        <div id="apercu-report-postit"
             class="apercu-report-postit">

            <div id="activite-report-postit"
                 class="activite-report-postit">
            </div>

            <div id="titre-report-postit"
                 class="titre-report-postit">
            </div>

        </div>

        <p style="font-size:14px;color:#65564A">

            Quand souhaites-tu reporter cette tâche ?

        </p>

        <label class="choix-report-postit">

            <input type="radio"
                   name="destination-report"
                   value="demain"
                   checked>

            Demain

        </label>

        <label class="choix-report-postit">

            <input type="radio"
                   name="destination-report"
                   value="reserve">

            Dans la réserve de la semaine actuelle

        </label>

        <label class="choix-report-postit">

            <input type="radio"
                   name="destination-report"
                   value="suivante">

            Dans la réserve de la semaine prochaine

        </label>

        <label class="choix-report-postit">

            <input type="radio"
                   name="destination-report"
                   value="type">

            À la prochaine semaine du même type

        </label>

        <label class="choix-report-postit">

            <input type="radio"
                   name="destination-report"
                   value="date">

            À une date précise

        </label>

        <label class="choix-report-postit">

            <input type="radio"
                   name="destination-report"
                   value="semaine">

            Dans une semaine de mon choix

        </label>

        <div id="zone-date-report"
             class="date-report-postit"
             hidden>

            <label id="label-date-report"
                   for="date-report-postit">

                Choisir une date

            </label>

            <input type="date"
                   id="date-report-postit">

        </div>

        <div id="precision-report-postit"
             class="precision-report-postit"
             role="status">

        </div>

        <p id="message-report-postit"
           class="message-postit"
           role="alert">

        </p>

        <div class="actions-formulaire">

            <button type="button"
                    id="annuler-report-postit"
                    class="annuler-postit">

                Annuler

            </button>

            <button type="submit"
                    id="valider-report-postit"
                    class="enregistrer-postit">

                Reporter

            </button>

        </div>

    </form>

`;

document.body.appendChild(fenetreReportPostit);


const formulaireReportPostit =
    document.getElementById("formulaire-report-postit");

const champDateReportPostit =
    document.getElementById("date-report-postit");

const precisionReportPostit =
    document.getElementById("precision-report-postit");

const messageReportPostit =
    document.getElementById("message-report-postit");

const validerReportPostit =
    document.getElementById("valider-report-postit");

const annulerReportPostit =
    document.getElementById("annuler-report-postit");


// OUTILS DE DATE

function dateLisibleReport(date) {

    return new Date(date + "T12:00:00")

        .toLocaleDateString("fr-FR", {

            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"

        });

}


function semaineLisibleReport(lundi) {

    return "Semaine du " +

        formaterDatePlanning(lundi) +

        " au " +

        formaterDatePlanning(

            ajouterJoursPlanning(lundi, 6)

        );

}


function choixActuelReport() {

    return formulaireReportPostit.querySelector(

        'input[name="destination-report"]:checked'

    )?.value || "demain";

}


// RECHERCHER LA PROCHAINE SEMAINE DU MEME TYPE

async function rechercherSemaineMemeType(tache) {

    const session = await sessionActive();

    if (!session) {

        throw new Error("Session indisponible");

    }

    const semaineOrigine =

        tache.week_start ||

        debutSemaine(tache.task_date || dateLocale());


    const origine = await db

        .from("weeks")

        .select("week_type")

        .eq("user_id", session.user.id)

        .eq("week_start", semaineOrigine)

        .maybeSingle();


    if (origine.error) throw origine.error;


    const type = origine.data?.week_type;


    if (!type || type === "À définir") {

        return {

            semaine: null,

            message:

                "Le type de la semaine d'origine " +
                "n'est pas encore défini dans ton agenda."

        };

    }


    const semaineActuelle =
        debutSemaine(dateLocale());


    const limite = semaineOrigine > semaineActuelle

        ? semaineOrigine

        : semaineActuelle;


    const prochaine = await db

        .from("weeks")

        .select("week_start")

        .eq("user_id", session.user.id)

        .eq("week_type", type)

        .gt("week_start", limite)

        .order("week_start", { ascending: true })

        .limit(1)

        .maybeSingle();


    if (prochaine.error) throw prochaine.error;


    return {

        semaine: prochaine.data?.week_start || null,

        message: prochaine.data

            ? type + " — " +

              semaineLisibleReport(

                  prochaine.data.week_start

              )

            : "Aucune prochaine semaine de type « " +

              type +

              " » n'est encore définie dans ton agenda."

    };

}


// CALCULER LA DESTINATION

function destinationReportPostit() {

    const choix = choixActuelReport();

    const aujourdhui = dateLocale();

    const lundi = debutSemaine(aujourdhui);


    if (choix === "demain") {

        const date =
            ajouterJoursPlanning(aujourdhui, 1);

        return {

            date,

            semaine: debutSemaine(date)

        };

    }


    if (choix === "reserve") {

        return {

            date: null,

            semaine: lundi

        };

    }


    if (choix === "suivante") {

        return {

            date: null,

            semaine: ajouterJoursPlanning(lundi, 7)

        };

    }


    if (choix === "type") {

        const semaine =

            contexteReportPostit?.semaineMemeType;

        return semaine

            ? { date: null, semaine }

            : null;

    }


    const date = champDateReportPostit.value;


    if (!date) return null;


    if (choix === "date") {

        if (date < aujourdhui) return null;

        return {

            date,

            semaine: debutSemaine(date)

        };

    }


    if (choix === "semaine") {

        const semaine = debutSemaine(date);

        if (semaine < lundi) return null;

        return {

            date: null,

            semaine

        };

    }


    return null;

}


// ACTUALISER L'APERÇU DE LA DESTINATION

let numeroRechercheReport = 0;


async function actualiserDestinationReport() {

    const numero = ++numeroRechercheReport;

    const contexte = contexteReportPostit;

    if (!contexte) return;


    const choix = choixActuelReport();

    messageReportPostit.textContent = "";


    const choixDate =

        choix === "date" || choix === "semaine";


    document.getElementById(

        "zone-date-report"

    ).hidden = !choixDate;


    champDateReportPostit.required = choixDate;


    champDateReportPostit.min =

        choix === "semaine"

            ? debutSemaine(dateLocale())

            : dateLocale();


    document.getElementById(

        "label-date-report"

    ).textContent =

        choix === "semaine"

            ? "Choisir une date dans la semaine souhaitée"

            : "Choisir une date";


    if (choix === "type") {

        validerReportPostit.disabled = true;

        contexte.semaineMemeType = null;

        precisionReportPostit.textContent =

            "Recherche dans ton agenda…";


        try {

            const resultat =

                await rechercherSemaineMemeType(

                    contexte.tache

                );


            if (

                numero !== numeroRechercheReport ||

                contexte !== contexteReportPostit

            ) return;


            contexte.semaineMemeType =
                resultat.semaine;


            precisionReportPostit.textContent =
                resultat.message;


            validerReportPostit.disabled =
                !resultat.semaine;


        } catch (error) {

            if (numero !== numeroRechercheReport) return;

            precisionReportPostit.textContent =

                "Impossible de rechercher la semaine. " +
                "Choisis une autre destination.";

        }

        return;

    }


    const destination = destinationReportPostit();


    validerReportPostit.disabled = !destination;


    if (!destination) {

        precisionReportPostit.textContent =

            "Choisis une date valide.";

        return;

    }


    precisionReportPostit.textContent =

        destination.date

            ? "Destination : " +

              dateLisibleReport(destination.date)

            : "Destination : réserve — " +

              semaineLisibleReport(destination.semaine);

}


formulaireReportPostit.addEventListener(

    "change",

    actualiserDestinationReport

);


// OUVRIR LA FENETRE

boutonReportPostit.addEventListener(

    "click",

    () => {

        if (

            reportPostitEnCours ||

            enregistrementReserveEnCours ||

            document.getElementById(

                "enregistrer-postit"

            ).disabled

        ) return;


        const tache = postitEnModification;

        if (!tache) return;


        contexteReportPostit = {

            tache: { ...tache },

            semaineMemeType: null

        };


        formulaireReportPostit.reset();


        champDateReportPostit.value =

            ajouterJoursPlanning(dateLocale(), 1);


        document.getElementById(

            "apercu-report-postit"

        ).style.background =

            couleursActivites[tache.category] ||

            "#E8DED0";


        document.getElementById(

            "activite-report-postit"

        ).textContent = tache.category;


        document.getElementById(

            "titre-report-postit"

        ).textContent = tache.title;


        fenetrePostit.inert = true;

        fenetreReportPostit.hidden = false;


        actualiserDestinationReport();

    }

);


// ANNULER LE REPORT

function fermerFenetreReportPostit() {

    numeroRechercheReport++;

    contexteReportPostit = null;

    fenetreReportPostit.hidden = true;

    fenetrePostit.inert = false;

    messageReportPostit.textContent = "";

}


annulerReportPostit.addEventListener(

    "click",

    () => {

        if (reportPostitEnCours) return;

        fermerFenetreReportPostit();

        boutonReportPostit.focus();

    }

);


// ENREGISTRER LE DEPLACEMENT

formulaireReportPostit.addEventListener(

    "submit",

    async event => {

        event.preventDefault();


        if (

            reportPostitEnCours ||

            !contexteReportPostit

        ) return;


        const contexte = contexteReportPostit;

        const tache = contexte.tache;

        const destination = destinationReportPostit();


        if (!destination) return;


        if (

            tache.task_date === destination.date &&

            tache.week_start === destination.semaine

        ) {

            messageReportPostit.textContent =

                "Ce Post-it se trouve déjà à cet endroit.";

            return;

        }


        reportPostitEnCours = true;

        validerReportPostit.disabled = true;

        annulerReportPostit.disabled = true;

        validerReportPostit.textContent = "Report…";

        messageReportPostit.textContent = "";


        formulaireReportPostit.querySelectorAll("input")

            .forEach(champ => champ.disabled = true);


        try {

            const session = await sessionActive();

            if (!session) {

                throw new Error("Session indisponible");

            }


            // Trouver la derniere position disponible

            let requete = db

                .from("tasks")

                .select("position")

                .eq("user_id", session.user.id)

                .eq("week_start", destination.semaine);


            requete = destination.date

                ? requete.eq("task_date", destination.date)

                : requete.is("task_date", null);


            const positions = await requete

                .order("position", {

                    ascending: false,

                    nullsFirst: false

                })

                .limit(1)

                .maybeSingle();


            if (positions.error) throw positions.error;


            if (contexteReportPostit !== contexte) return;


            const position =

                (positions.data?.position ?? -1) + 1;


            // Deplacer le Post-it sans le dupliquer

            const { error } = await db

                .from("tasks")

                .update({

                    task_date: destination.date,

                    week_start: destination.semaine,

                    position: position,

                    updated_at: new Date().toISOString()

                })

                .eq("id", tache.id)

                .eq("user_id", session.user.id)

                .eq("updated_at", tache.updated_at)

                .select("id")

                .single();


            if (error) throw error;


            fermerFenetreReportPostit();

            fermerPostit();


            // Actualiser les affichages

            await chargerAccueilAvantPlanning();


            if (pagePlanning.classList.contains("active")) {

                await chargerPlanning();

            }


            programmerGenerationRoutines();


        } catch (error) {

            console.error("Report du Post-it :", error);


            messageReportPostit.textContent =

                "Impossible de reporter ce Post-it. " +
                "Il a peut-être été modifié sur un autre " +
                "appareil. Annule et actualise l'application.";


        } finally {

            reportPostitEnCours = false;

            validerReportPostit.disabled = false;

            annulerReportPostit.disabled = false;

            validerReportPostit.textContent = "Reporter";


            formulaireReportPostit.querySelectorAll("input")

                .forEach(champ => champ.disabled = false);

        }

    }

);


// SUSPENDRE LA GENERATION PENDANT LE REPORT

const generationDisponibleAvantReport =
    generationRoutinesDisponible;


generationRoutinesDisponible = function() {

    return (

        generationDisponibleAvantReport() &&

        !reportPostitEnCours &&

        !contexteReportPostit

    );

};


// NETTOYER A LA DECONNEXION

db.auth.onAuthStateChange((event, session) => {

    if (!session) {

        fermerFenetreReportPostit();

        boutonReportPostit.hidden = true;

    }

});
