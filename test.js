
// Tests temporaires de la base de données

const panneauTest = document.createElement("div");
panneauTest.className = "panel";

panneauTest.innerHTML = `
    <h3>Test de synchronisation</h3>

    <p class="placeholder">
        Vérification de la base de données Supabase.
    </p>

    <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <button id="test-securite">Tester la sécurité</button>
        <button id="test-ajouter">Créer un Post-it</button>
        <button id="test-lire">Actualiser</button>
        <button id="test-modifier">Modifier</button>
        <button id="test-supprimer">Supprimer</button>
    </div>

    <p id="test-message" role="status"></p>

    <div id="test-resultat"></div>
`;

document.getElementById("parametres").appendChild(panneauTest);

panneauTest.querySelectorAll("button").forEach(bouton => {
    bouton.style.cssText = `
        background:#E8DED0;
        color:#65564A;
        border:none;
        border-radius:8px;
        padding:10px 14px;
        cursor:pointer;
    `;
});

const testMessage = document.getElementById("test-message");
const testResultat = document.getElementById("test-resultat");

const titreTest = "Test de synchronisation";
const titreModifie = "Test de synchronisation modifié";

function messageTest(message, erreur = false) {
    testMessage.textContent = message;
    testMessage.style.color = erreur ? "#A44747" : "#52754B";
}

function requeteTest(requete) {
    return requete.in("title", [titreTest, titreModifie]);
}

// Vérifier les accès sans connexion

async function testerSecurite() {
    try {
        const clientAnonyme = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_KEY,
            {
                auth: {
                    persistSession: false,
                    autoRefreshToken: false,
                    detectSessionInUrl: false
                }
            }
        );

        const { data, error } = await clientAnonyme
            .from("tasks")
            .select("id")
            .limit(1);

        if (error && (
            error.code === "42501" ||
            error.code === "PGRST301"
        )) {
            messageTest("Accès anonyme refusé : test réussi.");
        } else if (error) {
            messageTest(
                "Test non concluant : " + error.message,
                true
            );
        } else if (data && data.length === 0) {
            messageTest(
                "Aucune donnée accessible anonymement. À confirmer avec un Post-it existant."
            );
        } else {
            messageTest(
                "Attention : des données sont accessibles sans connexion.",
                true
            );
        }
    } catch (error) {
        messageTest(error.message, true);
    }
}

// Créer un Post-it fictif

async function ajouterTest() {
    try {
        const { data: existants, error: erreurLecture } =
            await requeteTest(
                db.from("tasks").select("id")
            );

        if (erreurLecture) throw erreurLecture;

        if (existants.length > 0) {
            messageTest("Le Post-it de test existe déjà.");
            await lireTest();
            return;
        }

        const { error } = await db
            .from("tasks")
            .insert({
                title: titreTest,
                category: "Maison",
                notes: "Post-it temporaire"
            });

        if (error) throw error;

        await lireTest();
        messageTest("Post-it créé avec succès.");

    } catch (error) {
        messageTest(error.message, true);
    }
}

// Lire les Post-it de test

async function lireTest() {
    try {
        const { data, error } = await requeteTest(
            db.from("tasks").select("id,title,category")
        );

        if (error) throw error;

        testResultat.replaceChildren();

        if (data.length === 0) {
            testResultat.textContent = "Aucun Post-it de test.";
        }

        data.forEach(tache => {
            const postit = document.createElement("div");

            postit.style.cssText = `
                background:#F5DFA1;
                color:#65564A;
                border-radius:8px;
                padding:15px;
                margin-top:10px;
                max-width:280px;
                box-shadow:0 2px 5px #00000015;
            `;

            postit.textContent = tache.title;
            testResultat.appendChild(postit);
        });

        messageTest("Données actualisées.");

    } catch (error) {
        messageTest(error.message, true);
    }
}

// Modifier le Post-it

async function modifierTest() {
    try {
        const { data, error } = await db
            .from("tasks")
            .update({ title: titreModifie })
            .eq("title", titreTest)
            .select("id");

        if (error) throw error;

        await lireTest();

        messageTest(
            data.length
                ? "Post-it modifié avec succès."
                : "Aucun Post-it à modifier."
        );

    } catch (error) {
        messageTest(error.message, true);
    }
}

// Supprimer les Post-it de test

async function supprimerTest() {
    try {
        const { data, error } = await requeteTest(
            db.from("tasks").delete()
        ).select("id");

        if (error) throw error;

        await lireTest();

        messageTest(
            data.length
                ? "Post-it supprimé avec succès."
                : "Aucun Post-it à supprimer."
        );

    } catch (error) {
        messageTest(error.message, true);
    }
}

// Relier les boutons aux fonctions

document.getElementById("test-securite")
    .addEventListener("click", testerSecurite);

document.getElementById("test-ajouter")
    .addEventListener("click", ajouterTest);

document.getElementById("test-lire")
    .addEventListener("click", lireTest);

document.getElementById("test-modifier")
    .addEventListener("click", modifierTest);

document.getElementById("test-supprimer")
    .addEventListener("click", supprimerTest);

// Effacer l'affichage lors de la déconnexion

db.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
        testResultat.replaceChildren();
        testMessage.textContent = "";
    }
});
