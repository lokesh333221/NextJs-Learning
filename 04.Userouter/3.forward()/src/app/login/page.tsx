
"use client";
import { useRouter } from 'next/navigation';
import React from 'react'

const Login = () => {

    const router=useRouter()
  return (
    <div> 
        <div>Login</div><br/>

    <button onClick={()=>router.back()}> back</button>
    </div>
  
    
  )
}

export default Login