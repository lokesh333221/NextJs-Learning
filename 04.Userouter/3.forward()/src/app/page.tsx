"use client";
import { useRouter } from 'next/navigation';
import React from 'react'

const Home = () => {
  const router=useRouter();
  const nav=(page:string)=>{
router.push(`/${page}`)
  }
  return (
    <div>Home<br/>
      <button onClick={()=>nav("contact")}>click here to go for contact page</button>
    </div>
  )
}

export default Home