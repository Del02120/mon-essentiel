// MON ESSENTIEL — Mes anniversaires
// Interface

(() => {

    const gateau = `
        <svg width="20" height="20"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.6"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            <path d="M4 13h16v8H4z"/>
            <path d="M4 16c2 2 4 2 8 0
                     4 2 6 2 8 0"/>
            <path d="M8 13V8m4 5V8m4 5V8"/>
            <path d="M8 5V4m4 1V4m4 1V4"/>
            <path d="M2 21h20"/>
        </svg>
    `;

    const style = document.createElement("style");

    style.textContent = `
        .entete-anniversaires {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }

        .bouton-anniversaires {
            width: 38px;
            height: 38px;
            border: none;
            border-radius: 50%;
            background: #F0CCD5;
            color: #956477;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            flex-shrink: 0;
        }

        .fenetre-anniversaires {
            position: fixed;
            inset: 0;
            z-index: 1450;
            background: rgba(0,0,0,0.35);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 15px;
        }

        .contenu-anniversaires {
            width: 100%;
            max-width: 440px;
            max-height: 85dvh;
            overflow-y: auto;
            padding: 22px;
            background: #FAF8F3;
            color: #65564A;
            border-radius: 18px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.15);
        }

        .contenu-anniversaires h2 {
            font-size: 24px;
            margin: 0;
        }

        .fermer-anniversaires {
            border: none;
            background: transparent;
            color: #65564A;
            font-size: 26px;
            cursor: pointer;
        }

        .ajouter-anniversaire {
            width: 100%;
            padding: 12px;
            border: none;
            border-radius: 9px;
            background: #65564A;
            color: white;
            font-size: 15px;
            cursor: pointer;
        }

        .ligne-date-anniversaire {
            display: grid;
            grid-template-columns: 1fr 2fr;
            gap: 12px;
        }

        .contenu-anniversaires select {
            width: 100%;
            padding: 12px;
            border: 1px solid #E8DED0;
            border-radius: 9px;
            background: white;
            color: #65564A;
            font-size: 16px;
            margin-bottom: 18px;
        }

        .rappel-anniversaire-accueil {
            display: flex;
            align-items: center;
            gap: 6px;
            color: #956477;
            font-size: 13px;
            margin-top: 5px;
        }

        .rappel-anniversaire-accueil svg {
            width: 15px;
            height: 15px;
            flex-shrink: 0;
        }
    `;

    document.head.appendChild(style);

    // Petit gâteau à côté du titre de l'agenda

    const titreAgenda = document.querySelector(
        "#agenda .agenda-conteneur > h2"
    );

    const entete = document.createElement("div");
    entete.className = "entete-anniversaires";

    titreAgenda.before(entete);
    entete.appendChild(titreAgenda);

    const bouton = document.createElement("button");

    bouton.type = "button";
    bouton.className = "bouton-anniversaires";
    bouton.title = "Mes anniversaires";
    bouton.setAttribute("aria-label", "Mes anniversaires");
    bouton.innerHTML = gateau;

    entete.appendChild(bouton);

    // Fenêtre cachée

    const fenetre = document.createElement("div");

    fenetre.id = "fenetre-anniversaires";
    fenetre.className = "fenetre-anniversaires";
    fenetre.hidden = true;

    fenetre.innerHTML = `
        <div class="contenu-anniversaires"
             role="dialog"
             aria-modal="true"
             aria-labelledby="titre-anniversaires">

            <div class="entete-anniversaires">
                <h2 id="titre-anniversaires">
                    Mes anniversaires
                </h2>
                <button type="button"
                        id="fermer-anniversaires"
                        class="fermer-anniversaires"
                        aria-label="Fermer">×</button>
            </div>

            <div id="liste-anniversaires">
                <p class="placeholder">
                    Aucun anniversaire enregistré.
                </p>
            </div>

            <button type="button"
                    id="ajouter-anniversaire"
                    class="ajouter-anniversaire">
                + Ajouter un anniversaire
            </button>

            <form id="formulaire-anniversaire"
                  hidden>

                <h3 id="titre-formulaire-anniversaire">
                    Nouvel anniversaire
                </h3>

                <label for="nom-anniversaire">
                    Prénom ou nom
                </label>

                <input id="nom-anniversaire"
                       type="text"
                       maxlength="100"
                       placeholder="Ex. Papa"
                       required>

                <div class="ligne-date-anniversaire">

                    <div>
                        <label for="jour-anniversaire">
                            Jour
                        </label>
                        <select id="jour-anniversaire">
                        </select>
                    </div>

                    <div>
                        <label for="mois-anniversaire">
                            Mois
                        </label>
                        <select id="mois-anniversaire">
                        </select>
                    </div>

                </div>

                <label for="annee-anniversaire">
                    Année de naissance (facultative)
                </label>

                <input id="annee-anniversaire"
                       type="number"
                       min="1"
                       max="${new Date().getFullYear()}"
                       placeholder="Ex. 1975">

                <p class="placeholder">
                    Répétition automatique chaque année.
                </p>

                <p id="message-anniversaire"
                   role="status"
                   class="placeholder"></p>

                <div class="actions-formulaire-rdv">
                    <button type="button"
                            id="annuler-anniversaire"
                            class="annuler-rdv">
                        Annuler
                    </button>

                    <button type="submit"
                            id="enregistrer-anniversaire"
                            class="enregistrer-rdv">
                        Enregistrer
                    </button>
                </div>

            </form>

        </div>
    `;

    document.body.appendChild(fenetre);

    const formulaire = document.getElementById(
        "formulaire-anniversaire"
    );

    const liste = document.getElementById(
        "liste-anniversaires"
    );

    const ajouter = document.getElementById(
        "ajouter-anniversaire"
    );

    const jour = document.getElementById(
        "jour-anniversaire"
    );

    const mois = document.getElementById(
        "mois-anniversaire"
    );

    const annee = document.getElementById(
        "annee-anniversaire"
    );

    const nomsMois = [
        "Janvier", "Février", "Mars",
        "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre",
        "Octobre", "Novembre", "Décembre"
    ];

    nomsMois.forEach((nom, index) => {
        mois.add(new Option(nom, index + 1));
    });

    function actualiserJours() {

        const ancienJour = Number(jour.value) || 1;

        const nombreJours = new Date(
            Number(annee.value) || 2000,
            Number(mois.value),
            0
        ).getDate();

        jour.replaceChildren();

        for (let i = 1; i <= nombreJours; i++) {
            jour.add(new Option(i, i));
        }

        jour.value = Math.min(
            ancienJour,
            nombreJours
        );
    }

    mois.addEventListener("change", actualiserJours);
    annee.addEventListener("change", actualiserJours);

    actualiserJours();

    function afficherListe() {
        formulaire.hidden = true;
        liste.hidden = false;
        ajouter.hidden = false;
        formulaire.reset();
        actualiserJours();

        document.getElementById(
            "message-anniversaire"
        ).textContent = "";
    }

    function fermer() {
        fenetre.hidden = true;
        afficherListe();
        bouton.focus();
    }

    bouton.addEventListener("click", () => {
        afficherListe();
        fenetre.hidden = false;

        document.getElementById(
            "fermer-anniversaires"
        ).focus();
    });

    document.getElementById("fermer-anniversaires")
        .addEventListener("click", fermer);

    ajouter.addEventListener("click", () => {

        liste.hidden = true;
        ajouter.hidden = true;
        formulaire.hidden = false;

        formulaire.reset();

        mois.value = new Date().getMonth() + 1;
        actualiserJours();
        jour.value = new Date().getDate();

        document.getElementById(
            "nom-anniversaire"
        ).focus();
    });

    document.getElementById("annuler-anniversaire")
        .addEventListener("click", afficherListe);

    fenetre.addEventListener("click", event => {
        if (event.target === fenetre) fermer();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !fenetre.hidden) {
            fermer();
        }
    });

    formulaire.addEventListener("submit", event => {

        event.preventDefault();

        document.getElementById(
            "message-anniversaire"
        ).textContent =
            "Interface prête. Enregistrement à venir.";
    });

    // Emplacement discret sous la date de l'accueil

    const rappel = document.createElement("div");

    rappel.id = "rappel-anniversaire-accueil";
    rappel.className = "rappel-anniversaire-accueil";
    rappel.hidden = true;

    document.getElementById("date-jour").after(rappel);

    // Fermer la fenêtre à la déconnexion

    db.auth.onAuthStateChange((event, session) => {
        if (!session) {
            fenetre.hidden = true;
            rappel.hidden = true;
            afficherListe();
        }
    });

})();

