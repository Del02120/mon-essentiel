// MON ESSENTIEL V2 — Profil utilisateur

(() => {

    const titreAccueil = document.querySelector("#accueil h2");
    const identite = document.querySelector(".identite-parametres");
    const ancienNom = identite.querySelector("strong");

    titreAccueil.textContent = "Bonjour";
    ancienNom.remove();

    const style = document.createElement("style");

    style.textContent = `
        #formulaire-profil {
            padding: 16px 0;
            border-bottom: 1px solid #E8DED0;
        }

        #prenom-profil {
            margin-bottom: 10px;
        }

        #enregistrer-profil {
            width: 100%;
            border: none;
            border-radius: 9px;
            padding: 12px;
            background: #B4A293;
            color: white;
            font-size: 14px;
            cursor: pointer;
        }

        #enregistrer-profil:disabled {
            opacity: 0.5;
            cursor: default;
        }

        #message-profil {
            font-size: 12px;
            line-height: 1.5;
            margin: 10px 0 0;
        }
    `;

    document.head.appendChild(style);

    const formulaire = document.createElement("form");

    formulaire.id = "formulaire-profil";

    formulaire.innerHTML = `
        <label for="prenom-profil">Prénom</label>

        <input
            id="prenom-profil"
            type="text"
            maxlength="50"
            autocomplete="given-name"
            placeholder="Votre prénom"
            disabled
        >

        <button
            type="submit"
            id="enregistrer-profil"
            disabled
        >
            Enregistrer
        </button>

        <p class="precision-parametres">
            Le prénom utilisé sur ta page d'accueil.
        </p>

        <p id="message-profil" role="status"></p>
    `;

    identite.after(formulaire);

    const champ = document.getElementById("prenom-profil");
    const bouton = document.getElementById("enregistrer-profil");
    const message = document.getElementById("message-profil");

    let compte = null;
    let prenomEnregistre = "";
    let pret = false;
    let occupe = false;
    let generation = 0;

    function afficherPrenom() {

        titreAccueil.textContent = prenomEnregistre
            ? "Bonjour " + prenomEnregistre
            : "Bonjour";

    }

    function actualiserBouton() {

        champ.disabled = !pret || occupe;

        bouton.disabled =
            !pret ||
            occupe ||
            champ.value.trim() === prenomEnregistre;

    }

    function reinitialiser(uid = null) {

        generation++;
        compte = uid;
        prenomEnregistre = "";
        pret = false;
        occupe = false;

        champ.value = "";
        message.textContent = "";

        afficherPrenom();
        actualiserBouton();

    }

    async function chargerProfil() {

        if (occupe) return;

        const token = ++generation;

        try {

            const session = await sessionActive();

            if (token !== generation) return;

            if (!session) {
                reinitialiser();
                return;
            }

            const uid = session.user.id;

            if (compte !== uid) {
                reinitialiser(uid);
                return chargerProfil();
            }

            const { data, error } = await db
                .from("settings")
                .select("preferences")
                .eq("user_id", uid)
                .maybeSingle();

            if (token !== generation || occupe) return;

            if (error) throw error;

            const valeur = data?.preferences?.prenom;

            const nouveauPrenom =
                typeof valeur === "string" ? valeur : "";

            const saisieEnCours =
                pret &&
                champ.value.trim() !== prenomEnregistre;

            prenomEnregistre = nouveauPrenom;

            if (!saisieEnCours) {
                champ.value = prenomEnregistre;
            }

            pret = true;

            afficherPrenom();
            actualiserBouton();

        } catch (error) {

            if (token !== generation) return;

            pret = false;

            message.style.color = "#A44747";

            message.textContent =
                "Impossible de charger le prénom. Réessaie.";

            actualiserBouton();

        }

    }

    champ.addEventListener("input", () => {

        message.textContent = "";
        actualiserBouton();

    });

    formulaire.addEventListener("submit", async event => {

        event.preventDefault();

        if (!pret || occupe) return;

        const nouveauPrenom = champ.value.trim();

        if (nouveauPrenom.length > 50) return;

        const uid = compte;
        const token = ++generation;

        occupe = true;
        actualiserBouton();

        message.style.color = "#89796B";
        message.textContent = "Enregistrement…";

        try {

            const session = await sessionActive();

            if (
                !session ||
                session.user.id !== uid ||
                token !== generation
            ) {
                throw new Error("Session modifiée");
            }

            const { data, error } = await db.rpc(
                "enregistrer_prenom",
                {
                    p_prenom: nouveauPrenom
                }
            );

            if (error) throw error;

            if (token !== generation) return;

            if (typeof data !== "string") {
                throw new Error("Réponse invalide");
            }

            prenomEnregistre = data;
            champ.value = data;

            afficherPrenom();

            message.style.color = "#668568";
            message.textContent = "Prénom enregistré.";

        } catch (error) {

            if (token !== generation) return;

            message.style.color = "#A44747";

            message.textContent =
                "Enregistrement non confirmé. Réessaie.";

        } finally {

            if (token === generation) {

                occupe = false;
                actualiserBouton();

            }

        }

    });

    db.auth.onAuthStateChange((event, session) => {

        const uid = session?.user?.id || null;

        if (uid !== compte || !session) {
            reinitialiser(uid);
        }

        if (session) {
            setTimeout(chargerProfil, 0);
        }

    });

    window.addEventListener("focus", chargerProfil);

    document.addEventListener("visibilitychange", () => {

        if (!document.hidden) chargerProfil();

    });

    document.querySelectorAll("nav button")
        .forEach(b => {

            b.addEventListener("click", () => {

                if (
                    b.dataset.page === "accueil" ||
                    b.dataset.page === "parametres"
                ) {
                    chargerProfil();
                }

            });

        });

    setInterval(() => {

        if (!document.hidden) chargerProfil();

    }, 15000);

    afficherPrenom();
    actualiserBouton();
    chargerProfil();

})();
