import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'





function App() {
  const [count, setCount] = useState(0)
  let agency = "solarris llc" 
let year = new Date().getFullYear()
let month = new Date().getMonth()
let date = new Date().getDate()
const planets = [
  { id: 1 , name: "Mars", type: "Rocky", price: 2500, inhabited: false, img: "mars.webp"},
  { id: 2 , name: "Jupiter", type: "Gas", price: 8000, inhabited: false, img: "src/jupiter.webp" },
  { id: 3 , name: "Earth", type: "Rocky", price: 0, inhabited: true, img: "earth.webp" },
  { id: 4 , name: "Saturn", type: "Gas", price: 4500, inhabited: false, img: "src/saturn.jpg"},
]





  return (
    <>
      <h1>{agency}</h1>
      <p> Today's Date : {date}-{month +1}-{year}</p>
    


      <div className='divCards'>
        {(planets && planets.length > 0) && planets.map((elem) => (
          <div className='cards' style={elem.type === "Gas" ? 
            {backgroundColor : "lightgray", boxShadow : "0px 0px 1px lightblue"}
              : {backgroundColor : "beige", boxShadow : "0px 0px 1px lightblue"}
            }>
              <img src={elem.img} alt="" />
            <br/>
          
            <p>{elem.id}</p>
            <p>{elem.name}</p>
            <p>{elem.type}</p>
            <p>{elem.price}</p>
            <p>{elem.inhabited}</p>
            {elem.price < 5000 ? (
              <button>Book Now!</button> ): null}
            
            </div>
            
         )
         )}

      </div>
    </>
  )
}

export default App
