// ==================== STATE MANAGEMENT ====================
let currentPage = 'home';
let currentUser = localStorage.getItem('currentUser');
let isAuthenticated = !!currentUser;
let searchQuery = '';
let currentFighterId = null;

// Quiz State
let quizState = {
  currentQuestion: 0,
  selectedAnswer: null,
  score: 0,
  isAnswerSubmitted: false,
  showResult: false
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
  initLoader();
  initNavigation();
  updateAuthUI();
  renderPage();
});

// ==================== LOADER ====================
function initLoader() {
  const chakra = document.getElementById('chakra');
  
  // Generate 24 spokes
  for (let i = 0; i < 24; i++) {
    const spoke = document.createElement('div');
    spoke.className = 'spoke';
    spoke.style.transform = `translate(-50%, -100%) rotate(${i * 15}deg)`;
    chakra.appendChild(spoke);
  }
  
  // Add center circle
  const centerCircle = document.createElement('div');
  centerCircle.className = 'center-circle';
  chakra.appendChild(centerCircle);
  
  // Hide loader after 3 seconds
  setTimeout(function() {
    document.getElementById('loader').classList.add('hidden');
  }, 3000);
}

// ==================== NAVIGATION ====================
function initNavigation() {
  // Nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const page = this.dataset.page;
      navigateTo(page);
    });
  });
  
  // Auth buttons
  document.getElementById('loginBtn').addEventListener('click', () => navigateTo('login'));
  document.getElementById('registerBtn').addEventListener('click', () => navigateTo('register'));
  document.getElementById('logoutBtn').addEventListener('click', logout);
  
  // Mobile menu toggle
  document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    document.getElementById('navMenu').classList.toggle('active');
  });
}

function navigateTo(page, id = null) {
  currentPage = page;
  currentFighterId = id;
  
  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === page) {
      link.classList.add('active');
    }
  });
  
  // Close mobile menu
  document.getElementById('navMenu').classList.remove('active');
  
  // Scroll to top
  window.scrollTo(0, 0);
  
  // Reset quiz state when navigating away from quiz
  if (page !== 'quiz') {
    resetQuiz();
  }
  
  renderPage();
}

function updateAuthUI() {
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const userMenu = document.getElementById('userMenu');
  const userName = document.getElementById('userName');
  
  if (isAuthenticated) {
    loginBtn.style.display = 'none';
    registerBtn.style.display = 'none';
    userMenu.style.display = 'flex';
    userName.textContent = currentUser;
  } else {
    loginBtn.style.display = 'inline-block';
    registerBtn.style.display = 'inline-block';
    userMenu.style.display = 'none';
  }
}

function logout() {
  localStorage.removeItem('currentUser');
  currentUser = null;
  isAuthenticated = false;
  updateAuthUI();
  navigateTo('home');
}

// ==================== PAGE RENDERING ====================
function renderPage() {
  const mainContent = document.getElementById('mainContent');
  
  switch(currentPage) {
    case 'home':
      mainContent.innerHTML = renderHome();
      break;
    case 'fighters':
      mainContent.innerHTML = renderFighters();
      initSearch();
      break;
    case 'fighter-detail':
      mainContent.innerHTML = renderFighterDetail(currentFighterId);
      break;
    case 'quiz':
      mainContent.innerHTML = renderQuiz();
      initQuiz();
      break;
    case 'about':
      mainContent.innerHTML = renderAbout();
      break;
    case 'login':
      mainContent.innerHTML = renderLogin();
      initLoginForm();
      break;
    case 'register':
      mainContent.innerHTML = renderRegister();
      initRegisterForm();
      break;
    default:
      mainContent.innerHTML = renderHome();
  }
}

