
function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("th-TH", {
            hour12: false
        });
}

setInterval(updateClock, 1000);
updateClock();

function playLuckyNumber() {
    const number = Math.floor(Math.random() * 100) + 1;

    document.getElementById("lucky-result").textContent = number;
}
