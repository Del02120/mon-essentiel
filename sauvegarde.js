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
