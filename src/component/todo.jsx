import './index.css'
export const Todo = ({id , title, description, timeStamp, isCompleted, removeTodoFromLocalStorage, handleCompleteStatus })=>{    
    return (
        <li key={id}>
            <div>
                <div>
                    <h4 className={isCompleted ? "todo-completed" : ""}>{title}</h4>
                        <hr />
                    <p className={isCompleted ? "todo-completed" : ""}>{description}</p>
                    <time>{timeStamp}</time>
                </div>
                <button onClick={removeTodoFromLocalStorage}>Remove</button>
                <button onClick={handleCompleteStatus}>{ isCompleted ? "Pending" : "Done"}</button>                
            </div>
        </li>
    )
}