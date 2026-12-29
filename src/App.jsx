import { Todo } from "./component/todo"
import { TodoPanel } from "./component/todopanel"
import { UseLocalStorage } from "./hooks/useLocalStorage"

const App = ()=>{
  const [{todos, renderPanel} , createTodoLocalStorage, cancelTodoLocalStorage, addTodoToLocalStorage, removeTodoFromLocalStorage, handleCompleteStatus] = UseLocalStorage()  

  return (
    <div className="layout">
      <h1>To do Notes</h1>
      <h2>Todo Container</h2>
      <button onClick={createTodoLocalStorage}>+ Create todo</button>
      <div>
        { 
          todos.length === 0 ? <h3>No todo exist </h3> :
          <ul>
            {todos.map(todo => <Todo
                key={todo.id} 
                id={todo.id} 
                title={todo.title} 
                description={todo.description}
                isCompleted={todo.isCompleted}
                timeStamp={todo.timeStamp} 
                removeTodoFromLocalStorage={()=>{removeTodoFromLocalStorage(todo.id)}}
                handleCompleteStatus={()=>{handleCompleteStatus(todo.id)}}

                />)}
          </ul>
        }
      </div>
      { renderPanel  && <TodoPanel  addTodoToLocalStorage={addTodoToLocalStorage} cancelTodoLocalStorage={cancelTodoLocalStorage}/>}
    </div>
      
)

}

export default App