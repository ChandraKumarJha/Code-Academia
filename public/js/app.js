// Main app functionality

// Show login/register modal on home page
if (window.location.pathname === '/') {
  document.addEventListener('DOMContentLoaded', () => {
    const user = getUser();
    if (!user) {
      showAuthModal();
    } else {
      const welcomeMsg = document.querySelector('.hero-content p');
      if (welcomeMsg) {
        welcomeMsg.textContent = `Welcome back, ${user.username}! Continue your C++ learning journey.`;
      }
    }
  });
}

function showAuthModal() {
  const modal = document.createElement('div');
  modal.className = 'auth-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-tabs">
        <button class="tab-btn active" onclick="switchTab('login')">Login</button>
        <button class="tab-btn" onclick="switchTab('register')">Register</button>
      </div>
      
      <form id="loginForm" class="modal-form active" onsubmit="handleLogin(event)">
        <h2>Login to Code Academia</h2>
        <input type="email" placeholder="Email" required>
        <input type="password" placeholder="Password" required>
        <button type="submit" class="btn btn-primary">Login</button>
      </form>

      <form id="registerForm" class="modal-form" onsubmit="handleRegister(event)">
        <h2>Create Account</h2>
        <input type="text" placeholder="Username" required>
        <input type="email" placeholder="Email" required>
        <input type="password" placeholder="Password (min 6 chars)" required>
        <button type="submit" class="btn btn-primary">Register</button>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  addAuthModalStyles();
}

function switchTab(tab) {
  document.querySelectorAll('.modal-form').forEach(f => f.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  
  document.getElementById(tab === 'login' ? 'loginForm' : 'registerForm').classList.add('active');
  event.target.classList.add('active');
}

function handleLogin(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  const password = e.target.querySelector('input[type="password"]').value;
  login(email, password);
}

function handleRegister(e) {
  e.preventDefault();
  const username = e.target.querySelector('input[type="text"]').value;
  const email = e.target.querySelector('input[type="email"]').value;
  const password = e.target.querySelector('input[type="password"]').value;
  register(username, email, password);
}

function addAuthModalStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .auth-modal {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    
    .modal-content {
      background: white;
      border-radius: 8px;
      padding: 2rem;
      max-width: 400px;
      width: 90%;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    }
    
    .modal-tabs {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    
    .tab-btn {
      flex: 1;
      padding: 0.5rem;
      border: none;
      background: #f0f0f0;
      cursor: pointer;
      border-radius: 4px;
      font-weight: 600;
      transition: all 0.3s;
    }
    
    .tab-btn.active {
      background: var(--primary-color);
      color: white;
    }
    
    .modal-form {
      display: none;
    }
    
    .modal-form.active {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .modal-form h2 {
      color: var(--primary-color);
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }
    
    .modal-form input {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      border-radius: 4px;
      font-size: 1rem;
    }
    
    .modal-form input:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }
  `;
  document.head.appendChild(style);
}