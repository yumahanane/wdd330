const countdownDisplay = document.getElementById("countdown");
const startButton = document.getElementById("startButton");

let timeLeft = 10;

startButton.addEventListener("click", () => {
    const countInterval = setInterval(count, 1000);
    timeLeft = 10; // to reset the time eveytime the button is clicked
    function count() {
        if (timeLeft >= 0) {
            countdownDisplay.textContent = timeLeft;
            timeLeft--;
        } else {
            countdownDisplay.textContent = "Time's up!"
            clearInterval(countInterval); // to make the counting stop
        }
    };

});
