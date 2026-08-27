const search = document.getElementById("search")
const button = document.getElementById("button")
const city = document.getElementById('city')
const temp = document.getElementById('temp')
const weather = document.getElementById('weather')

const API_KEY = "66560caab00750cea66fb09e4fe0ad8b"

button.addEventListener("click",async (e)=>{
    e.preventDefault();
    // const response = async()=>{
    //     try{
    //         const data = 
    //     }catch(e){
    //         console.log("Error: ",e)
    //     }
    // }
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search.value}&appid=${API_KEY}&units=metric`)
    const data = await response.json()
    console.log(data)
    // const
    const { name, main, weather: weatherData } = data;

    city.textContent = name;
    temp.textContent = main.temp;
    weather.textContent = weatherData[0].description;

})