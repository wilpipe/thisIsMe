import { useState } from 'react'
import miFoto from './assets/wppAzulFucsia.jpeg';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
           <img src={miFoto} className="mi-imagen" alt="Foto de Wilfredo" />
       
           </div>
      <h1>Wilfredo</h1>
      <h2>Liñán Gómez</h2>
      <div className="card">
      <h3>Hobbies</h3>
        <ol>
  <li>Social assistance 🤝🏻</li>
  <li>Beach 🏄‍♂️</li>
  <li>Reading....is sexy 😜</li>
  <li>Hiking 🚶🏻‍♂️</li>
  <li>Melomaniac 🎷
    <ul>
      <li>Rock 🎸</li>
      <li>Metal 🎵</li>
    </ul>
  </li>
  <li>Event planner 🎉</li>
</ol>
          <p>
          Take a look to 
          <a href="https://link.deezer.com/s/30P0ICq5IkTY6vo7kxaDR" target="_blank"> my playlist on Deezer</a>
        </p>
      </div>
      <p className="read-the-docs">
        All Rights Reserved © 2025 Wpp
      </p>
    </>
  )
}

export default App
