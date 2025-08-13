let secretNumber = Math.floor(Math.random() * 100) + 1;
let chancesLeft = 10;
console.log(secretNumber);
document.getElementById("submitGuess").addEventListener("click", function() {
    let guess = Number(document.getElementById("guessInput").value);
    let feedback = document.getElementById("feedback");
    let chancesDisplay = document.getElementById("chances");

    if (!guess || guess < 1 || guess > 100) {
        feedback.textContent = "Please enter a number between 1 and 100!";
        return;
    }

    chancesLeft--;
    chancesDisplay.textContent = chancesLeft;

    if (guess === secretNumber) {
        window.location.href = "win.html";
    } else if (chancesLeft === 0) {
        window.location.href = "lose.html";
    } else if (guess > secretNumber) {
        feedback.textContent = "Too High! Try a smaller number.";
    } else {
        feedback.textContent = "Too Low! Try a larger number.";
    }
});
