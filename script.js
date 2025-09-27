document.addEventListener('DOMContentLoaded', () => {
const  cityInput = document.getElementById("city-input");
const  getWeatherBtn = document.getElementById("get-weather-btn");
const  weatherInfo = document.getElementById("weather-info");
const  cityNameDisplay = document.getElementById("city-name");
const  temperatureDisplay = document.getElementById("temperature");
const  descriptionDisplay = document.getElementById("description");
const  errorMessageDisplay = document.getElementById("error-message");
const API_KEY = "0d92b55544605c66d5ca27473beec1bf";
    

getWeatherBtn.addEventListener('click', async () =>{
const city = cityInput.value.trim()
if(!city) return;

try{
const weatherData = await fetchWeatherData(city)
displayWeatherData(weatherData)
} catch (error) {
    showError()

}


});


function fetchWeatherData(city){
    // gets the data
}

function displayWeatherData(weatherData){
    // display
}

function showError(city){
    // show error
    weatherInfo.classList.add('hidden');
    errorMessage.classList.remove('hidden')
}


});