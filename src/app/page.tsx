import Image from "next/image";
import Navbar from "../pages/Navbar";
import Tarifs from "../pages/tarfis";


export default function Home() {
  return (
        <header>
          <Navbar />
            <Tarifs />
        </header>
  );
}
