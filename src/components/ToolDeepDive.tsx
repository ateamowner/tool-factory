import { DEEP_DIVES } from "@/data/deep-dives";

/** "How it works", step-by-step examples, and common mistakes for one tool. */
export function ToolDeepDive({ slug }: { slug: string }) {
  const dive = DEEP_DIVES[slug];
  if (!dive) return null;
  return (
    <>
      <section className="mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90" aria-labelledby="how-it-works-heading">
        <h2 id="how-it-works-heading" className="text-2xl font-semibold tracking-tight text-text">
          How the {dive.name} works
        </h2>
        {dive.howItWorks.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h3 className="text-xl font-semibold tracking-tight text-text">Formulas</h3>
        <ul className="list-disc space-y-1 pl-6">
          {dive.formulas.map((formula) => (
            <li key={formula}>
              <code className="font-mono text-[15px]">{formula}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-3xl space-y-6 text-[17px] leading-7 text-text/90" aria-labelledby="step-examples-heading">
        <h2 id="step-examples-heading" className="text-2xl font-semibold tracking-tight text-text">
          Step-by-step examples
        </h2>
        {dive.examples.map((example) => (
          <div key={example.id} className="border-t border-border pt-4">
            <h3 className="text-xl font-semibold tracking-tight text-text">{example.title}</h3>
            <ol className="mt-2 list-decimal space-y-1 pl-6">
              {example.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-2">
              <strong className="text-text">Result:</strong> {example.result}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90" aria-labelledby="mistakes-heading">
        <h2 id="mistakes-heading" className="text-2xl font-semibold tracking-tight text-text">
          Common mistakes
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          {dive.mistakes.map((mistake) => (
            <li key={mistake}>{mistake}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
