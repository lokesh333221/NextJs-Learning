
"use client";

import { useRouter } from "next/navigation";

  



const Page = () => {
 const router=useRouter();
  const navigate=(page:string)=>{

router.push(`/${page}`)
}
  return (
    <div>
        <button onClick={()=>navigate("login")}>click here for login page</button>
    </div>
  )
}


export default Page

