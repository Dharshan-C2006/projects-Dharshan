const apikey ="da7128caf9862f2db3b73986505b605d"

function getweather(){
    const city = document.getElementById('cityinput').value

    if(city==""){
        alert("Please enter a city name")
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=$metric`

    fetch(url)
    .then (response =>{
        if (!response.ok){
            throw new Error("city not found")
        }
        return response.json()
    })
    .then(data =>{
        const weatherinfo = `
        <h2>${data.name},${data.sys.country}</h2>
        <p>Temperature : ${data.main.temp} K</p>
        <p>Weather : ${data.weather[0].description}</p>
        <p>Wind Speed : ${data.wind.speed}m/s</p>`
    document.getElementById('result').innerHTML=weatherinfo
    })
    .catch(Error => {
        document.getElementById('result').innerHTML = `<p style="color:red;">${error.message}</p>`
    })
}