// ==================== HOME PAGE ====================
function renderHome() {
  return `
    <div class="hero">
      <div class="hero-content">
        <h1>Indian Freedom Fighters</h1>
        <p>Honoring the brave souls who fought for India's independence. Explore their stories, take quizzes, and keep their legacy alive.</p>
        <button class="btn btn-primary btn-lg" onclick="navigateTo('fighters')">
          Explore Freedom Fighters
        </button>
      </div>
    </div>
    
    <div class="container">
      <div class="text-center mb-3">
        <h2>Featured Heroes</h2>
        <p style="color: var(--gray-600); margin-top: 1rem;">
          Discover the stories of legendary freedom fighters who shaped India's destiny
        </p>
      </div>
      
      <div class="grid grid-cols-3">
        ${freedomFighters.slice(0, 6).map(fighter => `
          <div class="card">
            <img src="${fighter.image}" alt="${fighter.name}" class="card-image" onerror="this.src='https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600'">
            <div class="card-content">
              <h3 class="card-title">${fighter.name}</h3>
              <p class="card-subtitle">${fighter.title}</p>
              <p class="card-text">${fighter.shortDescription}</p>
              <button class="btn btn-primary" onclick="navigateTo('fighter-detail', '${fighter.id}')">
                Learn More
              </button>
            </div>
          </div>
        `).join('')}
      </div>
      
      <div class="text-center mt-3">
        <button class="btn btn-outline btn-lg" onclick="navigateTo('fighters')">
          View All Fighters
        </button>
      </div>
    </div>
    
    <div class="container" style="background: linear-gradient(135deg, rgba(255, 153, 51, 0.1), rgba(19, 136, 8, 0.1)); padding: 4rem 2rem; border-radius: 1rem; margin-top: 3rem;">
      <div class="text-center">
        <h2>Test Your Knowledge</h2>
        <p style="color: var(--gray-600); margin: 1rem 0 2rem;">
          Take our interactive quiz and see how well you know India's freedom fighters
        </p>
        <button class="btn btn-primary btn-lg" onclick="navigateTo('quiz')">
          Take the Quiz
        </button>
      </div>
    </div>
  `;
}

// ==================== FIGHTERS PAGE ====================
function renderFighters() {
  return `
    <div class="container">
      <div class="text-center mb-3">
        <h1>Indian Freedom Fighters</h1>
        <p style="color: var(--gray-600); margin-top: 1rem;">
          Explore the lives and contributions of India's greatest heroes
        </p>
      </div>
      
      <div class="search-container">
        <input 
          type="text" 
          id="searchInput" 
          class="search-input" 
          placeholder="Search freedom fighters..."
        >
      </div>
      
      <div class="grid grid-cols-3" id="fightersGrid">
        ${renderFighterCards(freedomFighters)}
      </div>
    </div>
  `;
}

function renderFighterCards(fighters) {
  if (fighters.length === 0) {
    return `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem;">
        <p style="color: var(--gray-600); font-size: 1.25rem;">
          No fighters found matching your search.
        </p>
      </div>
    `;
  }
  
  return fighters.map(fighter => `
    <div class="card">
      <img src="${fighter.image}" alt="${fighter.name}" class="card-image" onerror="this.src='https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600'">
      <div class="card-content">
        <h3 class="card-title">${fighter.name}</h3>
        <p class="card-subtitle">${fighter.title}</p>
        <p class="card-text">${fighter.shortDescription}</p>
        <button class="btn btn-primary" onclick="navigateTo('fighter-detail', '${fighter.id}')">
          Learn More
        </button>
      </div>
    </div>
  `).join('');
}

function initSearch() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      searchQuery = e.target.value.toLowerCase();
      const filtered = freedomFighters.filter(fighter => 
        fighter.name.toLowerCase().includes(searchQuery) ||
        fighter.title.toLowerCase().includes(searchQuery) ||
        fighter.shortDescription.toLowerCase().includes(searchQuery)
      );
      document.getElementById('fightersGrid').innerHTML = renderFighterCards(filtered);
    });
  }
}

