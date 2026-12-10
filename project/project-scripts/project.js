const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;

document.getElementById("lastModified").textContent = document.lastModified;

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#primary-nav");

function toggleMenu() {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);
}

menuButton.addEventListener("click", toggleMenu);

const suggestionForm = document.querySelector("#suggestion-form");

if (suggestionForm) {
    suggestionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const visitorName = document.querySelector("#visitor-name").value;
        const gameName = document.querySelector("#game-name").value;
        const gameCategory = document.querySelector("#game-category").value;
        const reason = document.querySelector("#reason").value;

        const suggestion = {
            name: visitorName,
            game: gameName,
            category: gameCategory,
            reason: reason
        };

        let suggestions = JSON.parse(localStorage.getItem("gameSuggestions")) || []

        suggestions.push(suggestion);

        localStorage.setItem("gameSuggestions", JSON.stringify(suggestions));

        window.location.href = "confirmation.html";
    });
}

const favoriteButtons = document.querySelectorAll(".favorite-button");

favoriteButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const game = button.dataset.game;
        let favorites = JSON.parse(localStorage.getItem("favoriteGames")) || [];
        if (favorites.includes(game)) {
            favorites = favorites.filter(function (favorite) {
                return favorite !== game;
            });
        } else {
            favorites.push(game);
        }
        localStorage.setItem("favoriteGames", JSON.stringify(favorites));
        displayFavorites();
    });
});

function displayFavorites() {
    const favoriteList = document.querySelector("#favorite-list");

    if (!favoriteList) {
        return;
    }

    const favorites = JSON.parse(localStorage.getItem("favoriteGames")) || [];

    favoriteButtons.forEach(function (button) {
        const game = button.dataset.game;

        if (favorites.includes(game)) {
            button.textContent = "Remove from Favorites";
        } else {
            button.textContent = "Add to Favorites";
        }
    });

    favoriteList.innerHTML = "";

    favorites.forEach(function (game) {
        const listItem = document.createElement("li");
        listItem.textContent = game;
        favoriteList.appendChild(listItem);
    });
}

displayFavorites();