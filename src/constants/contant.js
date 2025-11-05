import WebApp from "../assets/webapp.webp";
import UX from "../assets/ux.jpg";
import Vibe from "../assets/vibe.jpg";
import MobApp from "../assets/mobapp.png";

const navLinks = [
  { name: "Home", path: "/" , id: '#home'},
  { name: "About", path: "./about" , id: '#about' },
  { name: "Services", path: "/services" , id: '#services'},
  { name: "Contact", path: "/contact" , id: '#contact' },
];

const services = [
  {
    id: crypto.randomUUID(),
    imgUrl: WebApp,
    title: "Web Development",
    Description:
      "I build fast, responsive, and user-friendly web applications using modern technologies like React and Next.js.",
  },
  {
    id: crypto.randomUUID(),
    imgUrl: UX,
    title: "UI/UX Design",
    Description:
      "I craft clean, engaging, and intuitive user interfaces that deliver seamless user experiences.",
  },
  {
    id: crypto.randomUUID(),
    imgUrl: Vibe,
    title: "Brand & Visual Design",
    Description:
      "I help brands create a strong digital identity with visually appealing and consistent design systems.",
  },
  {
    id: crypto.randomUUID(),
    imgUrl: MobApp,
    title: "Mobile Development",
    Description:
      "I develop smooth, high-performing mobile apps with responsive layouts and modern design principles.",
  },
];

export { navLinks, services };
