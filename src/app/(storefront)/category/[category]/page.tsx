import Link from "next/link";
import CategoryPageClient from "./CategoryPageClient";
import { getProductList } from "@/lib/products-server";
import { getCategoryBanner, type CategoryBanner } from "@/lib/banners-server";
import type { Product } from "@/data/products";

const PAGE_SIZE = 16;
const DIRECTORY_SIZE = 100;

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ q?: string; subcategory?: string }>;
}) {
  const [{ category: categoryParam }, query] = await Promise.all([params, searchParams]);
  const decodedCategory = decodeURIComponent(categoryParam);
  const categorySlug = decodedCategory.toLowerCase().replace(/\s+/g, "-");
  const requestParams = new URLSearchParams({
    page: "1",
    limit: String(PAGE_SIZE),
    sort: "featured",
  });
  const directoryParams = new URLSearchParams({
    page: "1",
    limit: String(DIRECTORY_SIZE),
    sort: "featured",
  });

  if (!decodedCategory.toLowerCase().includes("all")) {
    requestParams.set("category", categorySlug);
    directoryParams.set("category", categorySlug);
  }
  if (query.subcategory) requestParams.set("subcategory", query.subcategory);
  if (query.q) requestParams.set("q", query.q);

  let initialProducts: Product[] = [];
  let directoryProducts: Product[] = [];
  let initialMeta = { total: 0, totalPages: 1 };
  let initialBanner: CategoryBanner | null = null;

  try {
    const [result, directory, banner] = await Promise.all([
      getProductList(requestParams),
      getProductList(directoryParams).catch((error) => {
        console.error("[CategoryPage] product directory fetch failed", error);
        return null;
      }),
      getCategoryBanner(decodedCategory),
    ]);
    initialProducts = result.products;
    directoryProducts = directory?.products ?? [];
    initialMeta = { total: result.meta.total, totalPages: result.meta.totalPages };
    initialBanner = banner;
  } catch (error) {
    console.error("[CategoryPage] initial fetch failed", error);
  }

  const requestKey = requestParams.toString();
  return (
    <>
      <CategoryPageClient
        key={`${categoryParam}:${requestKey}`}
        categoryParam={categoryParam}
        initialProducts={initialProducts}
        initialMeta={initialMeta}
        initialRequestKey={requestKey}
        initialBanner={initialBanner}
      />
      {!query.q && !query.subcategory && directoryProducts.length > 0 && (
        <section className="bg-white px-4 py-10 md:px-8" aria-labelledby="product-directory-title">
          <details className="mx-auto max-w-7xl rounded-2xl border border-black/10 bg-[var(--color-brand-sand)] px-5 py-4">
            <summary
              id="product-directory-title"
              className="editorial-heading cursor-pointer text-sm font-semibold text-[var(--color-brand-onyx)]"
            >
              Browse every product in this collection
            </summary>
            <nav aria-label="All products in this collection" className="mt-5">
              <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {directoryProducts.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/product/${product.productFamily || product.slug || product.id}`}
                      className="editorial-body text-sm text-[var(--color-brand-onyx)]/70 underline-offset-4 hover:text-[var(--color-brand-purple)] hover:underline"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </section>
      )}
    </>
  );
}
