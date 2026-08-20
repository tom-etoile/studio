const correctInitialAnswer = "アカイロ";
const correctFinalAnswer = "ブンコボン";

const initialForm = document.getElementById("initial-answer-form");
const finalForm = document.getElementById("final-answer-form");

function normalizeAnswer(value) {
    return value
        .trim()
        .replace(/\s+/g, "")
        .replace(/[ぁ-ん]/g, char => String.fromCharCode(char.charCodeAt(0) + 0x60));
}

function show(elementId) {
    document.getElementById(elementId).hidden = false;
}

function hide(elementId) {
    document.getElementById(elementId).hidden = true;
}

initialForm.addEventListener("submit", event => {
    event.preventDefault();
    const userAnswer = normalizeAnswer(document.getElementById("initial-answer").value);

    if (userAnswer === correctInitialAnswer) {
        initialForm.hidden = true;
        show("initial-answer-result");
        show("final-question");
        hide("incorrect-initial-result");
        document.getElementById("final-question").scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
        show("incorrect-initial-result");
    }
});

finalForm.addEventListener("submit", event => {
    event.preventDefault();
    const userAnswer = normalizeAnswer(document.getElementById("final-answer").value);

    if (userAnswer === correctFinalAnswer) {
        finalForm.hidden = true;
        show("final-answer-result");
        hide("incorrect-final-result");
    } else {
        show("incorrect-final-result");
    }
});
