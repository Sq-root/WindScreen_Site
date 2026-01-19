import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="text-4xl font-bold mb-4">Welcome to WindScreen Website</h1>
        <div className="card">
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            onClick={() => setCount((count) => count + 1)}
          >
            count is {count}
          </button>
          <p className="mt-4">
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </div>
        <p className="read-the-docs mt-4 text-gray-500">
          React Router v6 (createBrowserRouter) and Tailwind CSS v4 are now installed!
        </p>
      </header>
    </div>
  )
}

export default App
