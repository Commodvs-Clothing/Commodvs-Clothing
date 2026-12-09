import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductDetail } from "@/components/ProductDetail";
import { getProduct } from "@/data/catalog";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const p = getProduct(params.id);
    if (!p) throw notFound();
    return { id: p.id, name: p.name, description: p.description };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.name} — COMMODVS` : "Product — COMMODVS" },
      { name: "description", content: loaderData?.description ?? "COMMODVS" },
      { property: "og:title", content: loaderData ? `${loaderData.name} — COMMODVS` : "COMMODVS" },
      { property: "og:description", content: loaderData?.description ?? "COMMODVS" },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { id } = Route.useLoaderData();
  const product = getProduct(id);
  return product ? <ProductDetail key={id} product={product} /> : null;
}
