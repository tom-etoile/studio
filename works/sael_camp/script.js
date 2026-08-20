function normalizeAnswer(value) {
    return value.trim().normalize("NFKC").toUpperCase();
}

function revealOnAnswer({ formId, inputId, resultId, answer, focusId }) {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    const result = document.getElementById(resultId);

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (normalizeAnswer(input.value) !== answer) {
            input.focus();
            input.select();
            return;
        }

        form.hidden = true;
        result.hidden = false;

        const focusTarget = focusId ? document.getElementById(focusId) : result;
        focusTarget.focus();
    });
}

revealOnAnswer({
    formId: "tour-form",
    inputId: "tour-answer",
    resultId: "tour-result",
    answer: "TOUR",
    focusId: "sael-answer"
});

revealOnAnswer({
    formId: "sael-form",
    inputId: "sael-answer",
    resultId: "sael-result",
    answer: "SAEL"
});
