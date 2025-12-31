var btnAction = document.querySelector("#btn-action");
var city = document.querySelector("#cityname");

var desc = document.querySelector("#desc");
var temp = document.querySelector("#temp");
var humid = document.querySelector("#humid");
var wind = document.querySelector("#wind");
var pressure = document.querySelector("#pressure");


btnAction.addEventListener("click", async () => {
    if (city.value === "") {
        alert("Please Enter City Name");
        return;
    }
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=9654782f2491a2c83c275d047b3c9932`
    const res = await axios.get(apiURL)
    const resData = res.data

    temp.innerHTML = (Number.parseFloat(resData.main.temp)-273.15).toFixed(2)+" °C"
    humid.innerHTML = (resData.main.humidity)
    wind.innerHTML = (resData.wind.speed)
    pressure.innerHTML = (resData.main.pressure)
    desc.innerHTML = (resData.weather[0].description)


})