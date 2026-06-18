function playGame(userChoice) {
    let choices = ["Stone", "Paper", "Scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    let computerChoice = choices[randomIndex];
    document.getElementById("userChoice").innerText =
        "Your Choice: " + userChoice;
    document.getElementById("computerChoice").innerText =
        "Computer Choice: " + computerChoice;
    let result = "";
    if (userChoice === computerChoice) {
        result = "It's a Draw!";
    }
    else if (
        (userChoice === "Stone" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Stone") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You Win! 🎉";
    }
    else {
        result = "Computer Wins! 😢";
    }
    document.getElementById("winner").innerText = result;
}