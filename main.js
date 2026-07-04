const slides = document.querySelector(".slides");
const banners = document.querySelectorAll(".banner");
const next = document.querySelector(".arrow.right");
const prev = document.querySelector(".arrow.left");

let index = 0;
const total = banners.length;

function showSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

next.addEventListener("click", () => {
    index++;
    if (index >= total) {
        index = 0;
    }
    showSlide();
});

prev.addEventListener("click", () => {
    index--;
    if (index < 0) {
        index = total - 1;
    }
    showSlide();
});


/* AUTO SLIDER */

setInterval(() => {
    index++;
    if (index >= total) {
        index = 0;
    }
    showSlide();
}, 3000);




const cardList = document.querySelector(".card-list");
const cards = document.querySelectorAll(".card");

const nextBtn = document.querySelector(".card-arrow.right");
const prevBtn = document.querySelector(".card-arrow.left");

const slider = document.querySelector(".card-slider");

let position = 0;

const cardWidth = cards[0].offsetWidth + 20; // card width + gap
const visibleWidth = slider.offsetWidth;

const maxScroll = (cards.length * cardWidth) - visibleWidth;

function updateArrows() {

    if (position <= 0) {
        prevBtn.classList.add("hide");
    } else {
        prevBtn.classList.remove("hide");
    }

    if (position >= maxScroll) {
        nextBtn.classList.add("hide");
    } else {
        nextBtn.classList.remove("hide");
    }

}

nextBtn.addEventListener("click", () => {

    position += cardWidth;

    if (position > maxScroll) {
        position = maxScroll;
    }

    cardList.style.transform = `translateX(-${position}px)`;

    updateArrows();

});

prevBtn.addEventListener("click", () => {

    position -= cardWidth;

    if (position < 0) {
        position = 0;
    }

    cardList.style.transform = `translateX(-${position}px)`;

    updateArrows();

});

updateArrows();


