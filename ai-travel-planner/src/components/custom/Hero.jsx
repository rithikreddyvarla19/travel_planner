import React from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='flex flex-col items-center mx-56 gap-9'>
      
      <h1
        className='font-bold text-[48px] leading-tight text-center mt-16 text-gray-800'
      >
        <span className='text-[#074799]'>Plan Smarter, Travel Better:</span> AI-Powered Journeys for Every Explorer
      </h1>
      <p className='text-lg text-gray-600 text-center max-w-2xl'>
        Simplify your travel planning with intelligent tools that craft unique itineraries designed around your dreams and budget.
      </p>
   
      <Link to={'/create-trip'}>
        <Button className='px-6 py-3 text-lg bg-[#074799]'>Start Planning Now</Button>
      </Link>

      <img src='/flight.png' className='rounded-lg shadow-lg' alt='Travel illustration' />
    </div>
  )
}

export default Hero