// ==================== FIGHTER DETAIL PAGE ====================
function renderFighterDetail(id) {
  const fighter = freedomFighters.find(f => f.id === id);
  if (!fighter) {
    return '<div class="container"><p>Fighter not found.</p></div>';
  }
  
  return `
    <div class="detail-container">
      <button class="btn btn-outline mb-2" onclick="navigateTo('fighters')">
        ← Back to Fighters
      </button>
      
      <div class="detail-header">
        <div>
          <img src="${fighter.image}" alt="${fighter.name}" class="detail-image" onerror="this.src='https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600'">
        </div>
        <div class="detail-info">
          <h1>${fighter.name}</h1>
          <h3>${fighter.title}</h3>
          <p class="detail-dates">
            <strong>Born:</strong> ${fighter.born}<br>
            <strong>Died:</strong> ${fighter.died}
          </p>
          <p style="line-height: 1.8; color: var(--gray-700);">
            ${fighter.fullDescription}
          </p>
        </div>
      </div>
      
      <div class="detail-section">
        <h2>Major Contributions</h2>
        <ul class="list-styled">
          ${fighter.contributions.map(c => `<li>${c}</li>`).join('')}
        </ul>
      </div>
      
      <div class="detail-section">
        <h2>Famous Quotes</h2>
        ${fighter.quotes.map(q => `<div class="quote-box">"${q}"</div>`).join('')}
      </div>
      
      <div class="detail-section">
        <h2>Key Achievements</h2>
        <ul class="list-styled">
          ${fighter.achievements.map(a => `<li>${a}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

// ==================== QUIZ PAGE ====================
function renderQuiz() {
  if (!isAuthenticated) {
    return `
      <div class="auth-container">
        <div class="auth-card" style="text-align: center;">
          <div style="width: 80px; height: 80px; background: rgba(255, 153, 51, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem;">
            <span style="font-size: 3rem;">🔒</span>
          </div>
          <h2>Login Required</h2>
          <p style="color: var(--gray-600); margin-bottom: 2rem;">
            Please login or register to take the quiz and track your scores.
          </p>
          <button class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;" onclick="navigateTo('login')">
            Login
          </button>
          <button class="btn btn-outline" style="width: 100%;" onclick="navigateTo('register')">
            Register
          </button>
        </div>
      </div>
    `;
  }
  
  if (quizState.showResult) {
    return renderQuizResult();
  }
  
  return renderQuizQuestion();
}

function renderQuizQuestion() {
  const question = quizQuestions[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion + 1) / quizQuestions.length) * 100;
  
  return `
    <div class="quiz-container">
      <div class="text-center mb-3">
        <h1>🏆 Freedom Fighters Quiz</h1>
        <p style="color: var(--gray-600);">Test your knowledge about India's heroes</p>
      </div>
      
      <div class="mb-2">
        <div style="display: flex; justify-content: space-between; color: var(--gray-600); margin-bottom: 0.5rem;">
          <span>Question ${quizState.currentQuestion + 1} of ${quizQuestions.length}</span>
          <span>Score: ${quizState.score}/${quizState.currentQuestion + (quizState.isAnswerSubmitted ? 1 : 0)}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
      </div>
      
      <div class="question-card">
        <div style="display: flex; align-items: start; gap: 1rem; margin-bottom: 1.5rem;">
          <span class="badge badge-orange">Q${quizState.currentQuestion + 1}</span>
          <h2 style="margin: 0;">${question.question}</h2>
        </div>
        
        <div id="quizOptions">
          ${question.options.map((option, index) => {
            const isSelected = quizState.selectedAnswer === index;
            const isCorrect = index === question.correctAnswer;
            const showCorrect = quizState.isAnswerSubmitted && isCorrect;
            const showIncorrect = quizState.isAnswerSubmitted && isSelected && !isCorrect;
            
            let className = 'option';
            if (showCorrect) className += ' correct';
            if (showIncorrect) className += ' incorrect';
            if (isSelected && !quizState.isAnswerSubmitted) className += ' selected';
            
            return `
              <button 
                class="${className}" 
                onclick="selectAnswer(${index})"
                ${quizState.isAnswerSubmitted ? 'disabled' : ''}
              >
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span>${option}</span>
                  ${showCorrect ? '<span style="color: var(--green-500);">✓</span>' : ''}
                  ${showIncorrect ? '<span style="color: var(--red-500);">✗</span>' : ''}
                </div>
              </button>
            `;
          }).join('')}
        </div>
        
        ${quizState.isAnswerSubmitted ? `
          <div class="explanation ${quizState.selectedAnswer === question.correctAnswer ? 'correct' : 'incorrect'}">
            <p style="font-weight: 600; margin-bottom: 0.5rem;">
              ${quizState.selectedAnswer === question.correctAnswer ? '✓ Correct!' : '✗ Not quite right.'}
            </p>
            <p>${question.explanation}</p>
          </div>
        ` : ''}
        
        <div style="margin-top: 1.5rem;">
          ${!quizState.isAnswerSubmitted ? `
            <button 
              class="btn btn-primary" 
              style="width: 100%;"
              onclick="submitAnswer()"
              ${quizState.selectedAnswer === null ? 'disabled' : ''}
            >
              Submit Answer
            </button>
          ` : `
            <button class="btn btn-primary" style="width: 100%;" onclick="nextQuestion()">
              ${quizState.currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'View Results'}
            </button>
          `}
        </div>
      </div>
    </div>
  `;
}

