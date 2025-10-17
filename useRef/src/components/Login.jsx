import React, { useRef } from 'react'

const Login = () => {
    const count = useRef(0);
    const checkValue = () => {
        count.current++;
        console.log("count vallue" + count.current)
    }

    return (
        <div>
<h1> {count.current}</h1>
<button onClick={checkValue}> check value</button> 
<h6>Check the value in console the value is updateing in console not in component ui</h6>    
   </div>
    )
}

export default Login