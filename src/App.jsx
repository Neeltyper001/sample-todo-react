import { Todo } from "./component/todo"
import { TodoPanel } from "./component/todopanel"
import { UseLocalStorage } from "./hooks/useLocalStorage"
import "./App.css"
const App = ()=>{
  const [{todos, renderPanel, currentData, mode, filterType} , 
    createOrUpdateTodoLocalStorage, 
    cancelTodoLocalStorage, 
    addOrUpdateTodoLocalStorage, 
    removeTodoFromLocalStorage, 
    handleCompleteStatus,
    filterTodo
  ] = UseLocalStorage()  

  return (
    <div className="layout">
      <h1>To do Notes</h1>
      <h2>Todo Container</h2>
      <div className="main-button-containers">
        <button onClick={()=>{createOrUpdateTodoLocalStorage("CREATE", {})}}>+ Create todo</button>
        <button onClick={()=>{filterTodo("ALL")}}>All {`${filterType === "ALL" ? "("+todos.length+")": ""}`}</button>
        <button onClick={()=>{filterTodo("PENDING")}}>Pending {`${filterType === "PENDING" ? "("+todos.length+")": ""}`}</button>
        <button onClick={()=>{filterTodo("COMPLETED")}}>Completed {`${filterType === "COMPLETED" ? "("+todos.length+")": ""}`}</button>
      </div>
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
                createOrUpdateTodoLocalStorage={()=>{createOrUpdateTodoLocalStorage("UPDATE",{
                  id: todo.id, 
                  title: todo.title, 
                  description: todo.description, 
                  isCompleted: todo.isCompleted,
                  timeStamp: todo.timeStamp
                })}}
                />)}
          </ul>
        }
      </div>
      { renderPanel  && <TodoPanel currentData={currentData} mode={mode} addOrUpdateTodoLocalStorage={addOrUpdateTodoLocalStorage} cancelTodoLocalStorage={cancelTodoLocalStorage}/>}
    </div>      
)

}

export default App