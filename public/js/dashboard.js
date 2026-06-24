// Dashboard page functionality

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  loadDashboard();
});

async function loadDashboard() {
  try {
    const user = getUser();
    const token = getToken();
    
    document.getElementById('welcomeMessage').textContent = `Welcome back, ${user.username}!`;
    
    const response = await fetch(`${API_URL}/progress`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const progress = await response.json();
    
    document.getElementById('lessonsCompleted').textContent = progress.lessonsCompleted;
    document.getElementById('quizzesCompleted').textContent = progress.quizzesCompleted;
    document.getElementById('averageScore').textContent = `${progress.averageScore}%`;
    
    displayQuizHistory(progress.quizzes);
  } catch (error) {
    console.error('Error loading dashboard:', error);
  }
}

function displayQuizHistory(quizzes) {
  const historyList = document.getElementById('quizHistory');
  
  if (quizzes.length === 0) {
    historyList.innerHTML = '<p>No quizzes completed yet. Start learning!</p>';
    return;
  }
  
  historyList.innerHTML = quizzes.map(quiz => `
    <div class="history-item">
      <div class="history-item-info">
        <h4>${quiz.quizId?.title || 'Quiz'}</h4>
        <p>${new Date(quiz.completedAt).toLocaleDateString()}</p>
      </div>
      <div class="history-score">${quiz.score.toFixed(1)}%</div>
    </div>
  `).join('');
}