import Image from "next/image";
import Navbar from "../pages/Navbar";
import Tarifs from "../pages/tarfis";
import Contact from "../pages/contact";


export default function Home() {
  return (
        <header>
          <Navbar />
            <Tarifs />
            <Contact />
        </header>
  );
}
