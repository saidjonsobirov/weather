let cityName = document.getElementById('cityname')
let form =  document.getElementById('form')


form.addEventListener('submit',(e)=>{
    e.preventDefault()
    let val = cityName.value



searchtemp(val)
})









  