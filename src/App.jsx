import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"
import './App.scss'
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from './components/navbar.jsx';
import Home from './components/home.jsx';
import Footer from './components/footer.jsx';
import IntroAnimation from './components/IntroAnimation.jsx';
import LoadingCircle from './components/LoadingCircle.jsx';
import { getCanonicalUrl, getSeo, normalizePathname } from './data/seo.js';

const OverMij = lazy(() => import('./components/over-mij.jsx'));
const Projecten = lazy(() => import('./components/projecten.jsx'));
const NotFound = lazy(() => import('./components/not-found.jsx'));
const Privacy = lazy(() => import('./components/privacy.jsx'));
const GmosApp = lazy(() => import('./gmos/GmosApp.jsx'));

const routes = [
  { path: "/", element: <Home /> },
  { path: "/over-mij", element: <OverMij /> },
  { path: "/projecten", element: <Projecten /> },
  { path: "/privacy", element: <Privacy /> },
  { path: "/gmos", element: <GmosApp /> },
  { path: "*", element: <NotFound /> },
];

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
  const [introActive, setIntroActive] = useState(pathname === "/");
  const finishIntro = useCallback(() => setIntroActive(false), []);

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
  const showFooter = pathname !== "/gmos" && (pathname === "/projecten" || !pathname.startsWith("/projecten"));

  const routeFallback = (
    <div className="route-loading-state">
      <LoadingCircle label="Pagina wordt geladen..." />
    </div>
  );

  return (
    <>
      {pathname === "/" && introActive && <IntroAnimation onComplete={finishIntro} />}
      {showNavbar && <Navbar key={location.pathname} introActive={pathname === "/" && introActive} />}

      <Suspense fallback={routeFallback}>
        <Routes>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Routes>
      </Suspense>
      {showFooter && <Footer />}
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default App;
