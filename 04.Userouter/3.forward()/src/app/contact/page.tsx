"use client";

import { useRouter } from 'next/navigation';

import React from 'react'

const Contact = () => {
  const router=useRouter();
   const nav=(page:string)=>{
 router.push(`/${page}`)
   }
   return (
     <div>Home<br/>
       <button onClick={()=>nav("login")}>click here to go for login page</button><br/>
       <button onClick={()=>router.forward()}>click here for forward</button>
     </div>
   )
 }

export default Contact