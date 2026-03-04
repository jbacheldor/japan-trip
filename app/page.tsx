'use client'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import JapanMap from "./JapanMap";
import Divider from "./Divider";

export default function Home() {
  
  gsap.registerPlugin(ScrollTrigger) 
  
  return (
    <div className="">
      <main >
        <JapanMap/>
        <section id='title'>
          <p>J</p>
          <p>A</p>
          <p>P</p>
          <p>A</p>
          <p>N</p>
        </section>
        <section id="tokyo">
          <section id="bv">

          </section>

        </section>
        <Divider title="Tokyo to Kyoto" dates="May 15th - May 17th" travelTime="3 hours"/>
        <section id="kyoto">
        </section>
        <section id="osaka">

        </section>
      </main>
    </div>
  );
}
