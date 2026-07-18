import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import NotifyMe from "@/components/NotifyMe";
import { getProductBySlug, products } from "@/lib/products";

type NotifyPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: NotifyPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return { title: "Not found" };
  }

  return {
    title: `Notify me — ${product.name} | Do users get it?`,
    description: `Get notified when ${product.name} launches.`,
  };
}

export default function NotifyPage({ params }: NotifyPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col bg-gray-50">
      <div className="flex flex-1 items-center px-6 py-16 sm:py-24 lg:px-8">
        <div className="mx-auto w-full max-w-lg">
          <Link
            href="/#tools"
            className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
          >
            ← Back to all tools
          </Link>

          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Coming soon
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-7 text-gray-600">
              {product.description}
            </p>
            <NotifyMe
              productSlug={product.slug}
              productName={product.name}
            />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
