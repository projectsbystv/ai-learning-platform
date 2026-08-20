import React from 'react'
import { Button } from "@/components/ui/button";
import { ArrowUpIcon } from "lucide-react"


const Page = () => {
  return (

     <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button variant="secondary">Button</Button>
      <Button variant="outline" size="lg" aria-label="Submit">
        <ArrowUpIcon />
      </Button>
    </div>

  )
}

export default Page