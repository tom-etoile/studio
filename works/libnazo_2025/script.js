const answers = {
    "01": [
        "AREA",
        "Area",
        "area"
    ],
    "02": [
        "CASH",
        "Cash",
        "cash"
    ],
    "03": [
        "カシカリ",
        "かしかり",
        "貸し借り",
        "ｶｼｶﾘ"
    ],
    "04": [
        "ケダマ",
        "けだま",
        "毛玉",
        "ｹﾀﾞﾏ"
    ],
    "05": [
        "Young",
        "young",
        "YOUNG",
        "ヤング"
    ],
    "06": [
        "LIBRARY",
        "library",
        "Library",
        "ライブラリー",
        "ライブラリ",
        "図書館"
    ]
};

function normalizeAnswer(value) {
    return value
        .trim()
        .normalize("NFKC")
        .replace(/\s+/g, "")
        .replace(/[ぁ-ん]/g, char => String.fromCharCode(char.charCodeAt(0) + 0x60))
        .toUpperCase();
}

function normalizeList(list) {
    return list.map(normalizeAnswer);
}

document.querySelectorAll(".stage-answer-form").forEach(form => {
    form.addEventListener("submit", event => {
        event.preventDefault();

        const stage = form.dataset.stage;
        const panel = form.closest(".stage-side");
        const input = form.querySelector("input");
        const userAnswer = normalizeAnswer(input.value);
        const correctAnswers = normalizeList(answers[stage] || []);
        const correct = panel.querySelector('[data-result="correct"]');
        const incorrect = panel.querySelector('[data-result="incorrect"]');

        if (correctAnswers.includes(userAnswer)) {
            form.hidden = true;
            correct.hidden = false;
            incorrect.hidden = true;
        } else {
            incorrect.hidden = false;
        }
    });
});
