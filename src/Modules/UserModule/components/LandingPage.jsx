import React from 'react'
import Header from './../../../components/sections/Header';
import Hero from './../../../components/sections/Hero';
import Stats from './../../../components/sections/Stats';
import Features from './../../../components/sections/Features';
import About from '../../../components/sections/About';
import TeachingTools from './../../../components/sections/TeachingTools';
import Courses from './../../../components/sections/Courses';
import Testimonials from './../../../components/sections/Testimonials';
import News from '../../../components/sections/News';
import Footer from './../../../components/sections/Footer';

const LandingPage = () => {
  return (
     <div className="w-full">
         <Header />
         <main>
           <Hero />
           <Stats />
           <Features />
           <About />
           <TeachingTools />
           <Courses />
           <Testimonials />
           <News />
         </main>
         <Footer />
       </div>
  )
}

export default LandingPage