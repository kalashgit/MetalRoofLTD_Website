import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  const revealItems = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  if (revealItems.length) {
    gsap.fromTo(revealItems, { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", clearProps: "all",
    });
  }
  if (document.querySelector(".hero__architecture")) {
    gsap.to(".hero__architecture", {
      yPercent: 7, scale: 1.035, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 },
    });
  }
}