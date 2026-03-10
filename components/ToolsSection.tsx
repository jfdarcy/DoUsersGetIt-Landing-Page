const tools = [
  {
    name: "5-second test",
    description:
      "Measure first impressions—show a design for 5 seconds, capture what users remember.",
  },
  {
    name: "Card sort",
    description:
      "Understand how users organize information and mental models.",
  },
  {
    name: "First-click test",
    description:
      "See where users click first to complete a task.",
  },
  {
    name: "Heuristic review",
    description:
      "AI-assisted evaluation against usability principles.",
  },
];

export default function ToolsSection() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Coming soon
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">
          Four research tools to help you understand your users.
        </p>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:max-w-none lg:grid-cols-2">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {tool.name}
              </h3>
              <p className="mt-2 text-gray-600">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
