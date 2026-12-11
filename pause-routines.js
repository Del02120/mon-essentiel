
// MON ESSENTIEL
// Mise en pause et réactivation des routines

(function () {

    const style = document.createElement("style");

    style.textContent = `

        #fenetre-pause-routine {
            z-index: 1250;
        }

        .choix-pause-routine {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            padding: 14px;
            margin-bottom: 12px;
            border: 1px solid #E8DED0;
            border-radius: 10px;
            background: white;
            cursor: pointer;
        }

        .choix-pause-routine:has(input:checked) {
            background: #F0E8DE;
            border-color: #B4A293;
        }

        .choix-pause-routine input {
            width: 18px;
            height: 18px;
            margin: 2px 0 0;
            flex-shrink: 0;
            accent-color: #65564A;
        }

        .choix-pause-routine strong {
            display: block;
            font-size: 15px;
            font-weight: 500;
        }

        .choix-pause-routine small {
            display: block;
            margin-top: 6px;
            color: #89796B;
            line-height: 1.5;
        }

        #actions-pause-routine {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }

        #actions-pause-routine button {
            flex: 1;
            padding: 12px;
            border: none;
            border-radius: 9px;
            font: inherit;
            cursor: pointer;
        }

        #annuler-pause-routine {
            background: #E8DED0;
            color: #65564A;
        }

        #valider-pause-routine {
            background: #65564A;
            color: white;
        }

        #message-pause-routine {
            font-size: 13px;
            color: #A65353;
        }

    `;

    document.head.appendChild(style);

    const fenetre = document.createElement("div");

    fenetre.id = "fenetre-pause-routine";
    fenetre.className = "fenetre-routine";
    fenetre.hidden = true;

    fenetre.innerHTML = `

        <form class="formulaire-routine"
              id="formulaire-pause-routine"
              role="dialog"
              aria-modal="true"
              aria-labelledby="titre-pause-routine">

            <h2 id="titre-pause-routine"></h2>

            <p id="nom-pause-routine"
               style="font-weight:500"></p>

            <div id="options-pause-routine">

                <p>
                    Que souhaites-tu faire des
                    Post-it déjà générés ?
                </p>

                <label class="choix-pause-routine">

                    <input type="radio"
                           name="choix-pause"
                           value="conserver"
                           checked>

                    <span>
                        <strong>
                            Mettre uniquement la routine
                            en pause
                        </strong>

                        <small>
                            Conserver les Post-it déjà
                            présents dans le planning.
                        </small>
                    </span>

                </label>

                <label class="choix-pause-routine">

                    <input type="radio"
                           name="choix-pause"
                           value="retirer">

                    <span>
                        <strong>
                            Mettre en pause et retirer
                            les futurs Post-it
                        </strong>

                        <small>
                            Retirer les Post-it à partir
                            d'aujourd'hui, sans supprimer
                            la routine.
                        </small>
                    </span>

                </label>

                <p style="font-size:13px;color:#89796B">
                    Les Post-it passés et les autres
                    routines seront conservés.
                </p>

            </div>

            <div id="explication-reprise-routine"
                 hidden>

                <p>
                    Les Post-it seront de nouveau
                    générés à partir d'aujourd'hui,
                    selon les paramètres de la routine.
                </p>

                <p style="font-size:13px;color:#89796B">
                    Les jours passés ne seront pas
                    rattrapés. Les Post-it terminés
                    ou supprimés manuellement
                    ne seront pas recréés.
                </p>

            </div>

            <p id="message-pause-routine"
               role="status"></p>

            <div id="actions-pause-routine">

                <button type="button"
                        id="annuler-pause-routine">
                    Annuler
                </button>

                <button type="submit"
                        id="valider-pause-routine">
                    Mettre en pause
                </button>

            </div>

        </form>

    `;

    document.body.appendChild(fenetre);

    const formulaire = document.getElementById(
        "formulaire-pause-routine"
    );

    const titre = document.getElementById(
        "titre-pause-routine"
    );

    const nom = document.getElementById(
        "nom-pause-routine"
    );

    const options = document.getElementById(
        "options-pause-routine"
    );

    const explication = document.getElementById(
        "explication-reprise-routine"
    );

    const message = document.getElementById(
        "message-pause-routine"
    );

    const annuler = document.getElementById(
        "annuler-pause-routine"
    );

    const valider = document.getElementById(
        "valider-pause-routine"
    );

    let contexte = null;
    let traitement = false;

    function fermer() {

        fenetre.hidden = true;
        contexte = null;
        message.textContent = "";
        formulaire.reset();

    }

    changerStatutRoutine = function(routine, bouton) {

        if (
            actionRoutineEnCours ||
            enregistrementRoutineEnCours ||
            !fenetre.hidden ||
            !fenetreRoutine.hidden ||
            !document.getElementById(
                "fenetre-suppression-routine"
            ).hidden
        ) return;

        contexte = { routine, bouton };

        formulaire.reset();

        nom.textContent = routine.title;
        message.textContent = "";

        titre.textContent = routine.active
            ? "Mettre cette routine en pause"
            : "Réactiver cette routine";

        valider.textContent = routine.active
            ? "Mettre en pause"
            : "Réactiver";

        options.hidden = !routine.active;
        explication.hidden = routine.active;

        fenetre.hidden = false;
        formulaire.scrollTop = 0;

        annuler.focus();

    };

    annuler.addEventListener("click", () => {

        if (!traitement) fermer();

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            !fenetre.hidden &&
            !traitement
        ) {

            event.preventDefault();
            fermer();

        }

    });

    formulaire.addEventListener("submit", async event => {

        event.preventDefault();

        if (
            !contexte ||
            traitement ||
            actionRoutineEnCours ||
            enregistrementRoutineEnCours
        ) return;

        const { routine, bouton } = contexte;

        const reprendre = !routine.active;

        const retirer = routine.active &&
            formulaire.querySelector(
                'input[name="choix-pause"]:checked'
            ).value === "retirer";

        traitement = true;
        actionRoutineEnCours = true;

        bouton.disabled = true;
        annuler.disabled = true;
        valider.disabled = true;

        const radios = formulaire.querySelectorAll(
            'input[type="radio"]'
        );

        radios.forEach(radio => {
            radio.disabled = true;
        });

        message.style.color = "#89796B";
        message.textContent = "Actualisation…";

        let operationReussie = false;
        let nombre = 0;

        try {

            const session = await sessionActive();

            if (
                !session ||
                session.user.id !== routine.user_id ||
                fenetre.hidden
            ) {

                throw new Error("Session indisponible");

            }

            const { data, error } = await db.rpc(

                "changer_statut_routine",

                {
                    p_routine_id: routine.id,
                    p_active: reprendre,
                    p_retirer_postits: retirer,
                    p_aujourdhui: dateLocale()
                }

            );

            if (error) throw error;

            if (!data || data.success !== true) {

                throw new Error("Résultat non confirmé");

            }

            operationReussie = true;
            nombre = Number(data.postits_retires) || 0;

            fermer();

            await chargerRoutines();

        } catch (error) {

            console.error(error);

            if (!operationReussie) {

                message.style.color = "#A65353";

                message.textContent =
                    "Impossible de changer le statut. " +
                    "Vérifie ta connexion et réessaie.";

            }

        } finally {

            traitement = false;
            actionRoutineEnCours = false;

            bouton.disabled = false;
            annuler.disabled = false;
            valider.disabled = false;

            radios.forEach(radio => {
                radio.disabled = false;
            });

        }

        if (operationReussie) {

            if (reprendre) {

                alert(
                    "Routine réactivée. " +
                    "Les Post-it seront générés " +
                    "à l'ouverture du planning."
                );

            } else if (retirer) {

                alert(
                    "Routine mise en pause.\n\n" +
                    nombre + " Post-it retiré(s)."
                );

            }

            programmerGenerationRoutines();

        }

    });

    db.auth.onAuthStateChange((event, session) => {

        if (!session) fermer();

    });

    const disponibiliteAvantPause =
        generationRoutinesDisponible;

    generationRoutinesDisponible = function() {

        return (
            disponibiliteAvantPause() &&
            fenetre.hidden &&
            !traitement
        );

    };

})();

