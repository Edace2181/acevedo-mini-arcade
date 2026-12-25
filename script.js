

// Voice 1
function speakShake() {
    const msg = new SpeechSynthesisUtterance("Shake shake shake!");
    msg.pitch = 1.2;
    msg.rate = 1.1;
    msg.volume = 1;
    if ("speechSynthesis" in window) speechSynthesis.speak(msg);
}

// Voice 2
function speakFuture() {
    const msg = new SpeechSynthesisUtterance("Ohhh I see the future...");
    msg.pitch = 1.1;
    msg.rate = 0.95;
    msg.volume = 1;
    if ("speechSynthesis" in window) speechSynthesis.speak(msg);
}

function ask8Ball() {
    let name = document.getElementById("name").value.trim();
    let question = document.getElementById("question").value.trim();
    let output = document.getElementById("output");
    let ball = document.getElementById("ball");
    let shakeSound = document.getElementById("shakeSound");

    if (question === "") {
        output.innerHTML = "You need to ask a question!";
        output.classList.add("visible");
        return;
    }

    const answers = [
        "Yes - definitely",
        "It is decidedly so",
        "Without a doubt",
        "Reply hazy, try again",
        "Ask again later",
        "Better not tell you now",
        "My sources say no",
        "Outlook not so good",
        "Very doubtful"
    ];

    if (shakeSound) { shakeSound.currentTime = 0; shakeSound.play().catch(() => {}); }
    speakShake();

    ball.classList.remove("spin", "shake");
    void ball.offsetWidth;

    ball.classList.add("shake");

    setTimeout(() => {
        ball.classList.remove("shake");
        ball.classList.add("spin");
    }, 300);

    setTimeout(() => {
        speakFuture();
    }, 600);

    const answer = answers[Math.floor(Math.random() * answers.length)];

    let response = "";
    response += name === "" 
        ? `<strong>Question:</strong> ${question}<br>`
        : `<strong>${name} asks:</strong> ${question}<br>`;
    response += `<strong>Magic 8-Ball says:</strong> ${answer}`;

    output.classList.remove("visible");
    setTimeout(() => {
        output.textContent = response.replace(/<[^>]*>/g, " ");
        output.classList.add("visible");
    }, 1500);
}

document.getElementById("ball")?.addEventListener("click", ask8Ball);
document.getElementById("askButton")?.addEventListener("click", ask8Ball);
