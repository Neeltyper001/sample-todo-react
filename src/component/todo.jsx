import './index.css'
export const Todo = ({id , title, description, timeStamp, isCompleted, createOrUpdateTodoLocalStorage, removeTodoFromLocalStorage, handleCompleteStatus })=>{    
    return (
        <li key={id} className='todo'>
            <div className='todo-inner'>
                <div>
                    <h4 className={isCompleted ? "todo-completed" : ""}>{title}</h4>
                        <hr />
                    <p className={isCompleted ? "todo-completed" : ""}>{description}</p>
                    <time>{timeStamp}</time>
                </div>
                <div className='todo-buttons-container'>
                    <button onClick={removeTodoFromLocalStorage}>Remove</button>           
                    <button onClick={createOrUpdateTodoLocalStorage}>Edit</button>                
                    <button onClick={handleCompleteStatus}>{ isCompleted ? "Pending" : "Done"}</button>                
                </div>
            </div>
        </li>
    )
}