function toggleProfile() {
    document.getElementById("profileBox").classList.toggle("hidden");
}

function saveProfile() {
    localStorage.setItem("name", document.getElementById("name").value);
    localStorage.setItem("age", document.getElementById("age").value);
    localStorage.setItem("gender", document.getElementById("gender").value);
}

window.onload = function () {
    document.getElementById("name").value = localStorage.getItem("name") || "";
    document.getElementById("age").value = localStorage.getItem("age") || "";
    document.getElementById("gender").value = localStorage.getItem("gender") || "";
};

// SINGLE PLAYER
function showSingle() {
    displayGames(["Sudoku", "Quiz"]);
}

// MULTIPLAYER
function showMulti() {
    displayGames(["Tic Tac Toe"]);
}

// DISPLAY
function displayGames(games) {
    let area = document.getElementById("gameArea");
    area.innerHTML = "";

    games.forEach(game => {
        let box = document.createElement("div");
        box.className = "game-box";
        box.innerText = game;

        box.onclick = function () {
            if (game === "Tic Tac Toe") window.location.href = "tictactoe.html";
            else if (game === "Sudoku") window.location.href = "sudoku.html";
            else if (game === "Quiz") window.location.href = "quiz.html";
        };

        area.appendChild(box);
    });
}