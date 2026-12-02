// База вопросов (10 вопросов по истории, географии и культуре Сарапула)
const questions = [
    {
        question: "На берегу какой реки стоит город Сарапул?",
        answers: [
            { text: "Волга", correct: false },
            { text: "Кама", correct: true },
            { text: "Вятка", correct: false },
            { text: "Белая", correct: false }
        ],
        fact: "Сарапул расположен на правом берегу реки Камы."
    },
    {
        question: "Кто из знаменитых женщин-офицеров жил в Сарапуле?",
        answers: [
            { text: "Надежда Дурова", correct: true },
            { text: "Василиса Кожина", correct: false },
            { text: "Марина Раскова", correct: false },
            { text: "Екатерина Дашкова", correct: false }
        ],
        fact: "Надежда Дурова — первая в русской армии женщина-офицер («кавалерист-девица»), провела в Сарапуле детские и последние годы жизни."
    },
    {
        question: "Какое здание является одной из главных архитектурных визитных карточек города?",
        answers: [
            { text: "Дача Башенина", correct: true },
            { text: "Зимний дворец", correct: false },
            { text: "Дом Севастьянова", correct: false },
            { text: "Замок Гарибальди", correct: false }
        ],
        fact: "Дача городского головы Павла Башенина построена в 1909 году в стиле модерн с элементами готики."
    },
    {
        question: "Какая рыба изображена на историческом гербе Сарапула?",
        answers: [
            { text: "Стерлядь", correct: true },
            { text: "Осётр", correct: false },
            { text: "Судак", correct: false },
            { text: "Щука", correct: false }
        ],
        fact: "Слово «сарапул» в переводе с чувашского означает «жёлтая рыба» — так в старину называли стерлядь, которой славилась Кама в этих местах."
    },
    {
        question: "В каком году Сарапул получил статус уездного города по указу Екатерины II?",
        answers: [
            { text: "1780", correct: true },
            { text: "1703", correct: false },
            { text: "1812", correct: false },
            { text: "1861", correct: false }
        ],
        fact: "В 1780 году в ходе губернской реформы Екатерины II дворцовое село Вознесенское было переименовано в уездный город Сарапул Вятского наместничества."
    },
    {
        question: "Какое производство принесло Сарапулу всероссийскую славу в XIX — начале XX века?",
        answers: [
            { text: "Кожевенно-обувное", correct: true },
            { text: "Оружейное", correct: false },
            { text: "Часовое", correct: false },
            { text: "Стеклодувное", correct: false }
        ],
        fact: "Сарапул называли «обувной столицей Прикамья»: местные фабрики шили сапоги для русской армии и всей страны."
    },
    {
        question: "Экспонаты каких знаменитых музеев тайно хранились в Сарапуле в годы Великой Отечественной войны?",
        answers: [
            { text: "Пригородных дворцов Ленинграда", correct: true },
            { text: "Третьяковской галереи", correct: false },
            { text: "Московского Кремля", correct: false },
            { text: "Одесского художественного музея", correct: false }
        ],
        fact: "В 1941–1945 годах в здании музея и Вознесенского собора бережно сохранили десятки тысяч ценностей из Петергофа, Царского Села, Павловска и Гатчины."
    },
    {
        question: "Как называется главная обзорная площадка Сарапула с видом на Каму и заречные дали?",
        answers: [
            { text: "Гора Урал", correct: true },
            { text: "Лысая гора", correct: false },
            { text: "Соколиная гора", correct: false },
            { text: "Поклонная гора", correct: false }
        ],
        fact: "С горы Урал открывается панорама на реку Каму, острова и историческую часть города. По легенде, отсюда начинался путь на Урал."},
    {
        question: "Какая известная кондитерская фабрика работает в Сарапуле с 1936 года?",
        answers: [
            { text: "«Сарапульская кондитерская фабрика»", correct: true },
            { text: "«Красный Октябрь»", correct: false },
            { text: "«Рот Фронт»", correct: false },
            { text: "«Акконд»", correct: false }
        ],
        fact: "Сарапульская кондитерская фабрика славится своими конфетами «Птичье молоко», грильяжем и зефиром далеко за пределами Удмуртии."
    },
    {
        question: "Какой статус получил исторический центр Сарапула в 2010 году?",
        answers: [
            { text: "Историческое поселение федерального значения", correct: true },
            { text: "Наукоград", correct: false },
            { text: "Город-герой", correct: false },
            { text: "Курорт федерального значения", correct: false }
        ],
        fact: "Сарапул — единственный город в Удмуртии, включённый в перечень исторических поселений федерального значения благодаря сохранившейся купеческой застройке."
    }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const factText = document.getElementById("fact-text");
const nextBtn = document.getElementById("next-btn");
const scoreText = document.getElementById("score-text");

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Функция случайного перемешивания массива (алгоритм Фишера — Йетса)
function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function startQuiz() {
    shuffledQuestions = shuffleArray(questions);
    currentQuestionIndex = 0;
    score = 0;
    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");
    showQuestion();
}

function showQuestion() {
    answerButtons.innerHTML = "";
    factText.classList.add("hide");
    nextBtn.classList.add("hide");

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionNumber.innerText = `Вопрос ${currentQuestionIndex + 1} из ${shuffledQuestions.length}`;
    questionText.innerText = currentQuestion.question;

    // Перемешиваем варианты ответов для текущего вопроса
    const shuffledAnswers = shuffleArray(currentQuestion.answers);

    shuffledAnswers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", () => selectAnswer(button, answer.correct, currentQuestion.fact));
        answerButtons.appendChild(button);
    });
}

function selectAnswer(selectedBtn, isCorrect, fact) {
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(btn => {
        if (btn.dataset.correct === "true") {
            btn.classList.add("correct");
        }
        btn.disabled = true;
    });

    factText.innerText = fact;
    factText.classList.remove("hide");
    nextBtn.classList.remove("hide");
}function showResult() {
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");
    scoreText.innerText = `Ваш результат: ${score} из ${shuffledQuestions.length}`;
}