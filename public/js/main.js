let form = document.getElementById("form1")

let errorField = document.getElementById("error")
let locationField = document.getElementById("location")
let forecastField = document.getElementById("forecast")

form.addEventListener("submit", (e) => {
    e.preventDefault()
    weatherFunction()
    form.reset()
})

let weatherFunction  = async ()=>{
  try{
    let address = document.getElementById("address").value
    const res = await fetch('http://localhost:3000/weather?address='+address)
    const data = await res.json()
    // console.log(data);
    if(data.error){
      errorField.innerText = `Error: ${data.error} ⚠️`
      locationField.innerText = ''
      forecastField.innerText = ''
    }
    else{
      locationField.innerText = `Location : ${data.location} 🌎`
      forecastField.innerText = `Forecast : ${data.forecast} ☁️`
      errorField.innerText = ''
    }
  }catch(e){
    console.log(e);
  }
}