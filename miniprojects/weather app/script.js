const API_KEY = "f6afcebd262b354892b9072f17b70433";

async function GetWeather() {
    //user input
    const city = document.getElementById("city").value.trim();

    //call geolocation
    const Location = await getGeoLocation(city);
    console.log(Location); //print in console

    //weather api url
    const API_URL =`https://api.openweathermap.org/data/2.5/weather?lat=${Location.lat}&lon=${Location.lon}&appid=${API_KEY}`;



    try{
        const res = await fetch (API_URL);
        const data = await res.json();
        console.log(data);
        

        //call html 
        document.getElementById("temp").innerText=`${data.main.temp - 273.14}℃`;
        document.getElementById("weatherIcon").src = `https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png`;

    }catch(error){
        console.log(error.message);
        
    }
}

async function  getGeoLocation(city) {
    
    const API_URL = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${API_KEY}`;

    try {
        const res = await fetch (API_URL);
        const data = await res.json();
        console.log(data);
        

        const lat = data[0].lat;
        const lon = data[0].lon;

        return {lat ,lon};

    }catch(e){
        console.log(e.message);
        
    }

}
