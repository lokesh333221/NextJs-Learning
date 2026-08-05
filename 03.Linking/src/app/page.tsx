import Link from 'next/link'
import React from 'react'

const user = () => {
  return (
    <div>this is defautl page<br/>
    <Link href="/about" className='underline'>lick here to go to about page</Link>
    
    </div>
  )
}

export default user