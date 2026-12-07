import Image from "next/image";
import Navbar from "../pages/Navbar";
import Tarifs from "../pages/tarfis";


export default function Home() {
  return (
      <main className="min-h-screen bg-[#E4D5C7] flex flex-col items-center justify-center p-24">
        <header>
          <Navbar />
        </header>
      </main>
  );
}
