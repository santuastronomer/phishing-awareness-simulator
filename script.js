let score = 0;
let total = 0;

function checkAnswer(answer) {

    total++;

    const result = document.getElementById("result");
    const scoreElement = document.getElementById("score");
    const totalElement = document.getElementById("total");

    result.classList.remove("hidden", "correct", "incorrect");

    if (answer === "phishing") {

        score++;

        result.classList.add("correct");

        result.innerHTML = `
            ✅ Correct! This is a phishing email.
            <br><br>
            <strong>Why?</strong>
            The message creates urgency, uses a suspicious sender,
            asks the user to verify an account, and contains a
            potentially suspicious link.
        `;

    } else {

        result.classList.add("incorrect");

        result.innerHTML = `
            ❌ Incorrect.
            <br><br>
            This simulated email contains several phishing indicators:
            urgency, suspicious sender information, and a request
            to verify an account through a link.
        `;
    }

    scoreElement.textContent = score;
    totalElement.textContent = total;
}

function resetQuiz() {

    score = 0;
    total = 0;

    document.getElementById("score").textContent = "0";
    document.getElementById("total").textContent = "0";

    const result = document.getElementById("result");

    result.classList.add("hidden");
    result.classList.remove("correct", "incorrect");
    result.innerHTML = "";
}

document.getElementById("suspiciousLink").addEventListener("click", function() {

    alert(
        "⚠️ Awareness Demo\n\n" +
        "Never click suspicious links without verifying the sender and destination."
    );

});