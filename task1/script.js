const slideImage = document.querySelector(".slide-image");
const slides = [
    "../assets/slide1.jpg",
    "../assets/slide2.jpg",
    "../assets/slide3.jpg"
];
let currentSlide = 0;

function showSlide(direction) {
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    slideImage.src = slides[currentSlide];
}

document.querySelector(".previous").addEventListener("click", () => showSlide(-1));
document.querySelector(".next").addEventListener("click", () => showSlide(1));

document.querySelector(".contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    document.querySelector(".form-message").textContent = `${name}, данные проверены. Отправка формы на сайте не настроена.`;
});
