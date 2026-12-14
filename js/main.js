const filters = document.querySelectorAll(".filter");
const projectItems = document.querySelectorAll(".project-item");

filters.forEach((button) => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;

        filters.forEach((b) => b.classList.toggle("active", b === button));

        projectItems.forEach((item) => {
            const show = category === "all" || item.dataset.cat === category;
            item.classList.toggle("hidden", !show);
        });
    });
});

const stackItems = document.querySelectorAll(".stack-item");

stackItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
        projectItems.forEach((project) => {
            project.classList.toggle("highlight", project.dataset.lang === item.dataset.lang);
        });
    });

    item.addEventListener("mouseleave", () => {
        projectItems.forEach((project) => project.classList.remove("highlight"));
    });
});
