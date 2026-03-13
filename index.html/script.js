const questions = [
    {
    question: "1. What is the capital of France?",
    choices: ["Paris", "Rome", "Berlin", "Madrid"],
    answer: "Paris"
    },
    {
    question: "2. What planet is known as the Red Planet?",
    choices: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Mars"
    },
    {
    question: "3. What is 5 + 7?",
    choices: ["10", "11", "12", "13"],
    answer: "12"
    },
    {
    question: "4. Who wrote Romeo and Juliet?",
    choices: ["William Shakespeare", "Charles Dickens", "Mark Twain", "Jane Austen"],
    answer: "William Shakespeare"
    },
    {
    question: "5. What is the largest ocean?",
    choices: ["Atlantic", "Indian", "Pacific", "Arctic"],
    answer: "Pacific"
    },
    {
    question: "6. Which animal is the fastest on land?",
    choices: ["Lion", "Cheetah", "Horse", "Tiger"],
    answer: "Cheetah"
    },
    {
    question: "7. What is the square root of 64?",
    choices: ["6", "7", "8", "9"],
    answer: "8"
    },
    {
    question: "8. Which country invented pizza?",
    choices: ["France", "Italy", "Spain", "Greece"],
    answer: "Italy"
    },
    {
    question: "9. What gas do plants absorb?",
    choices: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: "Carbon Dioxide"
    },
    {
    question: "10. How many continents are there?",
    choices: ["5", "6", "7", "8"],
    answer: "7"
    },
    ];
    
    const questionEl = document.getElementById("question");
    const answersEl = document.getElementById("answers");
    const feedbackEl = document.getElementById("feedback");
    const nextBtn = document.getElementById("next-btn");
    const progressBar = document.getElementById("progress-bar");
    const resultDiv = document.getElementById("result");
    const scoreText = document.getElementById("score");
    
    let shuffledQuestions = [];
    let currentQuestion = 0;
    let score = 0;
    
    
    function startQuiz() {
    shuffledQuestions = [...questions]
    .sort(() => Math.random() - 0.5)
    .slice(0,10);
    
    currentQuestion = 0;
    score = 0;
    resultDiv.classList.add("hidden");
    showQuestion();
    }
    
    function showQuestion() {
    
    feedbackEl.textContent = "";
    nextBtn.style.display = "none";
    
    const q = shuffledQuestions[currentQuestion];
    questionEl.textContent = q.question;
    
    answersEl.innerHTML = "";
    
    q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    
    btn.onclick = () => selectAnswer(btn, q.answer);
    
    answersEl.appendChild(btn);
    });
    
    updateProgress();
    }
    
    function selectAnswer(button, correctAnswer) {
    
    const buttons = answersEl.querySelectorAll("button");
    
    buttons.forEach(btn => btn.disabled = true);
    
    if(button.textContent === correctAnswer){
    button.classList.add("correct");
    feedbackEl.textContent = "Correct!";
    score++;
    }else{
    button.classList.add("wrong");
    feedbackEl.textContent = "Wrong! Correct answer: " + correctAnswer;
    
    buttons.forEach(btn=>{
    if(btn.textContent === correctAnswer){
    btn.classList.add("correct");
    }
    });
    }
    
    nextBtn.style.display = "inline-block";
    }
    
    nextBtn.onclick = () => {
    currentQuestion++;
    
    if(currentQuestion < shuffledQuestions.length){
    showQuestion();
    }else{
    showResult();
    }
    };
    
    function updateProgress(){
    let progress = ((currentQuestion) / shuffledQuestions.length) * 100;
    progressBar.style.width = progress + "%";
    }
    
    function showResult(){
    
    document.getElementById("question").style.display = "none";
    answersEl.style.display = "none";
    feedbackEl.style.display = "none";
    nextBtn.style.display = "none";
    
    resultDiv.classList.remove("hidden");
    scoreText.textContent = "Your Score: " + score + " / " + shuffledQuestions.length;
    }
    
    function restartQuiz(){
    document.getElementById("question").style.display = "block";
    answersEl.style.display = "block";
    feedbackEl.style.display = "block";
    startQuiz();
    }
    
    
    startQuiz();
