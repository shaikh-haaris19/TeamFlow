"use client"

import { Loader } from 'lucide-react'

const LoadingPage = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center">

        <Loader className="animate-spin size-8 text-muted-foreground" />
      
    </div>
  )
}

export default LoadingPage
