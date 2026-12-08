
// Gestion de la connexion personnelle

const espaceConnexion = document.getElementById("espace-connexion");
const espaceApplication = document.getElementById("espace-application");
const formulaireConnexion = document.getElementById("formulaire-connexion");
const messageConnexion = document.getElementById("message-connexion");
const boutonConnexion = document.getElementById("bouton-connexion");

// Afficher ou masquer l'application
function afficherSession(session) {
    espaceConnexion.hidden = !!session;
    espaceApplication.hidden = !session;
}

// Vérifier la connexion au démarrage
async function initialiserConnexion() {
    try {
        const session = await sessionActive();
        afficherSession(session);
    } catch (error) {
        afficherSession(null);
        messageConnexion.textContent =
            "Impossible de vérifier la connexion.";
    }
}

// Connexion avec email et mot de passe
formulaireConnexion.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const motDePasse = document.getElementById("mot-de-passe").value;

    messageConnexion.textContent = "";
    boutonConnexion.disabled = true;
    boutonConnexion.textContent = "Connexion en cours...";

    try {
        const data = await connexion(email, motDePasse);
        formulaireConnexion.reset();
        afficherSession(data.session);
    } catch (error) {
        messageConnexion.textContent =
            "Connexion impossible. Vérifiez vos identifiants et votre connexion Internet.";
    } finally {
        boutonConnexion.disabled = false;
        boutonConnexion.textContent = "Me connecter";
    }
});

// Afficher ou masquer le mot de passe
document.getElementById("voir-mot-de-passe")
    .addEventListener("click", () => {
        const champ = document.getElementById("mot-de-passe");
        const bouton = document.getElementById("voir-mot-de-passe");

        const visible = champ.type === "password";
        champ.type = visible ? "text" : "password";
        bouton.textContent = visible ? "Masquer" : "Afficher";
    });

// Déconnexion
document.getElementById("bouton-deconnexion")
    .addEventListener("click", async () => {
        try {
            await deconnexion();
            afficherSession(null);
        } catch (error) {
            alert("La déconnexion a échoué. Réessayez.");
        }
    });

// Surveiller les changements de session
db.auth.onAuthStateChange((event, session) => {
    afficherSession(session);
});

// Lancement
initialiserConnexion();
