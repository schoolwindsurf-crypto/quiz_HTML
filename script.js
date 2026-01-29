const startButton = document.getElementById('start-btn');
const nextButton = document.getElementById('next-btn');
const restartButton = document.getElementById('restart-btn');
const questionContainerElement = document.getElementById('question-container');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const quizElement = document.getElementById('quiz');
const resultElement = document.getElementById('result');
const scoreElement = document.getElementById('score');
const totalElement = document.getElementById('total');

let shuffledQuestions;
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

const questions = [
    {
        question: 'Какой тег является корневым в HTML документе?',
        answers: [
            { text: '<html>', correct: true },
            { text: '<head>', correct: false },
            { text: '<body>', correct: false },
            { text: '<!DOCTYPE>', correct: false }
        ]
    },
    {
        question: 'Где находится видимое содержимое страницы?',
        answers: [
            { text: 'Внутри <body>', correct: true },
            { text: 'Внутри <head>', correct: false },
            { text: 'Внутри <meta>', correct: false },
            { text: 'Внутри <title>', correct: false }
        ]
    },
    {
        question: 'Какой тег задаёт заголовок страницы во вкладке браузера?',
        answers: [
            { text: '<title>', correct: true },
            { text: '<h1>', correct: false },
            { text: '<header>', correct: false },
            { text: '<caption>', correct: false }
        ]
    },
    {
        question: 'Какой тег используется для создания ссылки?',
        answers: [
            { text: '<a>', correct: true },
            { text: '<link>', correct: false },
            { text: '<href>', correct: false },
            { text: '<url>', correct: false }
        ]
    },
    {
        question: 'Какой атрибут используется для адреса ссылки в теге <a>?',
        answers: [
            { text: 'href', correct: true },
            { text: 'src', correct: false },
            { text: 'action', correct: false },
            { text: 'target', correct: false }
        ]
    },
    {
        question: 'Как открыть ссылку в новой вкладке?',
        answers: [
            { text: 'target="_blank"', correct: true },
            { text: 'new="tab"', correct: false },
            { text: 'open="new"', correct: false },
            { text: 'tab="1"', correct: false }
        ]
    },
    {
        question: 'Какой тег используется для вставки разрыва строки?',
        answers: [
            { text: '<br>', correct: true },
            { text: '<hr>', correct: false },
            { text: '<break>', correct: false },
            { text: '<lb>', correct: false }
        ]
    },
    {
        question: 'Какой тег рисует горизонтальную линию?',
        answers: [
            { text: '<hr>', correct: true },
            { text: '<br>', correct: false },
            { text: '<line>', correct: false },
            { text: '<divider>', correct: false }
        ]
    },
    {
        question: 'Какой тег используется для вставки изображения?',
        answers: [
            { text: '<img>', correct: true },
            { text: '<image>', correct: false },
            { text: '<pic>', correct: false },
            { text: '<figure>', correct: false }
        ]
    },
    {
        question: 'Какой атрибут обязателен для тега <img>?',
        answers: [
            { text: 'src', correct: true },
            { text: 'href', correct: false },
            { text: 'value', correct: false },
            { text: 'action', correct: false }
        ]
    },
    {
        question: 'Какой атрибут задаёт альтернативный текст для изображения?',
        answers: [
            { text: 'alt', correct: true },
            { text: 'title', correct: false },
            { text: 'aria-label', correct: false },
            { text: 'name', correct: false }
        ]
    },
    {
        question: 'Какой тег используется для создания абзаца?',
        answers: [
            { text: '<p>', correct: true },
            { text: '<par>', correct: false },
            { text: '<text>', correct: false },
            { text: '<span>', correct: false }
        ]
    },
    {
        question: 'Какой тег делает текст курсивным?',
        answers: [
            { text: '<em>', correct: true },
            { text: '<i>', correct: false },
            { text: '<italic>', correct: false },
            { text: '<it>', correct: false }
        ]
    },
    {
        question: 'Какой тег используется для важного (семантического) выделения текста жирным?',
        answers: [
            { text: '<strong>', correct: true },
            { text: '<b>', correct: false },
            { text: '<bold>', correct: false },
            { text: '<big>', correct: false }
        ]
    },
    {
        question: 'Какой тег создает маркированный (ненумерованный) список?',
        answers: [
            { text: '<ul>', correct: true },
            { text: '<ol>', correct: false },
            { text: '<li>', correct: false },
            { text: '<list>', correct: false }
        ]
    },
    {
        question: 'Какой тег создает нумерованный список?',
        answers: [
            { text: '<ol>', correct: true },
            { text: '<ul>', correct: false },
            { text: '<li>', correct: false },
            { text: '<dl>', correct: false }
        ]
    },
    {
        question: 'Какой тег используется для элемента списка (пункта)?',
        answers: [
            { text: '<li>', correct: true },
            { text: '<ul>', correct: false },
            { text: '<ol>', correct: false },
            { text: '<item>', correct: false }
        ]
    },
    {
        question: 'Какой тег используется для создания формы?',
        answers: [
            { text: '<form>', correct: true },
            { text: '<input>', correct: false },
            { text: '<submit>', correct: false },
            { text: '<fieldset>', correct: false }
        ]
    },
    {
        question: 'Какой атрибут у <form> задаёт URL, куда отправятся данные?',
        answers: [
            { text: 'action', correct: true },
            { text: 'href', correct: false },
            { text: 'src', correct: false },
            { text: 'method', correct: false }
        ]
    },
    {
        question: 'Какой атрибут у <input> задаёт тип поля (text, password, email)?',
        answers: [
            { text: 'type', correct: true },
            { text: 'name', correct: false },
            { text: 'value', correct: false },
            { text: 'role', correct: false }
        ]
    },
    {
        question: 'Как сделать поле формы обязательным для заполнения?',
        answers: [
            { text: 'required', correct: true },
            { text: 'mandatory', correct: false },
            { text: 'need', correct: false },
            { text: 'must', correct: false }
        ]
    },
    {
        question: 'Какой тег используется для многострочного ввода текста?',
        answers: [
            { text: '<textarea>', correct: true },
            { text: '<input type="textarea">', correct: false },
            { text: '<text>', correct: false },
            { text: '<multiline>', correct: false }
        ]
    },
    {
        question: 'Какой тег создаёт выпадающий список?',
        answers: [
            { text: '<select>', correct: true },
            { text: '<dropdown>', correct: false },
            { text: '<optionlist>', correct: false },
            { text: '<list>', correct: false }
        ]
    },
    {
        question: 'Какой тег задаёт вариант внутри <select>?',
        answers: [
            { text: '<option>', correct: true },
            { text: '<item>', correct: false },
            { text: '<select-option>', correct: false },
            { text: '<value>', correct: false }
        ]
    },
    {
        question: 'Какой тег создаёт таблицу?',
        answers: [
            { text: '<table>', correct: true },
            { text: '<tab>', correct: false },
            { text: '<grid>', correct: false },
            { text: '<tr>', correct: false }
        ]
    },
    {
        question: 'Какой тег создаёт строку в таблице?',
        answers: [
            { text: '<tr>', correct: true },
            { text: '<td>', correct: false },
            { text: '<th>', correct: false },
            { text: '<row>', correct: false }
        ]
    },
    {
        question: 'Какой тег создаёт ячейку данных в таблице?',
        answers: [
            { text: '<td>', correct: true },
            { text: '<tr>', correct: false },
            { text: '<th>', correct: false },
            { text: '<cell>', correct: false }
        ]
    },
    {
        question: 'Какой тег создаёт заголовочную ячейку в таблице?',
        answers: [
            { text: '<th>', correct: true },
            { text: '<thead>', correct: false },
            { text: '<h1>', correct: false },
            { text: '<td>', correct: false }
        ]
    },
    {
        question: 'Какой тег воспроизводит аудио на странице?',
        answers: [
            { text: '<audio>', correct: true },
            { text: '<sound>', correct: false },
            { text: '<music>', correct: false },
            { text: '<mp3>', correct: false }
        ]
    },
    {
        question: 'Какой тег воспроизводит видео на странице?',
        answers: [
            { text: '<video>', correct: true },
            { text: '<movie>', correct: false },
            { text: '<media>', correct: false },
            { text: '<mp4>', correct: false }
        ]
    },
    {
        question: 'Какой тег подключает внешний CSS файл?',
        answers: [
            { text: '<link rel="stylesheet" href="...">', correct: true },
            { text: '<style src="...">', correct: false },
            { text: '<css href="...">', correct: false },
            { text: '<script rel="css">', correct: false }
        ]
    },
    {
        question: 'В каком разделе HTML обычно подключают <link> на CSS?',
        answers: [
            { text: 'Внутри <head>', correct: true },
            { text: 'Внутри <body>', correct: false },
            { text: 'Внутри <footer>', correct: false },
            { text: 'Внутри <title>', correct: false }
        ]
    },
    {
        question: 'Какой атрибут показывает подсказку при наведении на элемент?',
        answers: [
            { text: 'title', correct: true },
            { text: 'alt', correct: false },
            { text: 'tooltip', correct: false },
            { text: 'hint', correct: false }
        ]
    },
    {
        question: 'Какой семантический тег обычно используют для верхней части сайта (шапки)?',
        answers: [
            { text: '<header>', correct: true },
            { text: '<top>', correct: false },
            { text: '<head>', correct: false },
            { text: '<title>', correct: false }
        ]
    },
    {
        question: 'Какой семантический тег обычно используют для навигации?',
        answers: [
            { text: '<nav>', correct: true },
            { text: '<navigate>', correct: false },
            { text: '<menuitem>', correct: false },
            { text: '<aside>', correct: false }
        ]
    }
];

