import React from 'react'
import Link from 'next/link'
const about = () => {
  return (
    <div>this is about page<br/>

    <Link href="/contact" className='underline'>click this link to go to contact page</Link>

         
    </div>
  )
}

export default about