
 // Mon essentiel - Gestion du compte

(() => {

    const boutonMotDePasse = document.getElementById(
        "mot-de-passe-parametres"
    );

    const boutonDeconnexion = document.getElementById(
        "deconnexion-parametres"
    );

    if (!boutonMotDePasse || !boutonDeconnexion) return;

    // ==================================================
    // STYLE DES FENETRES
    // ==================================================

    const style = document.createElement("style");

    style.textContent = `
        .fenetre-compte {
            position: fixed;
            inset: 0;
            background: rgba(52, 50, 49, 0.40);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 18px;
            z-index: 1400;
        }

        .formulaire-compte {
            background: #FAF8F3;
            border: 1px solid #E8DED0;
            border-radius: 18px;
            padding: 24px;
            width: 100%;
            max-width: 430px;
            max-height: 85vh;
            overflow-y: auto;
            box-sizing: border-box;
            color: #65564A;
        }

        .formulaire-compte h3 {
            font-family: Georgia, serif;
            font-size: 23px;
            font-weight: normal;
            margin: 0 0 16px;
        }

        .formulaire-compte p {
            font-size: 14px;
            line-height: 1.5;
        }

        .formulaire-compte label {
            display: block;
            margin: 18px 0 8px;
            font-size: 14px;
        }

        .champ-compte {
            position: relative;
        }

        .champ-compte input {
            width: 100%;
            box-sizing: border-box;
            padding: 13px 48px 13px 12px;
            border: 1px solid #E8DED0;
            border-radius: 9px;
            background: white;
            color: #65564A;
            font-size: 16px;
            margin: 0;
        }

        .oeil-compte {
            position: absolute;
            right: 8px;
            top: 50%;
            transform: translateY(-50%);
            background: transparent;
            border: none;
            color: #89796B;
            padding: 8px;
            cursor: pointer;
            display: flex;
            align-items: center;
        }

        .precision-compte {
            color: #89796B;
            font-size: 13px !important;
        }

        .actions-compte {
            display: flex;
            gap: 10px;
            margin-top: 22px;
        }

        .actions-compte button {
            flex: 1;
            padding: 13px 8px;
            border: none;
            border-radius: 9px;
            font-size: 14px;
            cursor: pointer;
        }

        .annuler-compte {
            background: #E8DED0;
            color: #65564A;
        }

        .valider-compte {
            background: #65564A;
            color: white;
        }

        .actions-compte button:disabled {
            opacity: 0.5;
            cursor: default;
        }

        .message-compte {
            color: #B65B5B;
            font-size: 14px;
            line-height: 1.5;
        }
    `;

    document.head.appendChild(style);

    // ==================================================
    // PICTOGRAMMES
    // ==================================================

    const oeilOuvert = `
        <svg width="20" height="20" viewBox="0 0 24 24"
             fill="none" stroke="currentColor"
             stroke-width="1.6" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7
                     -3.6 7-10 7S2 12 2 12Z"/>
            <circle cx="12" cy="12" r="3"/>
        </svg>
    `;

    const oeilFerme = `
        <svg width="20" height="20" viewBox="0 0 24 24"
             fill="none" stroke="currentColor"
             stroke-width="1.6" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
            <path d="M3 3l18 18"/>
            <path d="M10 5.2A10 10 0 0 1 12 5
                     c6.4 0 10 7 10 7
                     a16 16 0 0 1-3 3.8"/>
            <path d="M6.5 6.5C3.6 8.5 2 12 2 12
                     s3.6 7 10 7a10 10 0 0 0 5-1.5"/>
        </svg>
    `;

    // ==================================================
    // FENETRE DE MODIFICATION DU MOT DE PASSE
    // ==================================================

    const fenetreMotDePasse = document.createElement("div");

    fenetreMotDePasse.className = "fenetre-compte";
    fenetreMotDePasse.hidden = true;

    fenetreMotDePasse.innerHTML = `
        <form class="formulaire-compte"
              role="dialog"
              aria-modal="true"
              aria-labelledby="titre-mdp-compte">

            <h3 id="titre-mdp-compte">
                Modifier mon mot de passe
            </h3>

            <p>
                Pour protéger ton compte, renseigne
                ton mot de passe actuel.
            </p>

            <label for="ancien-mdp-compte">
                Mot de passe actuel
            </label>

            <div class="champ-compte">
                <input id="ancien-mdp-compte"
                       type="password"
                       autocomplete="current-password"
                       required>

                <button type="button"
                        class="oeil-compte"
                        aria-label="Afficher le mot de passe"
                        data-champ="ancien-mdp-compte">
                    ${oeilOuvert}
                </button>
            </div>

            <label for="nouveau-mdp-compte">
                Nouveau mot de passe
            </label>

            <div class="champ-compte">
                <input id="nouveau-mdp-compte"
                       type="password"
                       autocomplete="new-password"
                       minlength="8"
                       required>

                <button type="button"
                        class="oeil-compte"
                        aria-label="Afficher le mot de passe"
                        data-champ="nouveau-mdp-compte">
                    ${oeilOuvert}
                </button>
            </div>

            <label for="confirmation-mdp-compte">
                Confirmer le nouveau mot de passe
            </label>

            <div class="champ-compte">
                <input id="confirmation-mdp-compte"
                       type="password"
                       autocomplete="new-password"
                       minlength="8"
                       required>

                <button type="button"
                        class="oeil-compte"
                        aria-label="Afficher le mot de passe"
                        data-champ="confirmation-mdp-compte">
                    ${oeilOuvert}
                </button>
            </div>

            <p class="precision-compte">
                Au minimum 8 caractères.
            </p>

            <p id="message-mdp-compte"
               class="message-compte"
               role="status"></p>

            <div class="actions-compte">
                <button type="button"
                        id="annuler-mdp-compte"
                        class="annuler-compte">
                    Annuler
                </button>

                <button type="submit"
                        id="valider-mdp-compte"
                        class="valider-compte">
                    Enregistrer
                </button>
            </div>

        </form>
    `;

    document.body.appendChild(fenetreMotDePasse);

    const formulaire = fenetreMotDePasse.querySelector("form");

    const ancien = document.getElementById("ancien-mdp-compte");
    const nouveau = document.getElementById("nouveau-mdp-compte");
    const confirmation = document.getElementById(
        "confirmation-mdp-compte"
    );

    const message = document.getElementById("message-mdp-compte");

    const annuler = document.getElementById("annuler-mdp-compte");
    const valider = document.getElementById("valider-mdp-compte");

    let modificationEnCours = false;

    function reinitialiserMotDePasse() {

        formulaire.reset();
        message.textContent = "";
        message.style.color = "#B65B5B";

        [ancien, nouveau, confirmation].forEach(champ => {
            champ.type = "password";
        });

        fenetreMotDePasse.querySelectorAll(".oeil-compte")
            .forEach(bouton => {
                bouton.innerHTML = oeilOuvert;
                bouton.setAttribute(
                    "aria-label",
                    "Afficher le mot de passe"
                );
            });
    }

    function ouvrirMotDePasse() {

        if (modificationEnCours) return;

        reinitialiserMotDePasse();
        fenetreMotDePasse.hidden = false;
        ancien.focus();
    }

    function fermerMotDePasse() {

        if (modificationEnCours) return;

        fenetreMotDePasse.hidden = true;
        reinitialiserMotDePasse();
    }

    fenetreMotDePasse.querySelectorAll(".oeil-compte")
        .forEach(bouton => {

            bouton.addEventListener("click", () => {

                const champ = document.getElementById(
                    bouton.dataset.champ
                );

                const visible = champ.type === "password";

                champ.type = visible ? "text" : "password";

                bouton.innerHTML = visible
                    ? oeilFerme
                    : oeilOuvert;

                bouton.setAttribute(
                    "aria-label",
                    visible
                        ? "Masquer le mot de passe"
                        : "Afficher le mot de passe"
                );
            });
        });

    boutonMotDePasse.addEventListener("click", event => {

        event.preventDefault();
        event.stopImmediatePropagation();

        ouvrirMotDePasse();

    }, true);

    annuler.addEventListener("click", fermerMotDePasse);

    // ==================================================
    // ENREGISTREMENT DU NOUVEAU MOT DE PASSE
    // ==================================================

    formulaire.addEventListener("submit", async event => {

        event.preventDefault();

        if (modificationEnCours) return;

        message.textContent = "";
        message.style.color = "#B65B5B";

        const ancienMotDePasse = ancien.value;
        const nouveauMotDePasse = nouveau.value;
        const confirmationMotDePasse = confirmation.value;

        if (!ancienMotDePasse) {
            message.textContent =
                "Renseigne ton mot de passe actuel.";
            return;
        }

        if (nouveauMotDePasse.length < 8) {
            message.textContent =
                "Le nouveau mot de passe doit contenir au moins 8 caractères.";
            return;
        }

        if (nouveauMotDePasse !== confirmationMotDePasse) {
            message.textContent =
                "Les deux nouveaux mots de passe ne correspondent pas.";
            return;
        }

        if (ancienMotDePasse === nouveauMotDePasse) {
            message.textContent =
                "Choisis un mot de passe différent de l'ancien.";
            return;
        }

        modificationEnCours = true;
        valider.disabled = true;
        annuler.disabled = true;

        [ancien, nouveau, confirmation].forEach(champ => {
            champ.disabled = true;
        });

        valider.textContent = "Vérification…";

        try {

            const utilisateur = await utilisateurConnecte();

            if (!utilisateur || !utilisateur.email) {
                throw new Error(
                    "Ta session a expiré. Reconnecte-toi."
                );
            }

            // Vérification du mot de passe actuel
            // avec un client Supabase temporaire.
            // La session principale n'est pas remplacée.

            const clientVerification = window.supabase.createClient(
                SUPABASE_URL,
                SUPABASE_KEY,
                {
                    auth: {
                        persistSession: false,
                        autoRefreshToken: false,
                        detectSessionInUrl: false,
                        storageKey: "mon-essentiel-verification"
                    }
                }
            );

            try {

                const resultat = await clientVerification.auth
                    .signInWithPassword({
                        email: utilisateur.email,
                        password: ancienMotDePasse
                    });

                if (resultat.error) {

                    if (
                        resultat.error.code === "invalid_credentials" ||
                        resultat.error.status === 400 &&
                        /invalid login credentials/i.test(
                            resultat.error.message || ""
                        )
                    ) {
                        throw new Error(
                            "Le mot de passe actuel est incorrect."
                        );
                    }

                    throw new Error(
                        "Impossible de vérifier le mot de passe. Réessaie dans quelques instants."
                    );
                }

                if (
                    !resultat.data.user ||
                    resultat.data.user.id !== utilisateur.id
                ) {
                    throw new Error(
                        "Impossible de confirmer ton identité."
                    );
                }

                const session = await sessionActive();

                if (
                    !session ||
                    session.user.id !== utilisateur.id
                ) {
                    throw new Error(
                        "La session a changé. Recommence la procédure."
                    );
                }

                valider.textContent = "Enregistrement…";

                const { error } = await clientVerification.auth
                    .updateUser({
                        password: nouveauMotDePasse
                    });

                if (error) {
                    throw new Error(
                        "Supabase a refusé la modification : " +
                        error.message
                    );
                }

            } finally {

                try {
                    await clientVerification.auth.signOut({
                        scope: "local"
                    });
                } catch {
                    // Ne pas masquer le résultat de la modification.
                }
            }

            fenetreMotDePasse.hidden = true;
            reinitialiserMotDePasse();

            alert(
                "Ton mot de passe a bien été modifié. " +
                "Utilise désormais ton nouveau mot de passe."
            );

        } catch (error) {

            message.textContent =
                error.message ||
                "Impossible de modifier le mot de passe.";

        } finally {

            modificationEnCours = false;
            valider.disabled = false;
            annuler.disabled = false;

            [ancien, nouveau, confirmation].forEach(champ => {
                champ.disabled = false;
            });

            valider.textContent = "Enregistrer";
        }
    });

    // ==================================================
    // FENETRE DE DECONNEXION
    // ==================================================

    const fenetreDeconnexion = document.createElement("div");

    fenetreDeconnexion.className = "fenetre-compte";
    fenetreDeconnexion.hidden = true;

    fenetreDeconnexion.innerHTML = `
        <div class="formulaire-compte"
             role="dialog"
             aria-modal="true"
             aria-labelledby="titre-deconnexion-compte">

            <h3 id="titre-deconnexion-compte">
                Me déconnecter
            </h3>

            <p>
                Souhaites-tu te déconnecter de Mon essentiel
                sur cet appareil ?
            </p>

            <p class="precision-compte">
                Tes données restent enregistrées et accessibles
                sur tes autres appareils.
            </p>

            <p id="message-deconnexion-compte"
               class="message-compte"
               role="status"></p>

            <div class="actions-compte">

                <button type="button"
                        id="annuler-deconnexion-compte"
                        class="annuler-compte">
                    Annuler
                </button>

                <button type="button"
                        id="valider-deconnexion-compte"
                        class="valider-compte">
                    Me déconnecter
                </button>

            </div>
        </div>
    `;

    document.body.appendChild(fenetreDeconnexion);

    const annulerDeconnexion = document.getElementById(
        "annuler-deconnexion-compte"
    );

    const validerDeconnexion = document.getElementById(
        "valider-deconnexion-compte"
    );

    const messageDeconnexion = document.getElementById(
        "message-deconnexion-compte"
    );

    let deconnexionEnCours = false;

    function ouvrirDeconnexion() {

        if (deconnexionEnCours || modificationEnCours) return;

        messageDeconnexion.textContent = "";
        fenetreDeconnexion.hidden = false;
    }

    function fermerDeconnexion() {

        if (deconnexionEnCours) return;

        fenetreDeconnexion.hidden = true;
        messageDeconnexion.textContent = "";
    }

    boutonDeconnexion.addEventListener("click", event => {

        event.preventDefault();
        event.stopImmediatePropagation();

        ouvrirDeconnexion();

    }, true);

    const boutonDeconnexionPrincipal = document.getElementById(
        "bouton-deconnexion"
    );

    if (boutonDeconnexionPrincipal) {

        boutonDeconnexionPrincipal.addEventListener("click", event => {

            event.preventDefault();
            event.stopImmediatePropagation();

            ouvrirDeconnexion();

        }, true);
    }

    annulerDeconnexion.addEventListener(
        "click",
        fermerDeconnexion
    );

    validerDeconnexion.addEventListener("click", async () => {

        if (deconnexionEnCours) return;

        deconnexionEnCours = true;

        annulerDeconnexion.disabled = true;
        validerDeconnexion.disabled = true;

        validerDeconnexion.textContent = "Déconnexion…";
        messageDeconnexion.textContent = "";

        try {

            await deconnexion();

            fenetreDeconnexion.hidden = true;

            reinitialiserMotDePasse();
            fenetreMotDePasse.hidden = true;

            afficherSession(null);

            window.location.reload();

        } catch {

            messageDeconnexion.textContent =
                "La déconnexion a échoué. Réessaie.";

        } finally {

            deconnexionEnCours = false;
            annulerDeconnexion.disabled = false;
            validerDeconnexion.disabled = false;

            validerDeconnexion.textContent = "Me déconnecter";
        }
    });

    // ==================================================
    // FERMETURE ET SECURITE DES FENETRES
    // ==================================================

    document.addEventListener("keydown", event => {

        if (event.key !== "Escape") return;

        if (!fenetreMotDePasse.hidden) {
            fermerMotDePasse();
        }

        if (!fenetreDeconnexion.hidden) {
            fermerDeconnexion();
        }
    });

    db.auth.onAuthStateChange((event, session) => {

        if (!session) {

            fenetreMotDePasse.hidden = true;
            fenetreDeconnexion.hidden = true;

            reinitialiserMotDePasse();
            messageDeconnexion.textContent = "";
        }
    });

})();

