import { products } from "@/lib/products";
import ToolCard from "@/components/ToolCard";

export default function ToolsSection() {
  return (
    <section
      id="tools"
      className="border-t border-gray-200 bg-gray-50 px-6 py-24 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Coming soon
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">
          Four research tools to help you understand your users. Choose a tool
          to get notified when it launches.
        </p>
        <div className="mx-auto mt-16 grid grid-cols-1 gap-8 pt-4 sm:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ToolCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
