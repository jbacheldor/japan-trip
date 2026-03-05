'use client'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import JapanMap from "./JapanMap";
import Divider from "./Divider";
import useWindow from "./useWindow";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  // const {width, height} = useWindow()
  const [width, setWidth] = useState(0)
  const [height, setHeight] = useState(0)
  
  const styleBefore = {
    'height': '100%',
    'display': 'flex',
    'flexDirection': 'row',
    'margin': '0 20px',
    'zIndex': '2',
    'width': '100%',
    'align-items': 'flex-end',
    'position': 'fixed',
    'justifyContent': 'center',
  } as React.CSSProperties

  const styleAfter = {
    'height': height,
    'display': 'flex',
    'alignItems': 'start',
    'justifyContent': 'center',
    'zIndex': '2',
    'position': 'relative'
  } as React.CSSProperties

  gsap.registerPlugin(ScrollTrigger) 

  let el = useRef<HTMLElement>(null);
  let trigger = useRef<HTMLElement>(null);
  // let q = gsap.utils.selector(el);

  useEffect(() => {
    const { innerWidth: width, innerHeight: height } = window;
    setHeight(height)
    const element = el.current;
    let q = gsap.utils.selector(element)

    if(!element) {
      console.log('element', el.current)
      return
    }

      gsap.timeline({

        scrollTrigger: {
          markers: true,
          trigger: el.current,
          pin: true,
          // top of trigger hits middle of viewport
          start: 'top top',
          end: '+=200px',
          scrub: 1, // Softer scrubbing /
        }
      })
      .from(el.current, {
        letterSpacing: '150px',
      })
      .to( el.current, {
        ease: "power1.inOut", 
        // duration: 5,
        letterSpacing: '2px',
        // justifyContent: 'center',
        // scrub: 1,
        y: '-90%',
      })
      // .to(el.current, {
      //   letterSpacing: '2px',
      // })
      // .to(q(".letter"), {
      //   ease: "power1.inOut", 
      //   duration: 5,
      //   letterSpacing: '2px',
      //   x: function(index, target, targets) { //function-based value
      //     let center = width / 2 
      //     let { left, right } = target.getBoundingClientRect()
      //     if(index == 2) return 0
      //     else if(index == 1)return center - left - 21
      //     else if(index == 0)return center - left - 40
      //     else if(index ==3) return  center - right + 20
      //     else return center - right + 40
      //     },
      //   y: '-100%',
      // })

      // .to(q(".letter"), {
      //   xPercent: -200, // Move right
      //   // xPercent: -100, // Uncomment to move left
      //   stagger: { 
      //     amount: 0.5, // Faster wave
      //     from: "center" // Start from middle
      //   } 
      // })  
      // .to(q(".letter"), 
      // { ease: "ease.in", 
      //   duration: 1, 
      //   justifyContent: 'center',
      //   // y: function(index, target, targets) { //function-based value
          
      //   //   // return index / 50;
      //   // },
      //   // x: function(index, target, targets) { //function-based value
      //   //   let center = width / 2 
      //   //   let { left, right } = target.getBoundingClientRect()
      //   //   if(index == 2) return 0
      //   //   if(index < 2) return left - center
      //   //   else return center - right

      //   //   // return index / 50;
      //   // },},0
      // }
      // )
  }, []);


  
  return (
    <div>
      <main >
        <JapanMap/>
        <section ref={el} className='title' style={styleBefore}>
          <p className='letter'>J</p>
          <p className='letter'>A</p>
          <p className='letter'>P</p>
          <p className='letter'>A</p>
          <p className='letter'>N</p>
        </section>
        <section ref={trigger} style={{height: height}} id="tokyo">
          <section id="bv">

          </section>

        </section>
        <Divider title="Tokyo to Kyoto" dates="May 15th - May 17th" travelTime="3 hours"/>
        {/* <section id="kyoto">
        </section>
        <section id="osaka">

        </section> */}
      </main>
    </div>
  );
}