const containerElement = document.querySelector('.container');

const progressContainer = document.createElement('div');
progressContainer.className = 'progress-container';

const progressBar = document.createElement('div');
progressBar.className = 'progress-bar';
progressContainer.appendChild(progressBar);

const questionCounter = document.createElement('div');
questionCounter.className = 'question-counter';

const feedbackElement = document.createElement('div');
feedbackElement.className = 'feedback hide';

const scoreDisplayElement = document.createElement('div');
scoreDisplayElement.className = 'score-display hide';

containerElement.insertBefore(progressContainer, quizElement);
containerElement.insertBefore(questionCounter, quizElement);
questionContainerElement.appendChild(feedbackElement);
questionContainerElement.appendChild(scoreDisplayElement);

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);

nextButton.addEventListener('click', () => {
    if (!hasAnswered) return;
    currentQuestionIndex++;
    setNextQuestion();
});

function startGame() {
    score = 0;
    currentQuestionIndex = 0;
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);

    startButton.classList.add('hide');
    nextButton.classList.add('hide');
    resultElement.classList.add('hide');
    quizElement.classList.remove('hide');

    totalElement.textContent = shuffledQuestions.length;
    progressBar.style.width = '0%';

    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    if (currentQuestionIndex >= shuffledQuestions.length) {
        showResults();
        return;
    }
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionElement.textContent = question.question;
    questionCounter.textContent = `Вопрос ${currentQuestionIndex + 1} из ${shuffledQuestions.length}`;
    progressBar.style.width = `${Math.round((currentQuestionIndex / shuffledQuestions.length) * 100)}%`;

    const answers = shuffleArray([...question.answers]);
    answers.forEach((answer) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = answer.text;
        button.classList.add('btn');
        button.dataset.correct = String(Boolean(answer.correct));

        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function resetState() {
    hasAnswered = false;
    nextButton.classList.add('hide');
    feedbackElement.classList.add('hide');
    scoreDisplayElement.classList.add('hide');
    feedbackElement.classList.remove('is-correct');
    feedbackElement.classList.remove('is-wrong');
    feedbackElement.textContent = '';
    scoreDisplayElement.textContent = '';

    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    if (hasAnswered) return;
    hasAnswered = true;

    const selectedButton = e.currentTarget;
    const isCorrect = selectedButton.dataset.correct === 'true';

    if (isCorrect) {
        score++;
    }

    feedbackElement.classList.remove('is-correct');
    feedbackElement.classList.remove('is-wrong');
    feedbackElement.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    feedbackElement.textContent = isCorrect ? 'Правильно!' : 'Неправильно';
    feedbackElement.classList.remove('hide');

    scoreDisplayElement.textContent = `Счёт: ${score} / ${shuffledQuestions.length}`;
    scoreDisplayElement.classList.remove('hide');

    Array.from(answerButtonsElement.children).forEach((button) => {
        const buttonIsCorrect = button.dataset.correct === 'true';
        setStatusClass(button, buttonIsCorrect);
        button.disabled = true;
    });

    if (currentQuestionIndex < shuffledQuestions.length - 1) {
        nextButton.classList.remove('hide');
    } else {
        nextButton.classList.add('hide');
        showResults();
    }
}

function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('wrong');
}

function showResults() {
    progressBar.style.width = '100%';
    quizElement.classList.add('hide');
    resultElement.classList.remove('hide');
    scoreElement.textContent = score;
    totalElement.textContent = shuffledQuestions.length;
    startButton.classList.remove('hide');
}