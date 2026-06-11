// ===============================
// CONNECT-JEUNE - LOGIQUE PRINCIPALE
// ===============================

// Stockage local simple
let DB = {
  users: [],
  enterprises: [],
  offers: []
};

// ===============================
// NAVIGATION ENTRE PAGES
// ===============================
function go(id) {
  document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
}

// ===============================
// DEMARRAGE APP
// ===============================
function startApp() {
  go("lang");
}

function setLang(lang) {
  go("role");
}

// ===============================
// ENTREPRISE
// ===============================
function registerEnterprise() {
  let enterprise = {
    name: document.getElementById("e_name").value,
    email: document.getElementById("e_email").value,
    city: document.getElementById("e_city").value,
    pass: document.getElementById("e_pass").value
  };

  DB.enterprises.push(enterprise);

  alert("Compte entreprise créé avec succès !");
}

function publish() {
  let offer = {
    type: document.getElementById("type").value,
    title: document.getElementById("title").value,
    skills: document.getElementById("skills").value,
    city: document.getElementById("city").value,
    salary: document.getElementById("salary").value,
    desc: document.getElementById("desc").value
  };

  DB.offers.push(offer);

  renderOffers();
  renderFeed();

  alert("Offre publiée !");
}

// Affichage côté entreprise
function renderOffers() {
  let list = document.getElementById("list");
  if (!list) return;

  list.innerHTML = "";

  DB.offers.forEach((o, i) => {
    list.innerHTML += `
      <div style="background:white;margin:10px;padding:10px;border-radius:8px;">
        <h3>${o.title}</h3>
        <p><b>Type:</b> ${o.type}</p>
        <p><b>Ville:</b> ${o.city}</p>
        <p><b>Compétences:</b> ${o.skills}</p>
        <p>${o.desc}</p>
      </div>
    `;
  });
}

// ===============================
// UTILISATEUR
// ===============================
function registerUser() {
  let user = {
    name: document.getElementById("u_name").value,
    email: document.getElementById("u_email").value,
    city: document.getElementById("u_city").value,
    skills: document.getElementById("u_skills").value,
    pass: document.getElementById("u_pass").value
  };

  DB.users.push(user);

  alert("Compte utilisateur créé !");
  renderFeed();
}

// Matching intelligent (ville + compétences)
function renderFeed() {
  let feed = document.getElementById("feed");
  if (!feed) return;

  feed.innerHTML = "";

  let user = DB.users[DB.users.length - 1];

  if (!user) return;

  let filtered = DB.offers.filter(o => {
    return (
      o.city.toLowerCase().includes(user.city.toLowerCase()) ||
      o.skills.toLowerCase().includes(user.skills.toLowerCase())
    );
  });

  if (filtered.length === 0) {
    feed.innerHTML = "<p>Aucune offre correspondante pour le moment.</p>";
    return;
  }

  filtered.forEach(o => {
    feed.innerHTML += `
      <div style="background:white;margin:10px;padding:10px;border-radius:8px;">
        <h3>${o.title}</h3>
        <p><b>${o.type}</b> - ${o.city}</p>
        <p>${o.desc}</p>
        <button onclick="fakePayment()">Accéder à la formation (payant)</button>
      </div>
    `;
  });
}

// ===============================
// PAIEMENT SIMULÉ (FORMATION)
// ===============================
function fakePayment() {
  alert("Paiement simulé réussi 💳 (fonction réelle à ajouter plus tard)");
}

// ===============================
// INITIALISATION
// ===============================
go("welcome");