const photos = document.querySelectorAll(".gallery-grid img");

const modal = document.getElementById("photoModal");
const bigPhoto = document.getElementById("bigPhoto");
const closePhoto = document.getElementById("closePhoto");

photos.forEach(photo => {
    photo.addEventListener("click", () => {
        modal.style.display = "flex";
        bigPhoto.src = photo.src;
    });
});

closePhoto.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
function searchSite() {
    const input = document.getElementById("searchInput");
    const result = document.getElementById("searchResult");

    const query = input.value.toLowerCase().trim();

    const pages = [
        { name: "Океаны", url: "ocean.html", words: ["океан", "тихий", "атлантический", "индийский"] },
        { name: "Морские обитатели", url: "animals.html", words: ["кит", "дельфин", "медуза", "рыбы", "черепаха"] },
        { name: "Подводный мир", url: "underwater.html", words: ["рифы", "глубины", "подводный"] },
        { name: "Галерея", url: "gallery.html", words: ["фото", "фотографии", "галерея"] }
    ];

    const found = pages.find(page =>
        page.words.some(word => word.includes(query) && query.length > 0)
    );

    if (found) {
        result.innerHTML = "Найден раздел: " + found.name;
        setTimeout(() => {
            window.location.href = found.url;
        }, 1000);
    } else {
        result.textContent = "Ничего не найдено. Попробуй другое слово.";
    }
}
const quizForm = document.getElementById("quizForm");

if (quizForm) {
    quizForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let score = 0;

        for (let i = 1; i <= 5; i++) {
            const answer = document.querySelector(
                `input[name="q${i}"]:checked`
            );

            if (!answer) {
                document.getElementById("result").textContent =
                    "Ответь на все вопросы!";
                return;
            }

            score += Number(answer.value);
        }

        document.getElementById("result").textContent =
            `Твой результат: ${score} из 5!`;
    });
}
