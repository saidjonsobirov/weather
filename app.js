let card = document.getElementById('card')
let lod = document.getElementById('lod')
// let overly = document.querySelector('.overly')
function searchtemp(city){
    let request = new XMLHttpRequest()
    lod.classList.remove('hidden')
    request.addEventListener('readystatechange',()=>{
        if(request.readyState == 4){
            
            console.log(request.responseText);
            let data = JSON.parse(request.responseText)
            console.log(request.responseText);
            lod.classList.add('hidden')
  
        let temp = Math.floor(data.main.temp)

       


    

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
