function envoyerFaucon() {
    const profileStr = localStorage.getItem("shinobi_profile");
    if (!profileStr) return alert("Veuillez d'abord configurer votre profil RP !");
    
    const profile = JSON.parse(profileStr);
    const destinataire = document.getElementById("faucon-destinataire").value;
    const message = document.getElementById("faucon-message").value;
    const delai = parseInt(document.getElementById("faucon-delai").value);
    const prioritaire = document.getElementById("faucon-prioritaire").checked;

    // Détermination de la signature selon l'option cochée par l'utilisateur
    const signatureExpediteur = profile.useSurnom ? profile.surnom : `${profile.prenom} ${profile.nom}`;

    const tempsFinal = prioritaire ? (delai / 2) : delai;

    const nouveauFaucon = {
        id: Date.now(),
        expediteur: signatureExpediteur,
        destinataire: destinataire,
        message: message,
        statut: "En route",
        tempsRestant: tempsFinal
    };

    // Sauvegarde de la lettre dans l'historique de session
    let historique = JSON.parse(localStorage.getItem("faucons_history")) || [];
    historique.unshift(nouveauFaucon);
    localStorage.setItem("faucons_history", JSON.stringify(historique));

    // Animation visuelle de l'oiseau qui décolle
    declencherAnimationOiseau();
}

function declencherAnimationOiseau() {
    const oiseau = document.createElement('div');
    oiseau.innerHTML = "🦅";
    oiseau.style.position = 'fixed';
    oiseau.style.bottom = '10%';
    oiseau.style.left = '50%';
    oiseau.style.fontSize = '4rem';
    oiseau.style.zIndex = '100';
    oiseau.style.transition = 'all 2s ease-in-out';
    document.body.appendChild(oiseau);

    setTimeout(() => {
        oiseau.style.transform = 'translate(500px, -600px) scale(0.1)';
        oiseau.style.opacity = '0';
    }, 50);

    setTimeout(() => oiseau.remove(), 2000);
}