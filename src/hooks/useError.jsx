import { useState } from "react"

export const UseErrorStatus = ()=>{

    const [errorStatus, setError] = useState({
        isError: false,
        message: null
    })

    const handleErrorStatus = (isError,message)=>{        
        setError(prev=> ({...prev, isError: isError, message:message }))
    }

    return [errorStatus, handleErrorStatus]
}