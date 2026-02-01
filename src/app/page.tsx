'use client';

import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import SmoothScroll from '../components/SmoothScroll';

export default function Home() {
  return (
    <div className="bg-white dark:bg-black">
      <SmoothScroll />
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
