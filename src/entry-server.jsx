import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from './App';

export { pageMeta, siteUrl } from './data/pageMeta';

export const render = (route) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={route}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>
  );
