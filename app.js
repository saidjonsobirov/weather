let card = document.getElementById('card')
let lod = document.getElementById('lod')
let overlay = document.querySelector('.overlay')
function searchtemp(city){
    let request = new XMLHttpRequest()
    
    
    request.addEventListener('readystatechange',()=>{

        lod.classList.remove('hidden')
        overlay.classList.remove('hidden')
        
        if(request.readyState == 4){
        console.log(request.responseText);
        let data = JSON.parse(request.responseText)

        let temp = Math.floor(data.main.temp)

        lod.classList.add('hidden')
        overlay.classList.add('hidden')


    card.innerHTML = ` 
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"/>
    <h1>${temp}℃</h1>
    <h2>${data.name}</h2>
    `
}
})



request.open('GET', `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8381bde3b01a162ed81d52c0f43bb07d&units=metric`)

request.send()
}
