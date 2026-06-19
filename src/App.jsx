import React from 'react'
import ReactDom from 'react-dom'
import Addtodo from './Components/Addtodo'
import Todo from './Components/Todo'


function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 space-y-4">
      <h1 className="text-3xl font-bold mb-4">
        Learn about Redux Toolkit
      </h1>

      <Addtodo />
      <Todo />
    </div>
  )
}
export default App
