/* ---------- Application State & Initialization ---------- */
const appState = {
  user: null,
  role: null,
  data: {}
};

/* ---------- Utility Functions ---------- */
function getElement(id) {
  const el = document.getElementById(id);
  if (!el) console.warn(`Element with id "${id}" not found`);
  return el;
}

/* ---------- UI Rendering ---------- */
function showLogin() {
  const main = getElement('app');
  main.innerHTML = `
    <div class="login-card">
      <h2>Login to Anas School Pro</h2>
      <form id="loginForm">
        <label for="username">Username</label>
        <input type="text" id="username" required>
        <label for="password">Password</label>
        <input type="password" id="password" required>
        <button type="submit">Login</button>
      </form>
      <div class="demo-credentials">
        <p><strong>Demo Accounts:</strong></p>
        <p>Admin: <code>admin / admin123</code></p>
        <p>Teacher: <code>teacher / teacher123</code></p>
        <p>Accountant: <code>accounts / accounts123</code></p>
      </div>
    </div>
  `;
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
}

function showModule(hash) {
  const main = getElement('app');
  main.innerHTML = `<h2>${hash.substring(1).replace(/([A-Z])/g, ' $1').trim()}</h2>`;
  // Module-specific rendering would go here
}

function renderApp() {
  const nav = getElement('nav');
  if (!appState.user) {
    nav.hidden = true;
    showLogin();
  } else {
    nav.hidden = false;
    showModule(location.hash || '#dashboard');
  }
}

/* ---------- Event Handlers ---------- */
function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('username').value.trim().toLowerCase();
  const password = document.getElementById('password').value.trim();

  const accounts = {
    admin: { pass: 'admin123', role: 'admin' },
    teacher: { pass: 'teacher123', role: 'teacher' },
    accounts: { pass: 'accounts123', role: 'accountant' }
  };

  const account = accounts[username];
  if (account && account.pass === password) {
    appState.user = username;
    appState.role = account.role;
    renderApp();
  } else {
    alert('Invalid credentials. Please try again.');
  }
}

document.getElementById('logoutBtn')?.addEventListener('click', () => {
  appState.user = null;
  appState.role = null;
  renderApp();
});

/* ---------- Routing ---------- */
function handleHashChange() {
  if (appState.user) showModule(location.hash);
}

window.addEventListener('hashchange', handleHashChange);

/* ---------- Start the App after DOM is ready ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
});