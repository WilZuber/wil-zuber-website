import type { Route } from "./+types/home";
import { NavLink } from "react-router";
import { Welcome } from "../welcome/welcome";
import Navbar from "../components/navbar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Wil Zuber" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return [
    <div className="flex flex-col">


      <Navbar title="Articles"></Navbar>


      <div className="flex flex-row gap-5 bg-nlpgrey justify-center min-h-screen">

        <div className="hidden md:block min-w-72 mt-8"></div>

        <div className="flex flex-col gap-1.5 w-full max-w-3xl bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
          <h1 id='person-first' className='text-2xl sm:text-3xl font-bold mt-4'>Peer-Reviewed Journal and Conference Papers</h1>
          <p className='text-base sm:text-lg'> Adrian Heffelman*, Wilson Zuber*, Mitrasree Deb, Aishwarya Manjunath, Hanze Aggabao, Hamza Magsi, Maya Galley, Mirza Tairin, Moushumi Sharmin. The Good, the Bad, and the Potential of AI-based Systems in Computing Education. IEEE COMPSAC 2025</p>
        </div>

        <div className="hidden md:block min-w-72"></div>
      </div>

    </div>
  ];
}
