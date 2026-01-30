import React, { useState } from 'react'



const App = () => {


  const [taskValue, settaskValue] = useState("");
  const [editValue, seteditValue] = useState("");
  const [editconst, setEditconst] = useState("");
  const [startEditing, setStartEditing] = useState(false);

  const [todos, setTodos] = useState([])

  const submitTodo = () => {
    setTodos([...todos, taskValue])

    console.log(todos)
  }

  const deleteTodo = (i) => {
    let filter = todos.filter((_, index) => index !== i)

    setTodos(filter)

    // let newArr = [...todos]

    // newArr.splice(i,1)

    // setTodos(newArr)
  }

  let editIndex

  const editTodo = (i) => {
    let editChosen = todos.filter((_, index) => index == i)
    // settaskValue(editChosen)


    seteditValue(editChosen)
    setEditconst(editChosen)
    setStartEditing(true)

  }


  const actualEdit = () => {

    // console.log(i)

    let editIndex = todos.findIndex((todo) => todo == editconst)
    
    let spreadTodo = [...todos]
    spreadTodo[editIndex] = editValue

    console.log(editIndex)

    setTodos(spreadTodo)

    setStartEditing(false)
  }


  return (
    <div className='todo-container'>
      <div className="todo-input-container">
          <input
          type="text"
          placeholder="Set todo task"
          onChange={(e) => settaskValue(e.target.value)}
          value={taskValue}
          className='todo-input'
        />



        <button onClick={submitTodo} className='todo-submit'>Submit</button>
      </div>
      
      {startEditing ? (
        <div className="modal-overlay">
            <div className="modal">

          <input
          type="text"
          placeholder="Edit todo task"
          onChange={(e) => seteditValue(e.target.value)}
          value={editValue}
          className="modal-input"
        />

        <button onClick={()=>{actualEdit()}}
            className="modal-button"
          >Edit Todo</button>
          
        </div>

          
        </div>

              ) : ""
      }


      <div className="todo-list">
        {todos.map((todo, index) => (
          <div className="todo-item" key={index}>
            <p className='todo-text'>{todo}</p>

            <div className="todo-buttons">
              <button className="btn btn-edit" onClick={() => {editTodo(index)}}>Edit</button>


              <button className="btn btn-delete" onClick={()=>{
                deleteTodo(index)
              }}>Delete</button>
            </div>
          </div>
        ))}
      </div>


    </div>
  )
}

export default App