function renderQuizResult() {
  const percentage = (quizState.score / quizQuestions.length) * 100;
  let message = '';
  let badgeClass = '';
  
  if (percentage >= 80) {
    message = 'Excellent! You are a true patriot!';
    badgeClass = 'badge-green';
  } else if (percentage >= 60) {
    message = 'Good job! Keep learning about our heroes!';
    badgeClass = 'badge-orange';
  } else {
    message = 'Keep exploring! There\'s so much to learn!';
    badgeClass = 'badge-gray';
  }
  
  return `
    <div class="auth-container">
      <div class="auth-card" style="text-align: center;">
        <div style="width: 96px; height: 96px; background: linear-gradient(135deg, var(--orange-500), var(--orange-600)); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem;">
          <span style="font-size: 3rem;">🏆</span>
        </div>
        
        <h2>Quiz Complete!</h2>
        <p style="color: var(--gray-600); margin-bottom: 2rem;">${message}</p>
        
        <div style="padding: 2rem 0;">
          <p style="color: var(--gray-600); margin-bottom: 0.5rem;">Your Score</p>
          <h1 style="color: var(--orange-600); margin-bottom: 1rem;">
            ${quizState.score} / ${quizQuestions.length}
          </h1>
          <span class="badge ${badgeClass}" style="font-size: 1rem; padding: 0.5rem 1rem;">
            ${percentage.toFixed(0)}% Correct
          </span>
        </div>
        
        <button class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;" onclick="restartQuiz()">
          🔄 Retake Quiz
        </button>
        <button class="btn btn-outline" style="width: 100%;" onclick="navigateTo('fighters')">
          Learn More About Fighters
        </button>
      </div>
    </div>
  `;
}

function selectAnswer(index) {
  if (!quizState.isAnswerSubmitted) {
    quizState.selectedAnswer = index;
    renderPage();
  }
}

function submitAnswer() {
  if (quizState.selectedAnswer === null) return;
  
  quizState.isAnswerSubmitted = true;
  const question = quizQuestions[quizState.currentQuestion];
  
  if (quizState.selectedAnswer === question.correctAnswer) {
    quizState.score++;
  }
  
  renderPage();
}

function nextQuestion() {
  if (quizState.currentQuestion < quizQuestions.length - 1) {
    quizState.currentQuestion++;
    quizState.selectedAnswer = null;
    quizState.isAnswerSubmitted = false;
  } else {
    quizState.showResult = true;
  }
  renderPage();
}

function restartQuiz() {
  resetQuiz();
  renderPage();
}

function resetQuiz() {
  quizState = {
    currentQuestion: 0,
    selectedAnswer: null,
    score: 0,
    isAnswerSubmitted: false,
    showResult: false
  };
}

function initQuiz() {
  // Quiz is now fully rendered, no additional initialization needed
}

