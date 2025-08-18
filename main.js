let cityName = document.getElementById('cityname')
let btn =  document.getElementById('form')


btn.addEventListener('sumbit',(e)=>{
    e.preventDefault()
    let val = cityName.value



searchtemp(val)
})









  