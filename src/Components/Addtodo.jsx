import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../Feature/Todo'

function Addtodo() {
    const [input, setInput] = useState('')

    const dispatch = useDispatch()

    const addTodoHandler = (e) =>{
        e.preventDefault()
        if (!input.trim()) return
        dispatch(addTodo(input))
        setInput('')
    }

   return (
  <div className="w-full max-w-md">
    <form onSubmit={addTodoHandler} className="flex items-center gap-3">
      <input
        type="text"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 bg-gray-800 rounded border border-gray-700 text-gray-100 py-2 px-3"
      />

      <button
        type="submit"
        className="text-white bg-indigo-500 py-2 px-6 rounded"
      >
        Add Todo
      </button>
    </form>
  </div>
)
}


export default Addtodo