"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const INITIAL_COINS = 42;

export default function Home() {
  const [coins, setCoins] = useState(INITIAL_COINS);

  return (
    <>
      <Nav initialCoins={coins} />
      <Hero initialCoins={INITIAL_COINS} onCoinChange={setCoins} />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}
