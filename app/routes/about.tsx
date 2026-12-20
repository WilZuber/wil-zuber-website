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

      <Navbar title="About"></Navbar>

      <div className="flex flex-row gap-5 bg-nlpgrey justify-center min-h-screen">

        <div className="hidden md:block min-w-72 mt-8"></div>

        <div className="flex flex-col md:flex-row items-center md:items-start bg-nlpgrey">
          <div className="shrink-0">
            <img
              className="w-60 h-60 min-w-60 m-6 md:ml-10 object-cover shrink-0"
              src="/wil.jpg"
              alt=""
            ></img>
          </div>
          <div className="flex flex-col gap-1.5 w-full max-w-116 bg-grey px-6 py-8 sm:px-12 sm:py-10 md:w-3xl">
            <h1 id='person-first' className='text-2xl sm:text-3xl font-bold mt-4'>
              <NavLink to="/" end className="hover:text-nlpdim">Wil Zuber</NavLink>
            </h1>
            <p className='text-base sm:text-lg'>Web author</p>
            <p className='text-base sm:text-lg'>Hobbyist Artist, Writer, and Musician. I love sci-fi and all things horror.</p>
          </div>
        </div>

        <div className="hidden md:block min-w-72"></div>
      </div>

    </div>
  ];
}
