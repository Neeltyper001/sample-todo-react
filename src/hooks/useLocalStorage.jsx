import {useEffect, useState } from "react";

export const UseLocalStorage = ()=>{    
    const [todoState, setTodoState] = useState({
        todos: JSON.parse(localStorage.getItem('todos')) || [],
        renderPanel : false,                       
    })    

    const createTodoLocalStorage = ()=>{
        setTodoState(prev => ({...prev,renderPanel: !prev.renderPanel}))
    }

    const cancelTodoLocalStorage = ()=>{
        setTodoState(prev => ({...prev,renderPanel: false}))
    }
 
    const addTodoToLocalStorage = (todo)=>{
        if (!todo){
            return
        }        
        setTodoState((prev) => 
        {
            const prevTodos = [...prev.todos]
            prevTodos.push(todo)
            return {...prev,todos: prevTodos,renderPanel: !prev.renderPanel}
        }
        )
    }

    const removeTodoFromLocalStorage = (todo_id)=>{
        if (!todo_id){
            return             
        }

        let prevTodos = [...todoState.todos]
        prevTodos = prevTodos.filter(({id})=> id !== todo_id)

        setTodoState(prev => ({...prev, todos: prevTodos}))
        // localStorage.setItem("todos",JSON.stringify(todoState.todos))
    }

    const handleCompleteStatus = (todo_id)=>{
        if (!todo_id){
            return
        }

        const prevTodos = [...todoState.todos]
        let todoToUpdate = prevTodos.find(x => x.id === todo_id); 
        // changes the status of completion
        todoToUpdate.isCompleted = !todoToUpdate.isCompleted

        const todoToUpdateIndex = prevTodos.findIndex(x => x.id === todo_id)
        prevTodos[todoToUpdateIndex] = todoToUpdate

        // prevTodos has now updated status
        setTodoState(prev => ({...prev, todos: prevTodos}))
    }

    useEffect(()=>{        
        localStorage.setItem('todos',JSON.stringify(todoState.todos))
    },[todoState.todos])


    return [todoState , createTodoLocalStorage, cancelTodoLocalStorage, addTodoToLocalStorage, removeTodoFromLocalStorage,handleCompleteStatus]
        
    
}