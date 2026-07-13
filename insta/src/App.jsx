import React from 'react'
import Sidebar from './Sidebar'

function App() {
  return (
    <div className="d-flex vh-100 bg-secondary">
      <div className="w-20 bg-white"><Sidebar/></div>
      <div className="w-50">feed</div>
      <div className="w-30 bg-black">Suggestions</div>
    </div>
  )
}

export default App