import { authClient } from '@/lib/auth-client'
import { cookies } from 'next/headers'
import React from 'react'

const HomePage = async() => {

  const cookieStore = await cookies()
  console.log("cookie", cookieStore)


  const  res = await fetch("http://localhost:5000/api/auth/get-session",{
    headers: {
      cookie: cookieStore.toString()
    }
  })
  console.log(await res.json())
  return (
    <div>Home page</div>
  )
}

export default HomePage