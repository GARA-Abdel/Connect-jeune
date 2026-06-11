function go(id){
  document.querySelectorAll("section").forEach(s=>s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function setLang(lang){
  go("role");
}

/* ENTREPRISE */
function registerEnterprise(){
  DB.enterprises.push({
    name: e_name.value,
    email: e_email.value,
    city: e_city.value
  });

  alert("Entreprise créée");
}

function publish(){
  let offer = {
    type: type.value,
    title: title.value,
    skills: skills.value,
    city: city.value,
    salary: salary.value,
    desc: desc.value
  };

  DB.offers.push(offer);
  renderOffers();
}

function renderOffers(){
  let list = document.getElementById("list");
  list.innerHTML = "";

  DB.offers.forEach(o=>{
    list.innerHTML += `
      <div style="background:white;margin:10px;padding:10px;">
        <h4>${o.title}</h4>
        <p>${o.type} - ${o.city}</p>
        <p>${o.skills}</p>
      </div>
    `;
  });
}

/* USER */
function registerUser(){
  DB.users.push({
    name: u_name.value,
    email: u_email.value,
    city: u_city.value,
    skills: u_skills.value
  });

  alert("Utilisateur créé");
  renderFeed();
}

function renderFeed(){
  let feed = document.getElementById("feed");
  feed.innerHTML = "";

  let user = DB.users[DB.users.length-1];

  let filtered = DB.offers.filter(o =>
    o.city === user.city ||
    o.skills.includes(user.skills)
  );

  filtered.forEach(o=>{
    feed.innerHTML += `
      <div style="background:white;margin:10px;padding:10px;">
        <h4>${o.title}</h4>
        <p>${o.desc}</p>
      </div>
    `;
  });
}