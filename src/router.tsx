import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  // When the app is built for a subpath host (GitHub Pages), Vite's BASE_URL
  // carries the prefix (e.g. "/Commodvs-Clothing/"); the router must match
  // it so links and navigation stay under the subpath. Root deploys keep "/".
  const basepath = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

  const router = createRouter({
    routeTree,
    basepath,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
