import { v4 as uuidv4 } from 'uuid';
import { formatTimeStamp } from "../utils/formatTimeStamp";
import './index.css';
import { UseErrorStatus } from '../hooks/useError';

export const TodoPanel = ({addTodoToLocalStorage,cancelTodoLocalStorage})=>{
  const [errorStatus, handleErrorStatus] = UseErrorStatus()

  const submitTodo = (formData)=>{
    try {
      const id = uuidv4()
      const title = formData.get("title")
      if(title === undefined || title === null || title === ""){
        throw new Error("Title Cannot be empty!")
      }
      const description = formData.get("description")
      const timeStamp = formatTimeStamp()
      const isCompleted = false    
      addTodoToLocalStorage({id,title,description,timeStamp,isCompleted})
    } catch (error) {
       handleErrorStatus(true, error.message)
    }
  } 


  return (
      <div className='panel-parent'>

      { errorStatus.isError && 
        <div className='error-container'>
          <strong className='error-message'>{errorStatus.message}</strong>
          <button onClick={()=>{handleErrorStatus(false,null)}}>X</button>
        </div>
      }  
      <form action={submitTodo}>
        <label>
            Title: 
            <br />
            <input name="title"/>
        </label>
        <hr />
        <label>
            Write your description:  
            <br />          
            <textarea name="description" rows={4} cols={40} />
        </label>

        <hr />

      <div className='todo-panel-layout'>
        <button type="submit">Add to do</button>
        <button type="button" onClick={cancelTodoLocalStorage}>cancel</button>
      </div>
      </form>
    </div>    
  )
}