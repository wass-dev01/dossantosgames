const grid = document.getElementById("grid");
const player = document.getElementById("player");
const frame = document.getElementById("gameFrame");
const header = document.querySelector("header");

function launchGame(url) {
    grid.style.display = "none";
    header.style.display = "none";
    player.style.display = "block";
    frame.src = url;
}

function goBack() {
    frame.src = "";
    player.style.display = "none";
    grid.style.display = "grid";
    header.style.display = "block";
}
