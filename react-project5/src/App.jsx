import { useState } from "react"

function App() {
  const [color, setColor] = useState("olive")

  return (
    <div className="w-full h-screen duration-200 flex justify-center items-center" style={{ backgroundColor: color }}>
      <div className="bg-white p-6 rounded-lg flex gap-4">

        <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => setColor("red")}>
          Red
        </button>

        <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={() => setColor("green")}>
          Green
        </button>

        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setColor("blue")}>
          Blue
        </button>

        <button className="bg-yellow-500 text-white px-4 py-2 rounded" onClick={() => setColor("yellow")}>
          Yellow
        </button>

        <button className="bg-purple-500 text-white px-4 py-2 rounded" onClick={() => setColor("purple")}>
          Purple
        </button>

      </div>
    </div>
  )
}

export default App
