const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const resultDiv = document.getElementById("result");
const errorDiv = document.getElementById("error");

// Remplacer par ta clé ensuite
const API_KEY = "5ab9ec5f755044f3b1f152554251911";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();
  if (!city) {
    errorDiv.textContent = "Veuillez entrer une ville.";
    resultDiv.textContent = "";
    return;
  }

  errorDiv.textContent = "";
  getWeather(city);  // 👈 on déclenche la recherche !
});



async function getWeather(city) {

  resultDiv.textContent = "Chargement...";
  errorDiv.textContent = "";

  try {
   const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&lang=fr`;
    // 👉 Requête API
    const response = await fetch(url);

    // 👉 Gère les erreurs HTTP (ville introuvable, clé invalide…)
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("❌ Ville introuvable");
      } else if (response.status === 401) {
        throw new Error("❌ Clé API invalide");
      } else {
        throw new Error("❌ Erreur du serveur");
      }
    }

    // 👉 Transforme la réponse en JSON
    const data = await response.json();

    // 👉 Affiche la météo
    displayWeather(data);

  } catch (error) {
    // 👉 Gère les erreurs réseau
    errorDiv.textContent = error.message;
    resultDiv.textContent = "";
  }
}


function displayWeather(data) {
  resultDiv.innerHTML = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <p>Température : ${data.current.temp_c}°C</p>
    <p>Condition : ${data.current.condition.text}</p>
    <img src="https:${data.current.condition.icon}" alt="Icône météo">
  `;
}
