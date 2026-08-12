const API_KEY = "8ab0d0798a604513b51141858260707";
let body=document.querySelector("body");
const btn=document.querySelector("#searching");
const heading = document.querySelector("h1");
const cityInput = document.querySelector("#city-input");
const suggestionsBox = document.querySelector("#suggestions");

let searchTimeout;

let weathericon=document.querySelector("#weather-icon");


let temp=document.querySelector("#temp1");
let city1=document.querySelector("#city");
let feellike=document.querySelector("#feellike");
let cond=document.querySelector("#condition");

let humi=document.querySelector("#humi");
let wind=document.querySelector("#winds");
let visibility=document.querySelector("#visibility");

let sunrisetime=document.querySelector("#sunrise-time");
let sunsettime=document.querySelector("#sunset-time");
let pressure=document.querySelector("#pressure1");

let days=document.querySelectorAll(".day");
let temps=document.querySelectorAll(".forecast-temp");
let forecasticon=document.querySelectorAll(".forecast-icon");



async function getWeather(city) {
    try{
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=5&aqi=no&alerts=no`;
    const response = await fetch(url);
    console.log(response);
    const data = await response.json();
   
    if(data.error){
        alert("City not Found");
    }
      if(!response.ok){
        throw new Error("Server Error")
    }
     console.log(data);
    console.log(data.current);
    weathericon.src=data.current.condition.icon;
    city1.innerText=city;
    temp.innerText=`${data.current.temp_c}°C`;
    feellike.innerText=`Feel like: ${data.current.feelslike_c}°C`;
    cond.innerText=`${data.current.condition.text}`;
    humi.innerText=`${data.current.humidity}%`
    wind.innerText=`${data.current.wind_kph} Km/h`
    visibility.innerText=`${data.current.vis_km} Km`
    sunrisetime.innerText=`${data.forecast.forecastday[0].astro.sunrise}`;
    sunsettime.innerText=`${data.forecast.forecastday[0].astro.sunset}`;
    pressure.innerText=`${data.current.pressure_mb} hpa`
    


    data.forecast.forecastday.forEach((item, index) => {
    days[index].innerText = new Date(item.date).toLocaleDateString("en-US", {
        weekday: "short"
    });

    temps[index].innerText =
        `${item.day.maxtemp_c}°C / ${item.day.mintemp_c}°C`;
});
    
    if(data.current.condition.text === "Sunny"){
      body.style.backgroundimage="url('sunny_image.jpg')";
      heading.style.color = "#ffffff";

      temp.style.color = "#ffffff";
      city1.style.color = "#ffffff";
      feellike.style.color = "#f5f5f5";
      cond.style.color = "#f5f5f5";
    }
    else if(data.current.condition.text === "Rain" || data.current.condition.text === "Light Rain" || data.current.condition.text === "Moderate Rain" || data.current.condition.text === "Patchy Rain Nearby"){
         body.style.backgroundImage="url('rainy_image.jpg')";
         heading.style.color = "#e3f2fd";

        temp.style.color = "#ffffff";
        city1.style.color = "#ffffff";
        feellike.style.color = "#d6eaff";
        cond.style.color = "#d6eaff";
    }
     else if(data.current.condition.text === "Cloudy"){
         body.style.backgroundImage="url('cloud_image.jpg')";
    }
    else if(data.current.condition.text === "Partly Cloudy"){
         body.style.backgroundImage="url('partly_cloudy.png')";
    }
    else if(data.current.condition.text === "Overcast"){
         body.style.backgroundImage="url(overcast.jpg')";
    }
    else if(data.current.condition.text==="Patchy light rain with thunder"){
        body.style.backgroundImage="url('thunderstorm.avif')";
    }
     else if(data.current.condition.text === "Thunderstorm"){
         body.style.backgroundImage="url('thunderstorm.avif')";
    }
     else if(data.current.condition.text === "Mist"){
         body.style.backgroundImage="url('Mist_image.png')";
         heading.style.color = "#2c3e50";

        temp.style.color = "#2c3e50";
        city1.style.color = "#2c3e50";
        feellike.style.color = "#34495e";
        cond.style.color = "#34495e";
         
    }
    
    }
    catch(error){
        console.log(error.message);
        alert("No network connection")
    } 
}
// City suggestions
cityInput.addEventListener("input", () => {

    const query = cityInput.value.trim();

    clearTimeout(searchTimeout);

    if (query.length < 2) {
        suggestionsBox.style.display = "none";
        suggestionsBox.innerHTML = "";
        return;
    }

    searchTimeout = setTimeout(async () => {

        try {

            const url = `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${encodeURIComponent(query)}`;

            const response = await fetch(url);

            const data = await response.json();

            suggestionsBox.innerHTML = "";

            if (!data || data.length === 0) {
                suggestionsBox.style.display = "none";
                return;
            }

            data.slice(0, 5).forEach(location => {

                const suggestion = document.createElement("div");

                suggestion.classList.add("suggestion");

                suggestion.innerHTML = `
                    <strong>${location.name}</strong>
                    <small>${location.region ? location.region + ", " : ""}${location.country}</small>
                `;

                suggestion.addEventListener("click", () => {

                    cityInput.value = location.name;

                    suggestionsBox.style.display = "none";
                    suggestionsBox.innerHTML = "";

                    getWeather(location.name);

                });

                suggestionsBox.appendChild(suggestion);

            });

            suggestionsBox.style.display = "block";

        } catch (error) {

            console.log("Suggestion error:", error);

            suggestionsBox.style.display = "none";

        }

    }, 300);

});

btn.addEventListener("click",()=>{
const city=document.querySelector("#city-input").value;
getWeather(city);
});

async function getCurrentLocationWeather() {
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by this browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            try {
                const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${latitude},${longitude}&days=5&aqi=no&alerts=no`;

                const response = await fetch(url);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error("Unable to fetch weather");
                }

                weathericon.src = data.current.condition.icon;
                city1.innerText = data.location.name;
                temp.innerText = `${data.current.temp_c}°C`;
                feellike.innerText = `Feel like: ${data.current.feelslike_c}°C`;
                cond.innerText = data.current.condition.text;

                humi.innerText = `${data.current.humidity}%`;
                wind.innerText = `${data.current.wind_kph} Km/h`;
                visibility.innerText = `${data.current.vis_km} Km`;

                sunrisetime.innerText = data.forecast.forecastday[0].astro.sunrise;
                sunsettime.innerText = data.forecast.forecastday[0].astro.sunset;
                pressure.innerText = `${data.current.pressure_mb} hPa`;

                data.forecast.forecastday.forEach((item, index) => {
                    days[index].innerText = new Date(item.date).toLocaleDateString("en-US", {
                        weekday: "short"
                    });

                    temps[index].innerText =
                        `${item.day.maxtemp_c}°C / ${item.day.mintemp_c}°C`;

                    forecasticon[index].src = item.day.condition.icon;
                });

            } catch (error) {
                console.log(error);
                alert("Unable to fetch location weather.");
            }
        },
        () => {
            alert("Location permission denied.");
        }
    );
}
window.addEventListener("load", () => {
    getCurrentLocationWeather();
});


