import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'





function App() {
 let title = "FIFA PLAYER OF THE YEAR NOMINEES"
let year = new Date().getFullYear()
let month = new Date().getMonth()
let date = new Date().getDate()
const players = [
  { id: 1 , name: "Name : James Maddison", team: "Team : Tottenham Hotspur", nationality: "Nationality : England", jn:"Jersey Number : 10", img: "james.png"},
  { id: 2 , name: "Name : Mohamed Salah", team: "Team : Liverpool", nationality: "Nationality : Egypt", jn:"Jersey Number : 11", img: "salah.png"},
  { id: 3 , name: "Name : Kevin De Bruyne", team: "Team : Manchester City", nationality: "Nationality : Belgium", jn:"Jersey Number : 17", img: "kevin.png"},
  { id: 4 , name: "Name : Erling Haaland", team: "Team : Manchester City", nationality: "Nationality : Norway", jn:"Jersey Number : 9", img: "erling.jpg"},
]





  return (
    <>
      <h1>{title}</h1>
      <p> Today's Date : {date}-{month +1}-{year}</p>
    


      <div className='divCards'>
        {(players && players.length > 0) && players.map((elem) => (
          <div className='cards' style={
            {backgroundColor : "blue", boxShadow : "0px 0px 1px lightblue", borderRadius : "15px"}
            
            
            }>
              <img src={elem.img} alt="" />
            <br/>
          
            <p>{elem.id}</p>
            <p>{elem.name}</p>
            <p>{elem.team}</p>
            <p>{elem.nationality}</p>
            <p>{elem.jn}</p>
            
            
            </div>
            
         )
         )}

      </div>
    </>
  )
}

export default App
