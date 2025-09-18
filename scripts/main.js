const mountEl = document.getElementById('auth-mount');

const components = {
  signin: 'components/signin.html',
  signup: 'components/signup.html',
  recover: 'components/recover.html'
};

async function loadComponent(name) {
  const path = components[name] || components.signup;
  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error('Failed to load: ' + path);
    const html = await res.text();
    mountEl.innerHTML = html;
    attachHandlers();
  } catch (err) {
    mountEl.innerHTML = '<div style="padding:20px;">Component load error: ' + err.message + '</div>';
  }
}

function attachHandlers() {
  document.querySelectorAll('.sp-hr-tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const t = e.currentTarget.dataset.target;
      if (t) loadComponent(t);
    });
  });

  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    // Hide all error spans initially
    signupForm.querySelectorAll('.sp-hr-error').forEach(span => span.style.display = 'none');

    signupForm.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      clearSignupErrors();
      const data = {
        username: signupForm.querySelector('#signup-username').value.trim(),
        email: signupForm.querySelector('#signup-email').value.trim(),
        country: signupForm.querySelector('#signup-country').value,
        password: signupForm.querySelector('#signup-password').value,
        robot: signupForm.querySelector('#signup-robot').checked
      };
      let valid = true;
      if (data.username.length < 6) { showErr('err-username', 'Username must contain at least 6 characters'); valid = false; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) { showErr('err-email', 'Invalid email format'); valid = false; }
      if (!data.country) { showErr('err-country', 'You must choose your country'); valid = false; }
      if (data.password.length < 6) { showErr('err-password', 'Password must contain at least 6 characters'); valid = false; }
      if (!data.robot) { alert('Please confirm you are not a robot (demo)'); valid = false; }
      if (!valid) return;
      try {
        const resp = await fakeApi.createUser(data);
        alert('Sign up successful (demo). Server returned id: ' + resp.id);
        loadComponent('signin');
      } catch (e) {
        alert('API error: ' + e.message);
      }
    });
  }

  const signinForm = document.getElementById('signin-form');
  if (signinForm) {
    signinForm.querySelectorAll('.sp-hr-error').forEach(span => span.style.display = 'none');

    signinForm.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      clearSigninErrors();
      const email = signinForm.querySelector('#signin-email').value.trim();
      const pwd = signinForm.querySelector('#signin-password').value;
      let valid = true;
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { showErr('err-signin-email', 'Invalid email'); valid = false; }
      if (pwd.length < 6) { showErr('err-signin-password', 'Password too short'); valid = false; }
      if (!valid) return;
      try {
        const user = await fakeApi.login({ email, pwd });
        alert('Sign in successful (demo). Welcome ' + user.name);
      } catch (e) {
        alert('Sign in failed: ' + e.message);
      }
    });
  }

  const recoverForm = document.getElementById('recover-form');
  if (recoverForm) {
    recoverForm.querySelectorAll('.sp-hr-error').forEach(span => span.style.display = 'none');

    recoverForm.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const email = recoverForm.querySelector('#recover-email').value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        showErr('err-recover-email', 'Invalid email');
        return;
      }
      await fakeApi.sendRecoveryEmail(email);
      alert('Recovery email sent (demo) to ' + email);
      loadComponent('signin');
    });
  }

  const btnGithub = document.getElementById('btn-github');
  if (btnGithub) btnGithub.addEventListener('click', () => alert('Clicked on GitHub'));

  const btnGoogle = document.getElementById('btn-google');
  if (btnGoogle) btnGoogle.addEventListener('click', () => alert('Clicked on Google'));

  const btnTwitter = document.getElementById('btn-twitter');
  if (btnTwitter) btnTwitter.addEventListener('click', () => alert('Clicked on Twitter / Support'));

  const linkSignin = document.getElementById('link-signin');
  if (linkSignin) linkSignin.addEventListener('click', (e) => { e.preventDefault(); loadComponent('signin'); });

  const linkSignup = document.getElementById('link-signup');
  if (linkSignup) linkSignup.addEventListener('click', (e) => { e.preventDefault(); loadComponent('signup'); });

  const linkRecover = document.getElementById('link-recover');
  if (linkRecover) linkRecover.addEventListener('click', (e) => { e.preventDefault(); loadComponent('recover'); });

  const linkBackSignin = document.getElementById('link-back-signin');
  if (linkBackSignin) linkBackSignin.addEventListener('click', (e) => { e.preventDefault(); loadComponent('signin'); });
}

function clearSignupErrors() {
  ['err-username', 'err-email', 'err-country', 'err-password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.textContent = ''; el.style.display = 'none'; }
  });
}
function clearSigninErrors() {
  ['err-signin-email', 'err-signin-password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.textContent = ''; el.style.display = 'none'; }
  });
}
function showErr(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}

// Fake API simulation
const fakeApi = {
  createUser(payload) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // return dummy user id
        resolve({ id: 'user_' + Math.floor(Math.random() * 9000 + 1000), ...payload });
      }, 900);
    });
  },
  login({ email, pwd }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'demo@example.com' && pwd === 'password') resolve({ id: 'demo', name: 'Demo User' });
        else resolve({ id: 'visitor', name: email.split('@')[0] });
      }, 600);
    });
  },
  sendRecoveryEmail(email) {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ ok: true, email }), 600);
    });
  },
  getUserResume() {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ name: 'Demo User', email: 'demo@example.com', roles: ['user'] }), 400);
    });
  }
};

// initial load
document.addEventListener('DOMContentLoaded', () => loadComponent('signup')); 
