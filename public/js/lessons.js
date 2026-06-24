// Lessons page functionality

let lessons = [];
let currentLessonId = null;

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  loadLessons();
});

async function loadLessons() {
  try {
    const response = await fetch(`${API_URL}/lessons`);
    lessons = await response.json();
    displayLessonsList();
    
    if (lessons.length > 0) {
      loadLesson(lessons[0]._id);
    }
  } catch (error) {
    console.error('Error loading lessons:', error);
  }
}

function displayLessonsList() {
  const lessonsList = document.getElementById('lessonsList');
  lessonsList.innerHTML = lessons.map(lesson => `
    <div class="lesson-item" onclick="loadLesson('${lesson._id}')">
      <strong>${lesson.title}</strong>
      <small>${lesson.difficulty}</small>
    </div>
  `).join('');
}

async function loadLesson(id) {
  currentLessonId = id;
  
  // Update active state
  document.querySelectorAll('.lesson-item').forEach(item => {
    item.classList.remove('active');
  });
  event.target.closest('.lesson-item').classList.add('active');
  
  try {
    const response = await fetch(`${API_URL}/lessons/${id}`);
    const lesson = await response.json();
    displayLessonContent(lesson);
  } catch (error) {
    console.error('Error loading lesson:', error);
  }
}

function displayLessonContent(lesson) {
  const lessonDetail = document.getElementById('lessonDetail');
  lessonDetail.innerHTML = `
    <h1>${lesson.title}</h1>
    <span class="difficulty">${lesson.difficulty}</span>
    <p>${lesson.description}</p>
    <div class="lesson-content">${lesson.content}</div>
    ${lesson.codeExample ? `
      <h3>Code Example:</h3>
      <pre class="code-example">${escapeHtml(lesson.codeExample)}</pre>
    ` : ''}
  `;
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}