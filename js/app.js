document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("rp-modal");
    const form = document.getElementById("rp-setup-form");

    // Vérifier si le joueur s'est déjà enregistré localement
    const savedProfile = localStorage.getItem("shinobi_profile");

    if (!savedProfile) {
        // Si aucun profil, on force l'ouverture du parchemin d'inscription
        modal.classList.remove("hidden");
    }

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const profile = {
                prenom: document.getElementById("setup-prenom").value,
                nom: document.getElementById("setup-nom").value,
                surnom: document.getElementById("setup-surnom").value || "Aucun Surnom",
                useSurnom: document.getElementById("setup-use-surnom").checked,
                village: "KONOHA",
                rang: "Genin"
            };

            // Sauvegarde dans le stockage du navigateur (persiste après actualisation)
            localStorage.setItem("shinobi_profile", JSON.stringify(profile));
            
            // Petit effet sonore d'envol ou de jutsu optionnel
            const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav'); 
            audio.play().catch(() => {});

            modal.classList.add("hidden");
            window.location.reload(); // Actualise pour appliquer le profil partout
        });
    }
});