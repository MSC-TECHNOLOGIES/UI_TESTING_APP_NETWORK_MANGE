(function () {
    const helpBtn = document.getElementById("helpBtn");
    const modal = document.getElementById("versionModal");
    const closeBtn = document.getElementById("closeVersionModal");

    if (!helpBtn || !modal) return;

    function openModal() {
        modal.classList.remove("hidden");
    }

    function closeModal() {
        modal.classList.add("hidden");
    }

    helpBtn.addEventListener("click", openModal);
    helpBtn.setAttribute("role", "button");
    helpBtn.setAttribute("tabindex", "0");
    helpBtn.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal();
        }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) {
            closeModal();
        }
    });
})();
