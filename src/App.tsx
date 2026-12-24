import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Scene from "./scene/Scene";
import { scroll } from "./scene/store";
import { useLenis } from "./hooks/useLenis";
import Hud from "./hud/Hud";
import Hero from "./chapters/Hero";
import Origin from "./chapters/Origin";
import Toolbox from "./chapters/Toolbox";
import Projects from "./chapters/Projects";
import PartTwo from "./chapters/PartTwo";
import Guitar from "./chapters/Guitar";
import Beats from "./chapters/Beats";
import Contact from "./chapters/Contact";
import Reviews from "./chapters/Reviews";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function App() {
  const main = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useLenis();

  useGSAP(
    () => {
      // Group chapters by the scene they belong to, one trigger per scene
      const groups = new Map<number, HTMLElement[]>();
      gsap.utils.toArray<HTMLElement>("[data-scene]").forEach((el) => {
        const i = Number(el.dataset.scene);
        groups.set(i, [...(groups.get(i) ?? []), el]);
      });
      groups.forEach((els, i) => {
        ScrollTrigger.create({
          trigger: els[0],
          endTrigger: els[els.length - 1],
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => {
            if (self.isActive) {
              scroll.scene = i;
              scroll.local = self.progress;
              setActive(i);
            }
          },
          onUpdate: (self) => {
            if (scroll.scene === i) scroll.local = self.progress;
          },
        });
      });

      gsap.to("#hud-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#story",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: main },
  );

  const jump = (i: number) =>
    document
      .querySelector(`[data-scene="${i}"]`)
      ?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Scene />
      <Hud active={active} onJump={jump} />
      <div
        id="hud-progress"
        className="fixed left-0 top-0 z-20 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-cyan-300 via-pink-400 to-amber-300"
      />
      <main ref={main} id="story" className="relative z-10">
        <Hero />
        <Origin />
        <Toolbox />
        <Projects />
        <PartTwo />
        <Guitar />
        <Beats />
        <Contact />
        <Reviews />
      </main>
    </>
  );
}
