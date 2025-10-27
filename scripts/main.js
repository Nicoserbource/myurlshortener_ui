var long_url = document.getElementById("long_url");
var short_url = document.getElementById("short_url");

function createShortUrl() {
  // Vérifie que le champ en entrée n'est pas vide
  if(long_url.value != "" && long_url.value != null) {

    // Concatène le nom de domaine avec une chaîne de 5 caractères aléatoires
    // pour créer une 'short URL'
    short_url.innerHTML = "https://my_short_url/" + Math.random().toString(36).slice(2, 7);

    // TODO : Vérifier si l'URL raccourcie existe déjà en base de données

    // Envoie une requête POST à l'API du backend pour stocker les URL :
    
    // Définit les données à envoyer au serveur
    const rawData = {
      shortUrl: short_url.value,
      longUrl: long_url.value
    };

    // Convertit les données à envoyer au serveur dans le format JSON
    const jsonData = JSON.stringify(rawData);

    // Définit l'URL du point de terminaison du serveur
    const url = 'http://localhost:8080/api/myurlshortener';

    // Configure les options de la requête à adresser au serveur
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: jsonData
    };

    // Effectue la requête POST
    fetch(url, options)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); // Analyse la réponse retournée par le serveur
    })
    .then(data => {
      console.log('Response:', data);
    })
    .catch(error => {
      console.error('There was a problem with your fetch operation:', error);
    });
  }
}