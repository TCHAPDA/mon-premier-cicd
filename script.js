document.addEventListener("DOMContentLoaded", () => {
    const runBtn = document.getElementById("run-pipeline-btn");
    const steps = document.querySelectorAll(".step");
    const deployTime = document.getElementById("deploy-time");

    // Affiche la date/heure actuelle de chargement
    const now = new Date();
    deployTime.textContent = now.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

    // Simulation interactive d'un pipeline CI/CD
    runBtn.addEventListener("click", async () => {
        runBtn.disabled = true;
        runBtn.textContent = "Exécution du pipeline...";

        // Réinitialiser les étapes
        steps.forEach(step => {
            step.className = "step";
            step.querySelector(".status").textContent = "⏳ En attente";
        });

        for (const step of steps) {
            step.classList.add("running");
            step.querySelector(".status").textContent = "⚙️ En cours...";
            await new Promise(resolve => setTimeout(resolve, 750));
            step.classList.remove("running");
            step.classList.add("success");
            step.querySelector(".status").textContent = "✅ Validé";
        }

        runBtn.textContent = "Relancer le pipeline CI/CD";
        runBtn.disabled = false;
    });
});
