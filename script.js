let USER = "admin";
let PASS = "12345";

if (localStorage.getItem("connecte") === "oui") {
  document.getElementById("login").style.display = "none";
  document.getElementById("app").style.display = "block";
}

let clients = [];
let produits = [];
let fournisseur = [];

function show(id) {
  document.querySelectorAll('.box').forEach(b => b.style.display = "none");
  document.getElementById(id).style.display = "block";

  if (id === "facture") chargerFacture();
  if (id === "historique") afficherHistorique();
}

// CLIENTS
function addClient() {
  let nom = document.getElementById("clientNom").value;
  if (nom === "") return;

  clients.push(nom);
  afficherClients();
  document.getElementById("clientNom").value = "";
}

function afficherClients() {
  let ul = document.getElementById("listClients");
  ul.innerHTML = "";
  clients.forEach(c => ul.innerHTML += `<li>${c}</li>`);
}

// fournisseur
function addFournisseur() {
  let nom = document.getElementById("fournisseurNom").value;
  if (nom === "") return;

  fournisseur.push(nom);
  afficherFournisseur();
  document.getElementById("fournisseurNom").value = "";
}

function afficherFournisseur() {
  let ul = document.getElementById("listFournisseur");
  ul.innerHTML = "";
  fournisseur.forEach(c => ul.innerHTML += `<li>${c}</li>`);
}

// PRODUITS
function addProduit() {
  let nom = document.getElementById("prodNom").value;
  let prix = document.getElementById("prodPrix").value;

  produits.push({ nom, prix });
  afficherProduits();

  document.getElementById("prodNom").value = "";
  document.getElementById("prodPrix").value = "";
}

function afficherProduits() {
  let ul = document.getElementById("listProduits");
  ul.innerHTML = "";
  produits.forEach(p => ul.innerHTML += `<li>${p.nom} - ${p.prix} DT</li>`);
}
let factures = JSON.parse(localStorage.getItem("factures")) || [];

function chargerFacture() {
  let c = document.getElementById("factClient");
  let p = document.getElementById("factProduit");

  c.innerHTML = "";
  p.innerHTML = "";

  clients.forEach(cl => c.innerHTML += `<option>${cl}</option>`);
  produits.forEach((pr, i) => p.innerHTML += `<option value="${i}">${pr.nom}</option>`);
}

function majPrix() {
  let i = document.getElementById("factProduit").value;
  document.getElementById("factPrix").value = produits[i].prix;
  calculTotal();
}

function calculTotal() {
  let prix = document.getElementById("factPrix").value || 0;
  let qte = document.getElementById("factQte").value || 0;
  document.getElementById("factTotal").innerText = prix * qte;
}

function enregistrerFacture() {
  let type = confirm("OK = VENTE | Annuler = ACHAT") ? "VENTE" : "ACHAT";

  let f = {
    type: type,
    client: document.getElementById("factClient").value,
    produit: document.getElementById("factProduit").selectedOptions[0].text,
    prix: document.getElementById("factPrix").value,
    qte: document.getElementById("factQte").value,
    total: document.getElementById("factTotal").innerText,
    date: new Date().toLocaleDateString()
  };

  factures.push(f);
  localStorage.setItem("factures", JSON.stringify(factures));
  alert("Enregistré ✅");
}
function afficherHistorique() {
  let tbody = document.getElementById("tableHistorique");
  tbody.innerHTML = "";

  let totalV = 0;
  let totalA = 0;

  factures.forEach(f => {
    tbody.innerHTML += `
      <tr>
        <td>${f.date}</td>
        <td>${f.type}</td>
        <td>${f.client}</td>
        <td>${f.produit}</td>
        <td>${f.qte}</td>
        <td>${f.total}</td>
      </tr>
    `;

    if (f.type === "VENTE") totalV += Number(f.total);
    else totalA += Number(f.total);
  });

  document.getElementById("totalVentes").innerText = totalV;
  document.getElementById("totalAchats").innerText = totalA;
}
function imprimerFacture() {
  if (factures.length === 0) {
    alert("Aucune facture");
    return;
  }

  let f = factures[factures.length - 1];

  let contenu = `
    <h2>FACTURE</h2>
    <hr>
    <p><b>Date :</b> ${f.date}</p>
    <p><b>Type :</b> ${f.type}</p>
    <p><b>Client / Fournisseur :</b> ${f.client}</p>
    <p><b>Produit :</b> ${f.produit}</p>
    <p><b>Quantité :</b> ${f.qte}</p>
    <p><b>Prix :</b> ${f.prix} DT</p>
    <h3>Total : ${f.total} DT</h3>
  `;

  let win = window.open("", "", "width=800,height=600");
  win.document.write(`
    <html>
      <head>
        <title>Facture</title>
        <style>
          body { font-family: Arial; padding: 20px; }
          h2 { text-align: center; }
        </style>
      </head>
      <body>
        ${contenu}
        <script>
          window.print();
        </script>
      </body>
    </html>
  `);
}
function login() {
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if (u === USER && p === PASS) {
    localStorage.setItem("connecte", "oui");
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";
  } else {
    document.getElementById("loginErreur").innerText = "Identifiant ou mot de passe incorrect";
  }
}
function logout() {
  localStorage.removeItem("connecte");
  location.reload();
}


