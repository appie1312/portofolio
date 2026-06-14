import { Suspense, lazy, useEffect, useLayoutEffect } from 'react'
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"
import './App.scss'
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from './components/navbar.jsx';
import Home from './components/home.jsx';
import Footer from './components/footer.jsx';
import { getCanonicalUrl, getSeo, normalizePathname } from './data/seo.js';

const OverMij = lazy(() => import('./components/over-mij.jsx'));
const Projecten = lazy(() => import('./components/projecten.jsx'));
const Pokemon = lazy(() => import('./components/pokemon.jsx'));
const List = lazy(() => import('./components/PokemonList.jsx'));
const Teams = lazy(() => import('./components/teams.jsx'));
const PokemonDetail = lazy(() => import('./components/PokemonDetail.jsx'));
const NotFound = lazy(() => import('./components/not-found.jsx'));
const Rijschool = lazy(() => import('./components/rijschool.jsx'));
const Privacy = lazy(() => import('./components/privacy.jsx'));

function updateMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    const [, attributeName, attributeValue] = selector.match(/meta\[(.+?)="(.+?)"\]/) || [];
    if (attributeName && attributeValue) element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }

  element.setAttribute(attribute, value);
}


function App() {

  const location = useLocation();
  const pathname = normalizePathname(location.pathname);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const seo = getSeo(pathname);
    const canonicalUrl = getCanonicalUrl(seo.canonicalPath);

    document.title = seo.title;
    updateMeta('meta[name="description"]', "content", seo.description);
    updateMeta('meta[name="robots"]', "content", seo.index ? "index, follow" : "noindex, follow");
    updateMeta('meta[property="og:title"]', "content", seo.title);
    updateMeta('meta[property="og:description"]', "content", seo.description);
    updateMeta('meta[property="og:url"]', "content", canonicalUrl);
    updateMeta('meta[name="twitter:title"]', "content", seo.title);
    updateMeta('meta[name="twitter:description"]', "content", seo.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }, [pathname]);

  const showNavbar =
    pathname === "/" ||
    pathname === "/over-mij" ||
    pathname === "/projecten" ||
    pathname === "/privacy";
  const showFooter = !pathname.startsWith("/projecten");

  const routeFallback = (
    <main className="container py-5 route-loading-state">
      <p className="mb-0">Pagina wordt geladen...</p>
    </main>
  );

  return (
    <>
      {showNavbar && <Navbar key={location.pathname} />}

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
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {showFooter && <Footer />}
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default App;