// ==================== ABOUT PAGE ====================
function renderAbout() {
  return `
    <div class="container">
      <div class="text-center mb-3">
        <h1>About This Project</h1>
      </div>
      
      <div style="max-width: 800px; margin: 0 auto;">
        <div class="card">
          <div class="card-content">
            <h2>Our Mission</h2>
            <p class="card-text">
              This website is dedicated to preserving and sharing the stories of India's freedom fighters. 
              We aim to educate and inspire future generations about the sacrifices made for our independence.
            </p>
          </div>
        </div>
        
        <div class="card mt-3">
          <div class="card-content">
            <h2>Features</h2>
            <ul class="list-styled">
              <li>Detailed profiles of legendary freedom fighters</li>
              <li>Interactive quiz to test your knowledge</li>
              <li>Search functionality to find specific heroes</li>
              <li>Responsive design for all devices</li>
              <li>User authentication system</li>
            </ul>
          </div>
        </div>
        
        <div class="card mt-3">
          <div class="card-content">
            <h2>Jai Hind! <img src="assect/logo.png"/></h2>
            <p class="card-text">
              Remember, freedom is not free. It was won through the blood, sweat, and tears of countless heroes. 
              Let us honor them by being responsible citizens and working towards a better India.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== LOGIN PAGE ====================
function renderLogin() {
  return `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Login</h2>
        <form id="loginForm">
          <div class="form-group">
            <label class="form-label">Username</label>
            <input type="text" id="loginUsername" class="form-input" required>
            <div class="form-error" id="loginUsernameError"></div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="loginPassword" class="form-input" required>
            <div class="form-error" id="loginPasswordError"></div>
          </div>
          
          <button type="submit" class="btn btn-primary" style="width: 100%;">
            Login
          </button>
        </form>
        
        <div class="auth-link">
          Don't have an account? <a href="#" onclick="navigateTo('register'); return false;">Register here</a>
        </div>
      </div>
    </div>
  `;
}

function initLoginForm() {
  const form = document.getElementById('loginForm');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation (in real app, this would validate against backend)
    if (username.length < 3) {
      document.getElementById('loginUsernameError').textContent = 'Username must be at least 3 characters';
      return;
    }
    
    if (password.length < 6) {
      document.getElementById('loginPasswordError').textContent = 'Password must be at least 6 characters';
      return;
    }
    
    // Simulate login
    localStorage.setItem('currentUser', username);
    currentUser = username;
    isAuthenticated = true;
    updateAuthUI();
    navigateTo('home');
  });
}

// ==================== REGISTER PAGE ====================
function renderRegister() {
  return `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Register</h2>
        <form id="registerForm">
          <div class="form-group">
            <label class="form-label">Username</label>
            <input type="text" id="registerUsername" class="form-input" required>
            <div class="form-error" id="registerUsernameError"></div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" id="registerEmail" class="form-input" required>
            <div class="form-error" id="registerEmailError"></div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="registerPassword" class="form-input" required>
            <div class="form-error" id="registerPasswordError"></div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Confirm Password</label>
            <input type="password" id="registerConfirmPassword" class="form-input" required>
            <div class="form-error" id="registerConfirmPasswordError"></div>
          </div>
          
          <button type="submit" class="btn btn-primary" style="width: 100%;">
            Register
          </button>
        </form>
        
        <div class="auth-link">
          Already have an account? <a href="#" onclick="navigateTo('login'); return false;">Login here</a>
        </div>
      </div>
    </div>
  `;
}

function initRegisterForm() {
  const form = document.getElementById('registerForm');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Clear previous errors
    document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    let hasError = false;
    
    // Validate username
    if (username.length < 3) {
      document.getElementById('registerUsernameError').textContent = 'Username must be at least 3 characters';
      hasError = true;
    }
    
    // Validate email
    if (!email.includes('@')) {
      document.getElementById('registerEmailError').textContent = 'Please enter a valid email';
      hasError = true;
    }
    
    // Validate password
    if (password.length < 6) {
      document.getElementById('registerPasswordError').textContent = 'Password must be at least 6 characters';
      hasError = true;
    }
    
    // Validate confirm password
    if (password !== confirmPassword) {
      document.getElementById('registerConfirmPasswordError').textContent = 'Passwords do not match';
      hasError = true;
    }
    
    if (hasError) return;
    
    // Simulate registration
    localStorage.setItem('currentUser', username);
    currentUser = username;
    isAuthenticated = true;
    updateAuthUI();
    navigateTo('home');
  });
}
