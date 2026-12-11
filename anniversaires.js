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
            2000,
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
        edition = null;
        versionEdition = null;
        rendreListe();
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
        if (occupe) return;
        fenetre.hidden = true;
        afficherListe();
        bouton.focus();
    }

    bouton.addEventListener("click", () => {
        afficherListe();
        fenetre.hidden = false;
        charger();

        document.getElementById(
            "fermer-anniversaires"
        ).focus();
    });

    document.getElementById("fermer-anniversaires")
        .addEventListener("click", fermer);

    ajouter.addEventListener("click", () => {

        if (!pret || occupe) return;
        edition = null;
        versionEdition = JSON.stringify(donnees);
        document.getElementById("titre-formulaire-anniversaire").textContent = "Nouvel anniversaire";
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

    // Emplacement discret sous la date de l'accueil

    const rappel = document.createElement("div");

    rappel.id = "rappel-anniversaire-accueil";
    rappel.className = "rappel-anniversaire-accueil";
    rappel.hidden = true;

    document.getElementById("date-jour").after(rappel);

    // Données privées et synchronisation
    let donnees = [], compte = null, pret = false, occupe = false;
    let edition = null, versionEdition = null, generation = 0;
    const nom = document.getElementById("nom-anniversaire");
    const message = document.getElementById("message-anniversaire");
    const statut = document.createElement("p");
    statut.className = "placeholder";
    statut.setAttribute("role", "status");
    liste.before(statut);
    const controls = [...fenetre.querySelectorAll("button,input,select")];
    function verrouiller(v) {
        occupe = v;
        controls.forEach(c => c.disabled = v);
        ajouter.disabled = v || !pret;
        liste.querySelectorAll("button").forEach(c => c.disabled = v || !pret);
    }
    function action(label, symbole, fn) {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = symbole;
        b.title = label; b.setAttribute("aria-label", label);
        b.style.cssText = "border:0;background:transparent;color:#65564A;font-size:19px;min-width:36px;min-height:36px;cursor:pointer";
        b.disabled = occupe || !pret;
        b.addEventListener("click", fn); return b;
    }
    function rendreListe() {
        liste.replaceChildren();
        if (!donnees.length) {
            const p = document.createElement("p"); p.className = "placeholder";
            p.textContent = pret ? "Aucun anniversaire enregistré." : "Liste en attente de chargement.";
            liste.append(p);
        }
        let dernier = 0;
        [...donnees].sort((a,b)=>a.mois-b.mois || a.jour-b.jour || a.nom.localeCompare(b.nom,"fr")).forEach(a=>{
            if (a.mois !== dernier) {
                const h = document.createElement("p"); h.className="placeholder";
                h.textContent = nomsMois[a.mois-1].toUpperCase(); liste.append(h); dernier=a.mois;
            }
            const ligne = document.createElement("div");
            ligne.style.cssText="display:flex;align-items:center;gap:6px;background:#F0CCD5;border-radius:9px;padding:8px;margin-bottom:6px";
            const texte=document.createElement("div"); texte.style.cssText="flex:1;min-width:0;overflow-wrap:anywhere";
            const titre=document.createElement("strong"); titre.textContent=a.nom;
            const detail=document.createElement("div"); detail.style.fontSize="13px";
            const age=new Date().getFullYear()-a.annee;
            detail.textContent=`${a.jour} ${nomsMois[a.mois-1].toLowerCase()}`+(a.annee ? ` · ${age} ans cette année` : "");
            texte.append(titre,detail); ligne.append(texte,action("Modifier "+a.nom,"✎",()=>modifier(a)),action("Supprimer "+a.nom,"×",()=>supprimer(a))); liste.append(ligne);
        });
        ajouter.disabled = occupe || !pret;
    }
    function modifier(a) {
        if (occupe || !pret) return;
        edition=a.id; versionEdition=JSON.stringify(donnees);
        formulaire.reset(); nom.value=a.nom; mois.value=a.mois; annee.value=a.annee ?? "";
        actualiserJours(); jour.value=a.jour;
        document.getElementById("titre-formulaire-anniversaire").textContent="Modifier un anniversaire";
        message.textContent=""; liste.hidden=true; ajouter.hidden=true; formulaire.hidden=false; nom.focus();
    }
    async function charger() {
        if (occupe || !formulaire.hidden) return;
        const token=++generation;
        try {
            const session=await sessionActive();
            if(token!==generation || !session) return;
            const uid=session.user.id;
            const {data,error}=await db.from("settings").select("preferences").eq("user_id",uid).maybeSingle();
            if(token!==generation || occupe || !formulaire.hidden) return;
            if(error) throw error;
            const valeurs=data?.preferences?.anniversaires ?? [];
            if(!Array.isArray(valeurs) || valeurs.some(a=>!a || typeof a.id!=="string" || typeof a.nom!=="string" || !Number.isInteger(a.mois) || a.mois<1 || a.mois>12 || !Number.isInteger(a.jour) || a.jour<1 || a.jour>31)) throw Error("Liste invalide");
            const change=!pret || compte!==uid || JSON.stringify(valeurs)!==JSON.stringify(donnees);
            compte=uid; donnees=valeurs; pret=true; statut.textContent="";
            if(change) rendreListe();
            afficherRappels();
        } catch(e) {
            if(token!==generation) return;
            pret=false; statut.textContent="Impossible de charger les anniversaires. Réessaie."; rendreListe();
        }
    }
    async function enregistrer(nouveaux, version) {
        if(occupe || !pret) return;
        const uid=compte; const token=++generation;
        verrouiller(true); message.textContent=""; statut.textContent="Enregistrement…";
        let succes=false;
        try {
            const session=await sessionActive();
            if(!session || session.user.id!==uid || token!==generation) throw Error("Session modifiée");
            const {data,error}=await db.rpc("enregistrer_anniversaires",{p_anniversaires:nouveaux,p_version_attendue:JSON.parse(version)});
            if(error) throw error;
            if(token!==generation) return;
            if(!Array.isArray(data)) throw Error("Réponse invalide");
            donnees=data; succes=true; statut.textContent=""; afficherListe(); afficherRappels();
        } catch(e) {
            if(token!==generation) return;
            const texte="Enregistrement non confirmé. Actualise la liste avant de réessayer.";
            statut.textContent=texte; message.textContent=texte;
        } finally {
            if(token===generation) { verrouiller(false); if(!succes && formulaire.hidden) charger(); }
        }
    }
    async function supprimer(a) {
        if(!pret || occupe || !confirm("Supprimer l’anniversaire de "+a.nom+" ?")) return;
        await enregistrer(donnees.filter(x=>x.id!==a.id),JSON.stringify(donnees));
    }
    formulaire.addEventListener("submit",event=>{
        event.preventDefault();
        if(!pret || occupe || versionEdition===null) return;
        const n=nom.value.trim(), j=Number(jour.value), m=Number(mois.value), y=annee.value ? Number(annee.value):null;
        const date=new Date(2000,m-1,j); if(y!==null) date.setFullYear(y);
        if(!n || !Number.isInteger(j) || !Number.isInteger(m) || date.getMonth()!==m-1 || date.getDate()!==j || (y!==null && (!Number.isInteger(y)||y<1||y>new Date().getFullYear()||date>new Date()))) {message.textContent="Vérifie le nom et la date de naissance.";return;}
        const a={id:edition || crypto.randomUUID(),nom:n,jour:j,mois:m,annee:y};
        const base=JSON.parse(versionEdition);
        enregistrer(edition ? base.map(x=>x.id===edition?a:x):[...base,a],versionEdition);
    });
    document.getElementById("annuler-anniversaire").addEventListener("click",()=>charger());
    db.auth.onAuthStateChange((event,session)=>{
        if(!session || (compte && compte!==session.user.id)) {
            generation++; donnees=[]; compte=null; pret=false; occupe=false; fenetre.hidden=true; rappel.hidden=true; statut.textContent=""; afficherListe(); verrouiller(false); afficherRappels();
        }
        if(session) setTimeout(charger,0);
    });
    window.addEventListener("focus",charger);
    document.addEventListener("visibilitychange",()=>{if(!document.hidden) charger();});
    setInterval(()=>{if(!document.hidden) { afficherRappels(); charger(); }},15000);
    // Affichage annuel, sans créer de rendez-vous ni de tâches.
    function anniversairesDuJour(date) {
        const [a,m,j] = date.split("-").map(Number);
        return donnees.filter(x => {
            if (x.annee && a < x.annee) return false;
            const dernier = new Date(a,x.mois,0).getDate();
            return x.mois === m && Math.min(x.jour,dernier) === j;
        });
    }
    function texteAnniversaires(date) {
        const a = Number(date.slice(0,4));
        return anniversairesDuJour(date).map(x => x.nom + (x.annee ? " ("+(a-x.annee)+" ans)" : "")).join(" · ");
    }
    function ligneRappel(element,date) {
        const texte = texteAnniversaires(date);
        element.replaceChildren();
        element.hidden = !texte;
        if (!texte) return;
        element.innerHTML = gateau;
        const span = document.createElement("span");
        span.textContent = "Anniversaire : " + texte;
        element.append(span);
    }
    const detail = document.createElement("div");
    detail.className = "rappel-anniversaire-accueil";
    detail.style.marginBottom = "10px";
    detail.hidden = true;
    document.getElementById("liste-rdv-agenda").before(detail);
    const grille = document.getElementById("grille-agenda");
    const styleRappels = document.createElement("style");
    styleRappels.textContent = `.marque-anniversaire {display:inline-flex;color:#956477;align-items:center;margin-left:3px;vertical-align:middle} .marque-anniversaire svg {width:13px;height:13px} .jour-selectionne-agenda .marque-anniversaire {color:white} .rappel-anniversaire-accueil span {overflow-wrap:anywhere;min-width:0}`;
    document.head.append(styleRappels);
    function afficherRappels() {
        ligneRappel(rappel,dateLocale());
        ligneRappel(detail,jourSelectionneAgenda);
        grille.querySelectorAll(".jour-agenda").forEach(b => {
            const numero = b.firstElementChild;
            if (!numero) return;
            const j = Number(numero.firstChild?.textContent);
            if (!Number.isInteger(j) || j<1 || j>31) return;
            const date = dateLocale(new Date(moisAgenda.getFullYear(),moisAgenda.getMonth(),j));
            const texte = texteAnniversaires(date);
            let marque = numero.querySelector(".marque-anniversaire");
            if (!texte) { marque?.remove(); return; }
            if (!marque) {
                marque = document.createElement("span");
                marque.className = "marque-anniversaire";
                marque.innerHTML = gateau;
                numero.append(marque);
            }
            marque.title = "Anniversaire : " + texte;
            marque.setAttribute("aria-label",marque.title);
        });
    }
    // Observer uniquement la reconstruction de la grille, pas nos propres icônes.
    new MutationObserver(afficherRappels).observe(grille,{childList:true});
    document.querySelectorAll('nav button').forEach(b=>b.addEventListener('click',()=>{afficherRappels();charger();}));
    afficherRappels();
    rendreListe(); charger();
})();
