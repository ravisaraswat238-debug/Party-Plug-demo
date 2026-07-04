const upcoming = document.querySelector('.upcoming-btn');
const past = document.querySelector('.past-btn');

upcoming.addEventListener("click", () => {
    upcoming.classList.add("active-option");
    past.style.background = "transparent";
    past.classList.remove("active-option");
    upcoming.style.background = "white";
});

past.addEventListener("click", () => {
    past.classList.add("active-option");
    upcoming.style.background = "transparent"
    upcoming.classList.remove("active-option");
    past.style.background = "white";
});