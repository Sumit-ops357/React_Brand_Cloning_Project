import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'

let newArray = [1,2,3,4,5,6,7,8,9];

let newObject = {
  name: "Sumit",
  surname: "Rathod",
  Age: 25,
}

function App() {


  return (
    <>
      <h1 className="bg-green-500 text-black p-4 rounded-xl">Tailwind Test</h1>

      <Card userName="Sumit Rathod" btnTxt="Click me"/>
      <Card userName="Sneha Friend" btnTxt="Visit me" />
    </>
  )
}

export default App
