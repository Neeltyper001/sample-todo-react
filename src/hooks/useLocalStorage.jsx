import {useEffect, useState } from "react";

export const UseLocalStorage = ()=>{    
    const [todoState, setTodoState] = useState({
        todos: JSON.parse(localStorage.getItem('todos')) || [],
        renderPanel : false,
        mode: "CREATE",
        isFilter: false,
        filterType: "ALL",
        currentData: null
    })    

    const createOrUpdateTodoLocalStorage = (mode,currentData=null)=>{
            setTodoState(prev => ({...prev,renderPanel: !prev.renderPanel, mode, currentData}))
    }


    const cancelTodoLocalStorage = ()=>{
        setTodoState(prev => ({...prev,renderPanel: false}))
    }

    const filterTodo = (TYPE)=>{        
        let updatedTodos = null
        switch(TYPE){
            case "ALL": 
                updatedTodos = JSON.parse(localStorage.getItem('todos')) || []
                setTodoState(prev => ({...prev,todos: updatedTodos,isFilter: false,filterType: "ALL"}))                
                break;
            
            case "PENDING":
                updatedTodos = JSON.parse(localStorage.getItem('todos')) || []
                updatedTodos = updatedTodos.filter( todo => !todo.isCompleted )
                setTodoState(prev => ({...prev,todos: updatedTodos,isFilter: true,filterType: "PENDING"}))
                break;

            case "COMPLETED":
                updatedTodos = JSON.parse(localStorage.getItem('todos')) || []
                updatedTodos = updatedTodos.filter( todo => todo.isCompleted )
                setTodoState(prev => ({...prev,todos: updatedTodos,isFilter: true,filterType: "COMPLETED"}))
                break;

            default:
                updatedTodos = JSON.parse(localStorage.getItem('todos')) || []
                setTodoState(prev => ({...prev,todos: updatedTodos,isFilter: false,filterType: "ALL"}))                
                break;
        }
    }
 
    const addOrUpdateTodoLocalStorage = (todo)=>{
        console.log(todo)    
        
        if (todoState.mode === "CREATE"){
            setTodoState((prev) => 
            {
                const prevTodos = [...prev.todos]
                prevTodos.push(todo)
                return {...prev,todos: prevTodos,renderPanel: !prev.renderPanel}
            }
            )
        }

        else{
            const prevTodos = [...todoState.todos]
            let todoToUpdate = prevTodos.find(x => x.id === todoState.currentData.id);
        // changes the status of completion            

            const todoToUpdateIndex = prevTodos.findIndex(x => x.id === todoState.currentData.id)
            const updatedTodo = {...todoToUpdate, title: todo.title, description: todo.description}
            prevTodos[todoToUpdateIndex] = updatedTodo

        // prevTodos has now updated status
            setTodoState(prev => ({...prev, todos: prevTodos,renderPanel: !prev.renderPanel}))  
        }        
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
        if(!todoState.isFilter)
            localStorage.setItem('todos',JSON.stringify(todoState.todos))
    },[todoState])


    return [
        todoState , 
        createOrUpdateTodoLocalStorage, 
        cancelTodoLocalStorage, 
        addOrUpdateTodoLocalStorage, 
        removeTodoFromLocalStorage,
        handleCompleteStatus, 
        filterTodo
    ]
        
    
}