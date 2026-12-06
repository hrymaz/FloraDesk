const input = document.querySelector("#weather-city");
const button = document.querySelector("#weather-search");
const resalet = document.querySelector("#weather-result");


async function meteo() {
  const ville = input.value.trim();
  if (ville === "") {
    resalet.textContent = "Veuillez saisir une ville.";
    return;
  }

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&format=json&countryCode=MA`;
  try {
    resalet.textContent = "Chargement...";
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error!`);
    }
    const data = await response.json();
    console.log(data);
    
   
    
    if(!data.results || data.results.length === 0 ){
      resalet.textContent = "Ville introuvable. Veuillez saisir une ville valide."; 
      return ; 
    }

    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;

    const weathe = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&hourly=precipitation,precipitation_probability,soil_moisture_0_to_7cm&daily=precipitation_sum,precipitation_probability_max,et0_fao_evapotranspiration&timezone=auto`;
    const weathenew = await fetch(weathe);

    if (!weathenew.ok) {
      throw new Error(`HTTP error!`)
    }

    const weathedata = await weathenew.json();

    console.log(weathedata);
    const current = weathedata.current;
    
    const conseil = obtenirConseil(weathedata); 

    resalet.textContent = "";
    const temperature = document.createElement("p");
    temperature.textContent = "Température : " + current.temperature_2m + " °C";

    const vent = document.createElement("p");
    vent.textContent = "vent : " + current.wind_speed_10m + " Km/h";

    const precipitation = document.createElement("p");
    precipitation.textContent =
      "precipitation : " + current.precipitation + " mm ";

    resalet.append(temperature, vent, precipitation , conseil); 

  } catch (error) {
    console.error("Fetch failed:", error.message);
    resalet.textContent = "Une erreur est survenue. Veuillez réessayer." ; 
  }
}

button.addEventListener("click", meteo);


function obtenirConseil(weathedata) {
  const rain = weathedata.daily.precipitation_probability_max[0];
  const soil = weathedata.hourly.soil_moisture_0_to_7cm[0];
  const temperature = weathedata.current.temperature_2m;

  if (rain >= 70 && soil < 0.35) {
    return "Pluie prévue et sol sec";
  }

  if (soil >= 0.35) {
    return "Sol humide";
  }

  if (temperature >= 30) {
    return "Forte chaleur et sol sec";
  }

  return "Conditions normales";
}