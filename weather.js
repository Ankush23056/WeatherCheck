let weatherApi = "https://api.openweathermap.org/data/2.5/weather?units=metric";
let apiKey = "97fd36e094d7256f42ec8271e5553379";
let city = "london";




let todaysWeather = async () => {
    let weatherData = await fetch(weatherApi + `&q=${city}&appid=${apiKey}`);
    let weathertoday = await weatherData.json();
    console.log(weathertoday); 

    //weather icon
    // let icon = weathertoday.weather[0].main;
    // if(icon === "Rain"){
    //     icon.classList.remove("fa-regular fa-sun");
    //     icon.classList.add("fa-regular fa-cloud-showers-heavy");
    // }
    // else if(icon === "Clouds"){
    //     icon.classList.remove("fa-regular fa-sun");
    //     icon.classList.add("fa-regular fa-cloud");
    // }

    const weekday = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const d = new Date();
    let day = weekday[d.getDay()];


    document.querySelector(".day").innerHTML = day;
    document.querySelector(".date").innerHTML = new Date().toLocaleDateString();
    document.querySelector(".location").innerHTML = weathertoday.name;
    document.querySelector(".temp").innerHTML = weathertoday.main.temp + " °C";
    document.querySelector(".humidity").innerHTML = weathertoday.main.humidity + "%";
    document.querySelector(".wind").innerHTML = weathertoday.wind.speed + " km/h";

}


todaysWeather();