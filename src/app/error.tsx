"use client"

import Link from "next/link"

import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

const ErrorPage = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center gap-y-4">

        <AlertTriangle className="size-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Something went wrong.</p>

        <Button variant="outline"
        render={
            <Link href="/" className="flex items-center gap-x-2">
                <span>Go Back</span>
            </Link>
        } />
      
    </div>
  )
}

export default ErrorPage
