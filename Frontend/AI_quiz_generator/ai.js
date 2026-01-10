let quiz = [];
let index = 0;
let answers = [];

// Read file
document.getElementById("fileInput").addEventListener("change", function () {
    const reader = new FileReader();
    reader.onload = () => document.getElementById("notes").value = reader.result;
    reader.readAsText(this.files[0]);
});

// Generate quiz from text
function generateQuiz() {
    const text = document.getElementById("notes").value.trim();
    if (!text) {
        alert("Please upload or paste study material");
        return;
    }

    const sentences = text.split(".").filter(s => s.trim().length > 5);
    quiz = [];

    // MCQ
    if (sentences.length > 0) {
        const words = sentences[0].trim().split(" ");
        quiz.push({
            type: "MCQ",
            question: "What is " + words[3] + "?",
            options: [words[3], words[7] || "Option", "None"],
            answer: words[3]
        });
    }

    // True / False
    if (sentences.length > 1) {
        quiz.push({
            type: "TF",
            question: sentences[1].trim(),
            answer: "True"
        });
    }

    // Short Answer
    if (sentences.length > 2) {
        const w = sentences[2].trim().split(" ")[0];
        quiz.push({
            type: "SA",
            question: "Explain " + w,
            answer: w
        });
    }

    answers = new Array(quiz.length);
    index = 0;
    document.getElementById("navigation").style.display = "block";
    show();
}

// Display question
function show() {
    const q = quiz[index];
    let html = `<div class="question">
                <h3>Question ${index + 1} of ${quiz.length}</h3>
                <p>${q.question}</p>`;

    if (q.type === "MCQ") {
        q.options.forEach(o => {
            html += `<input type="radio" name="ans" value="${o}"
                ${answers[index] === o ? "checked" : ""}> ${o}<br>`;
        });
    } 
    else if (q.type === "TF") {
        ["True", "False"].forEach(o => {
            html += `<input type="radio" name="ans" value="${o}"
                ${answers[index] === o ? "checked" : ""}> ${o}<br>`;
        });
    } 
    else {
        html += `<input type="text" value="${answers[index] || ""}"
                oninput="answers[${index}] = this.value">`;
    }

    html += "</div>";
    document.getElementById("quiz").innerHTML = html;
}

// Navigation
function next() {
    save();
    if (index < quiz.length - 1) {
        index++;
        show();
    }
}

function prev() {
    save();
    if (index > 0) {
        index--;
        show();
    }
}

function save() {
    const selected = document.querySelector('input[name="ans"]:checked');
    if (selected) answers[index] = selected.value;
}

// Submit quiz
function submitQuiz() {
    save();
    let score = 0;
    let resultHTML = "";

    quiz.forEach((q, i) => {
        if (answers[i] &&
            answers[i].toLowerCase().includes(q.answer.toLowerCase())) {
            score++;
            resultHTML += `<p class="correct">Q${i + 1}: Correct</p>`;
        } else {
            resultHTML += `<p class="wrong">Q${i + 1}: Wrong (Correct: ${q.answer})</p>`;
        }
    });

    document.getElementById("quiz").innerHTML = "";
    document.getElementById("navigation").style.display = "none";
    document.getElementById("result").innerHTML =
        `<h2>Score: ${score}/${quiz.length}</h2>` + resultHTML;
}
