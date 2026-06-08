const apiBase = '/api/auth';

const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const profileBtn = document.getElementById('profileBtn');
const adminBtn = document.getElementById('adminBtn');
const logoutBtn = document.getElementById('logoutBtn');
const responseBox = document.getElementById('responseBox');
const tokenStatus = document.getElementById('tokenStatus');

function showResponse(data) {
  responseBox.textContent = JSON.stringify(data, null, 2);
}

function updateTokenStatus() {
  const token = localStorage.getItem('jwtToken');
  tokenStatus.textContent = token ? 'Token stored in browser memory.' : 'No token stored yet.';
}

function authHeaders() {
  const token = localStorage.getItem('jwtToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(registerForm);
  const body = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(`${apiBase}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await response.json();
    showResponse(data);
  } catch (error) {
    showResponse({ success: false, message: error.message });
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const body = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(`${apiBase}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await response.json();
    if (data.success && data.token) {
      localStorage.setItem('jwtToken', data.token);
      updateTokenStatus();
    }
    showResponse(data);
  } catch (error) {
    showResponse({ success: false, message: error.message });
  }
});

profileBtn.addEventListener('click', async () => {
  try {
    const response = await fetch(`${apiBase}/profile`, {
      headers: { ...authHeaders() }
    });
    const data = await response.json();
    showResponse(data);
  } catch (error) {
    showResponse({ success: false, message: error.message });
  }
});

adminBtn.addEventListener('click', async () => {
  try {
    const response = await fetch(`${apiBase}/admin`, {
      headers: { ...authHeaders() }
    });
    const data = await response.json();
    showResponse(data);
  } catch (error) {
    showResponse({ success: false, message: error.message });
  }
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('jwtToken');
  updateTokenStatus();
  showResponse({ success: true, message: 'Logged out. Token removed.' });
});

updateTokenStatus();
