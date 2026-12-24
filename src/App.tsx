import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { notFound, routes, type RouteDef } from './routes';
import './styles/index.css';

function Page({ route }: { route: RouteDef }) {
  useEffect(() => {
    document.title = route.meta.title;
  }, [route]);
  return route.element;
}

/** Scrolls to the top on page change, or to the #hash target. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        {routes.map((r) => (
          <Route key={r.path} path={r.path} element={<Page route={r} />} />
        ))}
        <Route path="*" element={<Page route={notFound} />} />
      </Routes>
    </>
  );
}
