import { Suspense, lazy, useEffect, useLayoutEffect } from 'react'
import { SpeedInsights } from "@vercel/speed-insights/react"
import './App.scss'
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from './components/navbar.jsx';
import Home from './components/home.jsx';

const OverMij = lazy(() => import('./components/over-mij.jsx'));
const Projecten = lazy(() => import('./components/projecten.jsx'));
const Pokemon = lazy(() => import('./components/pokemon.jsx'));
const List = lazy(() => import('./components/PokemonList.jsx'));
const Teams = lazy(() => import('./components/teams.jsx'));
const PokemonDetail = lazy(() => import('./components/PokemonDetail.jsx'));
const NotFound = lazy(() => import('./components/not-found.jsx'));
const Rijschool = lazy(() => import('./components/rijschool.jsx'));


function App() {

  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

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

  const routeFallback = (
    <main className="container py-5 route-loading-state">
      <p className="mb-0">Pagina wordt geladen...</p>
    </main>
  );

  return (
    <>
      {showNavbar && <Navbar />}

      <Suspense fallback={routeFallback}>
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
      </Suspense>
      <SpeedInsights />
    </>
  );
}

export default App;
