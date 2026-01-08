import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const users = [
  //   {
  //     isim: "test1",
  //     yas: "29",
  //     aktif: true,
  //     soyisim: "test"
  //   },
  //   {
  //     isim: "test1",
  //     yas: "29",
  //     aktif: true,
  //     soyisim: "test"
  //   },
  //   {
  //     isim: "test1",
  //     yas: "29",
  //     aktif: false,
  //     soyisim: "test"
  //   },
  //]

  const dersler = [
    {
      ders: "Matematik",
      yoklama: true,
      gecmeNotu: "50"
    },
    {
      ders: "Fen",
      yoklama: true,
      gecmeNotu: "40"
    },
    {
      ders: "Türkçe",
      yoklama: false,
      gecmeNotu: "70"
    },
    {
      ders: "İngilizce",
      yoklama: false,
      gecmeNotu: "70"
    }
  ]

  return (
    <div>
      {
        dersler.map((ders, index) => (
          <div key={index}
          className='cards'
style={{border:"1px solid pink", margin: 5, padding:10}}
          >
            <h1 style={{color:"red"}}>
              {ders.ders}
            </h1>
            <h3>
              {ders.yoklama}
            </h3>
            <h5>
              {ders.gecmeNotu}
            </h5>
          </div>

        ))

        // users.map((user, index) => (
        //   <div key={index}
        //     style={user.aktif
        //       ? { border: '1px solid black', margin: 5, padding: 10 }
        //       : { backgroundColor: 'red' }}>

        //     <h1>{user.aktif ? user.isim : "undefined"}</h1>
        //     <h1>{user.aktif}</h1>

        //   </div>
        // ))
      }
    </div >
  )
}

export default App
