

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './App.css'
import { Trash } from 'lucide-react';

const App = () => {
  const [todos, setTodos] = useState([])
  const [addtodo, settodo] = useState("")
  const [description, setDescription] = useState("")

  const loadtodos = async () => {
    const response = await axios.get("http://localhost:3000/")
    setTodos(response.data)
  }

  const addNewTodo = async () => {
    await axios.post("http://localhost:3000/item", {
      todo: addtodo,
      description: description
    })
    settodo("")
    setDescription("")
    loadtodos()
  }

  const deleteTodo = async (index) => {
    await axios.delete(`http://localhost:3000/item/${index}`)
    loadtodos()
  }

  useEffect(() => {
    loadtodos()
  }, [])

  return (
    <div>
       <h1 style={{textAlign:'center' ,backgroundColor:"green", color:"white",}}>TODO APPLICATION</h1>
      <div className='arrange-todo'>
       
        {todos.map((item, index) => (
          <h1 className='todo-item' key={index}>
            <span><b>{item.todo}</b> <br></br> {item.description}</span>
            <Trash onClick={() => deleteTodo(index)} />
          </h1>
        ))}
      </div>

      <div className='input-flex'>
        <input
          className='todo-input'
          type="text"
          placeholder='Add a new task...'
          value={addtodo}
          onChange={(e) => settodo(e.target.value)}
        />

        <input
          className='todo-input'
          type="text"
          placeholder='Add a description...'
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className='add-button' onClick={addNewTodo}>
          Add
        </button>
      </div>
    </div>
  )
}

export default App
