import type { Product } from "@/lib/products";
import NotifyMeButton from "@/components/NotifyMeButton";
import ProductIcon from "@/components/ProductIcon";

type ToolCardProps = {
  product: Product;
};

export default function ToolCard({ product }: ToolCardProps) {
  return (
    <article className="relative flex flex-col rounded-2xl border border-gray-200 bg-white px-8 pb-8 pt-10">
      <span className="absolute -top-3.5 left-6 rounded-full bg-gray-800 px-3.5 py-1 text-xs font-semibold tracking-wide text-white">
        Coming Soon
      </span>

      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700"
        style={{ width: 44, height: 44 }}
      >
        <ProductIcon slug={product.slug} />
      </div>

      <h3 className="mt-5 text-xl font-bold text-gray-900">{product.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
        {product.description}
      </p>

      <div className="mt-8">
        <NotifyMeButton productSlug={product.slug} />
      </div>
    </article>
  );
}
