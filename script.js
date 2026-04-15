// On attend que le DOM soit chargé pour éviter les erreurs d'éléments non trouvés
document.addEventListener("DOMContentLoaded", () => {
    console.log("Bienvenue sur MadaTour 🌴");

    // --- 1. GESTION DU MODE SOMBRE (AVEC MÉMOIRE) ---
    const btnDark = document.querySelector("#darkModeBtn"); // Assurez-vous d'avoir cet ID
    const currentTheme = localStorage.getItem("theme");

    if (currentTheme === "dark") {
        document.body.classList.add("dark");
    }

    window.modeSombre = () => {
        document.body.classList.toggle("dark");
        const theme = document.body.classList.contains("dark") ? "dark" : "light";
        localStorage.setItem("theme", theme);
    };

    // --- 2. NAVIGATION ET ACTIONS ---
    window.decouvrir = () => {
        const target = document.getElementById("destinations");
        if (target) target.scrollIntoView({ behavior: "smooth" });
    };

    window.voirPlus = (lieu) => {
        alert(`Découvrez plus sur : ${lieu} 🌍`);
    };

    // --- 3. ANIMATION AU SCROLL (INTERSECTION OBSERVER) ---
    // Plus performant que window.addEventListener("scroll")
    const appearanceOptions = {
        threshold: 0.15, // Se déclenche quand 15% de la carte est visible
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // On arrête d'observer une fois animé
            }
        });
    }, appearanceOptions);

    document.querySelectorAll(".card").forEach(card => observer.observe(card));

    // --- 4. EFFETS DE SURVOL (GESTION VIA CSS PRÉFÉRABLE) ---
    // Astuce : Il vaut mieux gérer le scale(1.1) directement en CSS (:hover) 
    // mais voici comment l'optimiser en JS si besoin :
    document.querySelectorAll("button").forEach(btn => {
        btn.style.transition = "transform 0.3s ease"; 
    });
});