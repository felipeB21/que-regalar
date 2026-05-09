"use client";
import Hero from "@/components/hero";
import Recipient from "@/components/recipient/main";
import { useState } from "react";

export default function Home() {
  const [started, setStarted] = useState(false);
  return (
    <div>
      {!started ? <Hero onClick={() => setStarted(true)} /> : <Recipient />}
    </div>
  );
}
