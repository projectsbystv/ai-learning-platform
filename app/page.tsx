import React from 'react'
import { Button } from "@/components/ui/button";
import CompanionCard from '@/components/ui/CompanionCard';
import CompanionsList from '@/components/ui/CompanionsList';
import CTA from '@/components/ui/CTA';
import { recentSessions } from '@/constants';


const Page = () => {

  return (
    <main>
    <h1 className = "test-2xl underline"> Popular Companions</h1>
    <section className = "home-section"> 
      <CompanionCard 
      id = "123"
      name = "Neura the Brainy Explorer"
      topic = "Neural Network of the Brain"
      subject = "science"
      duration = {45}
      color = "#ffda6e"
      />
      
      <CompanionCard 
        id = "456"
        name = "Countsy the Number Wizard"
        topic = "Derivates"
        subject = "science" 
        duration = {30 }
        color = "#e5d0ff"
        />

      <CompanionCard 
        id = "789"
        name = "Verba the Vocabulary Builder"
        topic = "language"
        subject = "Englisch Literature" 
        duration = {30 }
        color = "#BDE7FF"
        />

    </section>

    <section className="home-section">
      <CompanionsList 
            title = "Recently completed sessions" 
            companions = {recentSessions}
            classNames = "w-2/3 max-lg:w-full"
            /> 

      <CTA />

    </section>
    </main>
  )
}

export default Page