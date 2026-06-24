// Quiz page functionality

let quizzes = [];
let currentQuiz = null;
let currentQuestion = 0;
let answers = [];

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  loadQuizzes();
});

async function loadQuizzes() {
  try {
    const response = await fetch(`${API_URL}/quizzes`);
    quizzes = await response.json();
    displayQuizzes();
  } catch (error) {
    console.error('Error loading quizzes:', error);
  }
}

function displayQuizzes() {
  const quizList = document.getElementById('quizList');
  quizList.innerHTML = quizzes.map(quiz => `
    <div class="quiz-card" onclick="startQuiz('${quiz._id}')">
      <h3>${quiz.title}</h3>
      <p>${quiz.description}</p>
      <p><strong>${quiz.questions.length}</strong> questions</p>
    </div>
  `).join('');
}

async function startQuiz(quizId) {
  try {
    const response = await fetch(`${API_URL}/quizzes/${quizId}`);
    currentQuiz = await response.json();
    currentQuestion = 0;
    answers = new Array(currentQuiz.questions.length).fill(-1);
    
    document.getElementById('quizList').style.display = 'none';
    document.getElementById('quizInterface').style.display = 'block';
    document.getElementById('quizResults').style.display = 'none';
    
    displayQuestion();
  } catch (error) {
    console.error('Error starting quiz:', error);
  }
}

function displayQuestion() {
  const question = currentQuiz.questions[currentQuestion];
  
  document.getElementById('quizTitle').textContent = currentQuiz.title;
  document.getElementById('questionNumber').textContent = `Question ${currentQuestion + 1} of ${currentQuiz.questions.length}`;
  document.getElementById('progressFill').style.width = `${((currentQuestion + 1) / currentQuiz.questions.length) * 100}%`;
  
  document.getElementById('questionContent').textContent = question.question;
  
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = question.options.map((option, index) => `
    <div class="option ${answers[currentQuestion] === index ? 'selected' : ''}" onclick="selectAnswer(${index})">
      ${option}
    </div>
  `).join('');
  
  // Update button visibility
  document.getElementById('prevBtn').style.display = currentQuestion === 0 ? 'none' : 'block';
  document.getElementById('nextBtn').style.display = currentQuestion === currentQuiz.questions.length - 1 ? 'none' : 'block';
  document.getElementById('submitBtn').style.display = currentQuestion === currentQuiz.questions.length - 1 ? 'block' : 'none';
}

function selectAnswer(index) {
  answers[currentQuestion] = index;
  displayQuestion();
}

function nextQuestion() {
  if (currentQuestion < currentQuiz.questions.length - 1) {
    currentQuestion++;
    displayQuestion();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    displayQuestion();
  }
}

async function submitQuiz() {
  try {
    const token = getToken();
    const response = await fetch(`${API_URL}/quizzes/${currentQuiz._id}/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ answers })
    });
    
    const result = await response.json();
    displayResults(result);
  } catch (error) {
    console.error('Error submitting quiz:', error);
  }
}

function displayResults(result) {
  document.getElementById('quizInterface').style.display = 'none';
  document.getElementById('quizResults').style.display = 'block';
  
  document.getElementById('scoreDisplay').textContent = result.percentage.toFixed(1);
  document.getElementById('resultMessage').textContent = result.passed 
    ? `Congratulations! You passed with ${result.percentage.toFixed(1)}%` 
    : `Keep practicing! You scored ${result.percentage.toFixed(1)}%`;
}

function backToQuizzes() {
  document.getElementById('quizList').style.display = 'grid';
  document.getElementById('quizInterface').style.display = 'none';
  document.getElementById('quizResults').style.display = 'none';
}