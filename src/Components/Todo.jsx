import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, updateTodo } from '../Feature/Todo'

function Todo() {
    const todos = useSelector(state => state.todos ?? [])
    const dispatch = useDispatch()
    const [editingId, setEditingId] = useState(null)
    const [editText, setEditText] = useState('')

    const startEdit = (todo) => {
        setEditingId(todo.id)
        setEditText(todo.text)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setEditText('')
    }

    const saveEdit = (id) => {
        if (!editText.trim()) return
        dispatch(updateTodo({ id, text: editText }))
        cancelEdit()
    }

  return (
    <>
      <h2 className="text-2xl font-bold text-black mb-2">Todos</h2>
      <ul className="w-full max-w-md">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mt-3 flex flex-col gap-3 bg-zinc-800 px-5 py-4 rounded-lg shadow-lg hover:bg-zinc-700 transition"
          >
            {editingId === todo.id ? (
              <div className="flex gap-3">
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 rounded border border-gray-600 bg-zinc-900 px-3 py-2 text-white"
                />
                <button
                  onClick={() => saveEdit(todo.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 rounded"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-3 rounded"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <span className="text-white text-lg">{todo.text}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(todo)}
                    className="bg-white hover:bg-slate-200 text-slate-900 p-2 rounded-lg border border-slate-300 shadow-sm transition min-w-[60px] flex items-center gap-2"
                    aria-label="Edit todo"
                  >
                    <i className="fa-solid fa-pen fa-fw text-slate-900 text-lg"></i>
                    <span className="text-slate-900 text-sm">Edit</span>
                  </button>
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="bg-white hover:bg-slate-200 text-slate-900 p-2 rounded-lg border border-slate-300 shadow-sm transition min-w-[60px] flex items-center gap-2"
                    aria-label="Delete todo"
                  >
                    <i className="fa-solid fa-trash fa-fw text-slate-900 text-lg"></i>
                    <span className="text-slate-900 text-sm">Delete</span>
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todo