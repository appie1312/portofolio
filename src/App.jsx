import { useEffect } from 'react'
import { SpeedInsights } from "@vercel/speed-insights/react"
import './App.scss'
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from './components/navbar.jsx';
import Home from './components/home.jsx';
import OverMij from './components/over-mij.jsx';
import Projecten from './components/projecten.jsx';
import Pokemon from './components/pokemon.jsx';
import List from './components/PokemonList.jsx';
import Teams from './components/teams.jsx';
import PokemonDetail from './components/PokemonDetail.jsx';
import NotFound from './components/not-found.jsx';
import Rijschool from './components/rijschool.jsx';


function App() {

  const location = useLocation();

  useEffect(() => {
    const pageTitles = {
      "/": "Abdulkadir Abdalla | Software Developer",
      "/over-mij": "Over Abdulkadir | Software Developer",
      "/projecten": "Projecten van Abdulkadir Abdalla",
      "/projecten/rijschool": "Autorijschool Rijvaardig | Project",
    };

    document.title = pageTitles[location.pathname] || "Project van Abdulkadir Abdalla";
  }, [location.pathname]);

  const showNavbar =
    location.pathname === "/" ||
    location.pathname === "/over-mij" ||
    location.pathname === "/projecten";

  return (
    <>
      {showNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/over-mij" element={<OverMij />} />
        <Route path="/projecten" element={<Projecten />} />
        <Route path="/projecten/pokemon" element={<Pokemon />} />
        <Route path="/projecten/list" element={<List />} />
        <Route path="/projecten/teams" element={<Teams />} />
        <Route path="/projecten/list/:name" element={<PokemonDetail />} />
        <Route path="/projecten/rijschool" element={<Rijschool />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      
      <SpeedInsights />
    </>
  );
}

export default App;
