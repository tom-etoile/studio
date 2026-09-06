function normalizeAnswer(value) {
    return value.trim().toUpperCase();
}

function revealOnAnswer({ formId, inputId, errorId, resultId, answer, focusId }) {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    const result = document.getElementById(resultId);

    input.addEventListener("input", () => {
        error.hidden = true;
        input.removeAttribute("aria-invalid");
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        const userAnswer = input.value.trim();
        const isHalfWidthAlphabet = /^[A-Za-z]+$/.test(userAnswer);

        if (!isHalfWidthAlphabet || normalizeAnswer(userAnswer) !== answer) {
            error.hidden = false;
            input.setAttribute("aria-invalid", "true");
            input.focus();
            input.select();
            return;
        }

        error.hidden = true;
        input.removeAttribute("aria-invalid");
        form.hidden = true;
        result.hidden = false;

        const focusTarget = focusId ? document.getElementById(focusId) : result;
        focusTarget.focus();
    });
}

revealOnAnswer({
    formId: "tour-form",
    inputId: "tour-answer",
    errorId: "tour-error",
    resultId: "tour-result",
    answer: "TOUR",
    focusId: "sael-answer"
});

revealOnAnswer({
    formId: "sael-form",
    inputId: "sael-answer",
    errorId: "sael-error",
    resultId: "sael-result",
    answer: "SAEL"
});
