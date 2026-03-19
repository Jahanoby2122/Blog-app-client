import { error } from 'console'
import React from 'react'



export const dynamic = "force-dynamic"
const AboutPage = async() => {
  await new Promise((resolve)=> setTimeout(resolve, 1000))


  return (
    <div>AboutPage</div>
  )
}

export default AboutPage