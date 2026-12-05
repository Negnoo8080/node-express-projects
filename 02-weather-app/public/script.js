console.log("script loaded!");

const form = document.getElementById("cityForm");
const input = document.getElementById("cityInput");
const resultDiv = document.getElementById("result");
const errorP = document.getElementById("error");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = input.value.trim();
  errorP.textContent = "";
  resultDiv.textContent = "";

  if (!city) {
    errorP.textContent = "Please enter a city name.";
    return;
  }

  resultDiv.textContent = "Loading...";

  try {
    // relative -> /weather (localhost) or /weatherapp/weather (sub-path)
    const response = await fetch(`weather?city=${encodeURIComponent(city)}`);

    let data = {};
    try {
      data = await response.json();
    } catch {
      errorP.textContent = "Server returned an unexpected response.";
      resultDiv.textContent = "";
      return;
    }

    if (!response.ok) {
      errorP.textContent = data.error || "Something went wrong.";
      resultDiv.textContent = "";
      return;
    }

    const temp = data.main?.temp;
    const feelsLike = data.main?.feels_like;
    const description = data.weather?.[0]?.description;

    resultDiv.innerHTML = `
      <h2>${data.name}</h2>
      <p>Temperature: ${temp}°C</p>
      <p>Feels like: ${feelsLike}°C</p>
      <p>Condition: ${description}</p>
    `;
  } catch (error) {
    console.error(error);
    errorP.textContent = "Network error. Please try again.";
    resultDiv.textContent = "";
  }
});
