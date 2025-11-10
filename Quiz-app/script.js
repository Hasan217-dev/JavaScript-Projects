const questions = [
    {
        question: "which is the largest animal in the world?",
        answers: [
            {text : "Shark" , correct : false},
            {text : "Blue Whale" , correct : true},
            {text : "Elephant" , correct : false},
            {text : "Giraffe" , correct : false}
        ]
    },
    {
        question: "which is the smallest country in the world?",
        answers: [
            {text : "Vatican City" , correct : true},
            {text : "Bhutan" , correct : false},
            {text : "Nepal" , correct : false},
            {text : "Shri lanka" , correct : false}
        ]
    },
    {
        question: "which is the largest desert in the world?",
        answers: [
            {text : "Kalahari" , correct : false},
            {text : "Gobi" , correct : false},
            {text : "Sahara" , correct : false},
            {text : "Antarctica" , correct : true}
        ]
    },
    {
        question: "which is the smallest continent in the world?",
        answers: [
            {text : "Asia" , correct : false},
            {text : "Australia" , correct : true},
            {text : "Arictic" , correct : false},
            {text : "Africa" , correct : false}
        ]
    }
];

const questionElement = document.querySelector('#question');
const answerButtons = document.querySelector('#answer-buttons');
const nextButton = document.querySelector('#next-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = 'next';
    showQuestions();
}

function showQuestions(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + '.' + currentQuestion.question;

    currentQuestion.answers.forEach(function(answer){
        const button = document.createElement('button');
        button.innerHTML = answer.text;
        button.classList.add('btn');
        answerButtons.appendChild(button);
        
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener('click' , selectAnswer);

    })
}


function resetState(){
    nextButton.style.display = 'none';
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}


function selectAnswer(e){
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === 'true';
    if(isCorrect){
        selectBtn.classList.add('correct');
        score++;
    }else{
        selectBtn.classList.add('incorrect');
    }
    Array.from(answerButtons.children).forEach(function(button){
        if(button.dataset.correct === 'true'){
            button.classList.add('correct');
        }
        button.disabled = true;
    })
    nextButton.style.display = 'block';
}


function showScore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}! `;
    nextButton.innerHTML = 'Play Again';
    nextButton.style.display = 'block';
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestions();
    }else{
        showScore();
    }
}


nextButton.addEventListener('click' ,   function(){
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();