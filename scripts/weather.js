const weatherData = [
    { city: "Seoul", temp: "24°C", desc: "맑음"},
    { city: "Busan", temp: "20°C", desc: "흐림"},
    { city: "Jeju", temp: "22°C", desc: "비"}
]
const refreshBtn = document.querySelector('header .header_wrap .refresh')
const area = document.querySelector('main .title_wrap .area');
const temperature = document.querySelector('main .title_wrap .temperature');
const weatherIcon = document.querySelector('main .weather_content .weather_icon')
const weatherDesc = document.querySelector('main .weather_content .weather_desc')
const infoWeather = document.querySelector('main .weather_info .info_weather p span')
const infoTemperature = document.querySelector('main .weather_info .info_temperature p span')
console.log(refreshBtn,area, temperature,weatherIcon,weatherDesc,infoWeather,infoTemperature)