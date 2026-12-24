import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { notFound, routes } from './routes';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Renders one URL to HTML plus its <head> tags. */
export function render(url: string) {
  const route = routes.find((r) => r.path === url) ?? notFound;
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const head = [
    `<title>${escape(route.meta.title)}</title>`,
    `<meta name="description" content="${escape(route.meta.description)}">`,
  ].join('\n');
  return { html, head };
}

export const prerenderPaths = routes.map((r) => r.path);
