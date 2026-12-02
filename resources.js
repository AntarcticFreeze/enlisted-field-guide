const readinessForm = document.getElementById("readiness-form");
const readinessStatus = document.getElementById("readiness-status");

readinessForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const faction = document.getElementById("checklist-faction").value;
    const checks = readinessForm.querySelectorAll(
        'input[name="preparation"]'
    );
    const completed = readinessForm.querySelectorAll(
        'input[name="preparation"]:checked'
    ).length;

    if (completed === checks.length) {
        readinessStatus.textContent =
            `${faction}: ${completed} of ${checks.length} checks complete. ` +
            "Your preparation checklist is complete!";
    } else {
        readinessStatus.textContent =
            `${faction}: ${completed} of ${checks.length} checks complete. ` +
            "Review the remaining items before entering a match.";
    }
});