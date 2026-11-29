/* MyAccount – all app logic. Data lives in the browser's LocalStorage. */
// NOTE: passwords are stored as plain text for learning purposes only.
// A real website must hash passwords on a secure server.

const USERS_KEY = "myaccount_users";     // array of registered users
const SESSION_KEY = "myaccount_session"; // email of the logged-in user
const $ = (id) => document.getElementById(id);

/* ---------- Storage helpers ---------- */
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
  catch (e) { return []; }
}
function saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
function getSession() { return localStorage.getItem(SESSION_KEY); }
function currentUser() {
  const email = getSession();
  return getUsers().find((u) => u.email === email) || null;
}

/* ---------- Small utilities ---------- */
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function show(el, text, type) { el.textContent = text; el.className = "msg " + type; }
function clear(el) { el.textContent = ""; el.className = "msg"; }

/* ---------- Routing (hash based: #home, #about, #login, #register, #dashboard) ---------- */
const views = ["home", "about", "login", "register", "dashboard"];

function route() {
  let name = location.hash.replace("#", "") || "home";
  if (!views.includes(name)) name = "home";
  const loggedIn = !!currentUser();
  // Guard pages: dashboard needs login; login/register are for guests
  if (name === "dashboard" && !loggedIn) name = "login";
  if ((name === "login" || name === "register") && loggedIn) name = "dashboard";

  views.forEach((v) => $(v).classList.toggle("show", v === name));
  document.querySelectorAll(".nav-links a").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + name));
  // Show/hide nav items depending on login state
  document.querySelectorAll("[data-guest]").forEach((el) => (el.hidden = loggedIn));
  document.querySelectorAll("[data-auth]").forEach((el) => (el.hidden = !loggedIn));
  $("getStarted").setAttribute("href", loggedIn ? "#dashboard" : "#register");
  if (name === "dashboard") renderDashboard();
  $("navLinks").classList.remove("open");
  $("menuBtn").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
function go(name) { if (location.hash === "#" + name) route(); else location.hash = name; }

/* ---------- Registration ---------- */
$("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = $("registerMsg");
  const name = $("regName").value.trim();
  const email = $("regEmail").value.trim().toLowerCase();
  const pw = $("regPassword").value;
  const confirm = $("regConfirm").value;

  if (!name || !email || !pw || !confirm) return show(msg, "Please fill in all fields.", "error");
  if (name.length < 2) return show(msg, "Full name must be at least 2 characters.", "error");
  if (!emailOk(email)) return show(msg, "Enter a valid email address, like name@example.com.", "error");
  if (pw.length < 8) return show(msg, "Password must be at least 8 characters.", "error");
  if (pw !== confirm) return show(msg, "Passwords do not match.", "error");

  const users = getUsers();
  if (users.some((u) => u.email === email))
    return show(msg, "This email is already registered. Try logging in instead.", "error");

  users.push({ name, email, password: pw, createdAt: new Date().toISOString() });
  saveUsers(users);
  e.target.reset();
  show(msg, "Account created! Redirecting to login…", "success");
  setTimeout(() => { clear(msg); go("login"); }, 1200);
});

/* ---------- Login ---------- */
$("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = $("loginMsg");
  const email = $("loginEmail").value.trim().toLowerCase();
  const pw = $("loginPassword").value;

  if (!email || !pw) return show(msg, "Enter your email and password.", "error");
  if (!emailOk(email)) return show(msg, "Enter a valid email address.", "error");

  const user = getUsers().find((u) => u.email === email);
  if (!user) return show(msg, "No account found with this email. Please register first.", "error");
  if (user.password !== pw) return show(msg, "Incorrect password. Please try again.", "error");

  localStorage.setItem(SESSION_KEY, user.email); // keeps you logged in after refresh
  e.target.reset();
  clear(msg);
  go("dashboard");
});

/* ---------- Dashboard ---------- */
function renderDashboard() {
  const u = currentUser();
  if (!u) return;
  $("welcome").textContent = "Welcome, " + u.name.split(" ")[0] + "!";
  $("dName").textContent = u.name;
  $("dEmail").textContent = u.email;
  $("dSince").textContent = new Date(u.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  $("avatar").textContent = u.name.charAt(0).toUpperCase();
}

/* ---------- Profile editing ---------- */
$("editBtn").addEventListener("click", () => {
  const u = currentUser();
  $("editName").value = u.name;
  $("editEmail").value = u.email;
  clear($("editMsg")); clear($("dashMsg"));
  $("editForm").hidden = false;
  $("editName").focus();
});
$("cancelEdit").addEventListener("click", () => { $("editForm").hidden = true; });

$("editForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = $("editMsg");
  const name = $("editName").value.trim();
  const email = $("editEmail").value.trim().toLowerCase();
  const oldEmail = getSession();

  if (!name || !email) return show(msg, "Name and email cannot be empty.", "error");
  if (name.length < 2) return show(msg, "Full name must be at least 2 characters.", "error");
  if (!emailOk(email)) return show(msg, "Enter a valid email address.", "error");

  const users = getUsers();
  if (users.some((u) => u.email === email && u.email !== oldEmail))
    return show(msg, "That email is already used by another account.", "error");

  const user = users.find((u) => u.email === oldEmail);
  user.name = name;
  user.email = email;
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, email); // keep the session in sync with the new email
  $("editForm").hidden = true;
  renderDashboard(); // show updated details immediately
  show($("dashMsg"), "Profile updated successfully.", "success");
});

/* ---------- Logout ---------- */
function logout() {
  localStorage.removeItem(SESSION_KEY);
  $("editForm").hidden = true;
  clear($("dashMsg"));
  go("home");
}
$("navLogout").addEventListener("click", logout);
$("dashLogout").addEventListener("click", logout);

/* ---------- Password show/hide ---------- */
document.querySelectorAll(".toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = $(btn.dataset.toggle);
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    btn.textContent = hidden ? "Hide" : "Show";
  });
});

/* ---------- Mobile menu ---------- */
$("menuBtn").addEventListener("click", () => {
  const open = $("navLinks").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", String(open));
});

route(); // first render (restores the session after refresh)
