document.addEventListener('DOMContentLoaded', function() {
  const boutons = document.querySelectorAll('.btn-panier');
  const panierDiv = document.getElementById('panier');
  const totalSpan = document.getElementById('total');
  let total = 0;

  // Création de la section paiement (cachée au départ)
  const paiementDiv = document.createElement('div');
  paiementDiv.id = 'paiement-section';
  paiementDiv.style.display = 'none'; // cachée au départ
  paiementDiv.innerHTML = `
    <h3>Mode de paiement</h3>
    <label><input type="radio" name="paiement" value="MTN"> MTN Money</label><br>
    <label><input type="radio" name="paiement" value="Orange"> Orange Money</label><br><br>
    <input type="text" id="numero" placeholder="Entrez votre numéro" style="padding:5px; width:200px;"><br><br>
    <button id="validerPaiement" style="padding:8px 15px; background-color:green; color:white; border:none; border-radius:5px;">Valider le paiement</button>
    <p id="confirmation" style="color:green; font-weight:bold; margin-top:10px;"></p>
  `;
  document.querySelector('aside').appendChild(paiementDiv);

  // Fonction pour mettre à jour l'affichage du total
  function majTotal() {
    totalSpan.textContent = total;
  }

  // Ajoute un item dans le panier
  function ajouterItem(nom, prix) {
    const item = document.createElement('div');
    item.className = 'item-panier';

    const texte = document.createElement('span');
    texte.textContent = nom + ' - ' + prix + '$';

    const btnSuppr = document.createElement('button');
    btnSuppr.className = 'btn-supprimer';
    btnSuppr.textContent = 'Supprimer';

    // Action supprimer
    btnSuppr.addEventListener('click', function() {
      panierDiv.removeChild(item);
      total -= prix;
      majTotal();

      // Si panier vide, cacher la zone paiement
      if (panierDiv.children.length === 0) {
        paiementDiv.style.display = 'none';
        document.getElementById('confirmation').textContent = '';
      }
    });

    item.appendChild(texte);
    item.appendChild(btnSuppr);
    panierDiv.appendChild(item);

    total += prix;
    majTotal();

    // Afficher la zone paiement
    paiementDiv.style.display = 'block';
  }

  // Attache l'événement à chaque bouton "Ajouter au panier"
  boutons.forEach(btn => {
    btn.addEventListener('click', function() {
      const nom = btn.dataset.nom || 'Produit';
      const prix = parseInt(btn.getAttribute('data-prix'));
      ajouterItem(nom, prix);
    });
  });

  // Action du bouton "Valider le paiement"
  document.getElementById('validerPaiement').addEventListener('click', function() {
    const numero = document.getElementById('numero').value.trim();
    const mode = document.querySelector('input[name="paiement"]:checked');

    if (!mode) {
      alert("Veuillez choisir un mode de paiement (MTN ou Orange).");
      return;
    }
    if (numero === '') {
      alert("Veuillez entrer votre numéro de téléphone.");
      return;
    }

    document.getElementById('confirmation').textContent =
      "Paiement via " + mode.value + " Money effectué avec succès pour le numéro " + numero + ".";
  });

});