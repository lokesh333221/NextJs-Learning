"use client";

import { useRouter } from 'next/navigation';

import React from 'react'

const Login = () => {

    const router=useRouter();

   
    
  return (
    <div>

        <button onClick={()=>router.back()}>
click again to go back
        </button>
    </div>
  )
}

export default Login