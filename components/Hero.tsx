export default function Hero() {
  return (
    <section className="px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Do users get it?
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          Affordable UX research tools for teams of any size.
        </p>
        <div className="mt-10">
          <a
            href="#notify"
            className="rounded-md bg-gray-900 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            Notify me when it&apos;s ready
          </a>
        </div>
      </div>
    </section>
  );
}
