const express = require('express')
const app = express()
const port = 3000
const path = require('path')


const publicPath = path.join(__dirname, '../public')
app.use(express.static(publicPath))
// ========================================== 

app.set('view engine', 'hbs')
// ========================= #Header . ================== 

var hbs = require('hbs')
const partialsPath = path.join(__dirname, '../partials')
hbs.registerPartials(partialsPath)

// ======================= #Routes . =================== 

app.get('/', (req, res) => {
  res.render('index', 
    { 
      title: 'Home',
      description: 'This is the home page'
    })
})

app.get('/service' , (req,res) =>{
  res.render('service', {
    title : 'Service',
    description : 'This is the service page',         
  })
})

app.get('/team' , (req,res) =>{
  res.render('service', {
    title : 'Team',
    description : 'This is the team page',         
  })
})


// app.get('/weather',(req,res)=>{
//   if(!req.query.address){
//     return res.send({
//       error:'You must provide an address'
//     })
//   }
//   res.send({
//     address : req.query.address,
//     forecast : 'It is Cold'
//   })
// })


const geocode = require('./data/geocode')
const forecast = require('./data/forecast')


app.get('/weather', (req, res) => {
  if (!req.query.address) {
    return res.send({
      error: 'You must provide an location'
    })
  }

  geocode(req.query.address ,(error,data)=>{
    if(error){
      return res.send({error})
    }
    console.log(data);

    forecast(data.latitude, data.longitude ,(error,forecastData)=>{
      if(error){
        console.log("forecast error: ",error)
        return res.send({error})
      }
      res.send({
        location : req.query.address,
        forecast : forecastData
      })
    })
  })
})

app.listen(port, () => {
  console.log(`http://localhost:${port}`)
})
