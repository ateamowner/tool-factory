import { EXAMPLES } from "@/data/examples";

/** `#examples`: omitted entirely when a tool has no verified examples. */
export function WorkedExamples({ slug, toolTitle }: { slug: string; toolTitle: string }) {
  const examples = EXAMPLES[slug];
  if (!examples || examples.length === 0) return null;
  return (
    <section id="examples" data-section="examples" className="mt-12" aria-labelledby="examples-heading">
      <h2 id="examples-heading" className="t-h2 text-text">
        Worked examples
      </h2>
      <div
        className="table-wrap mt-5"
        role="region"
        aria-label={`${toolTitle} worked examples`}
        tabIndex={0}
      >
        <table className="ex-table">
          <thead>
            <tr>
              <th scope="col">Example</th>
              <th scope="col">Inputs</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {examples.map((example) => (
              <tr key={example.title}>
                <th scope="row" className="!bg-transparent !font-sans !text-sm !normal-case !tracking-normal !text-text">
                  {example.title}
                </th>
                <td>{example.inputs}</td>
                <td className="ex-result">
                  {example.result}
                  {example.note ? (
                    <span className="mt-1 block font-sans text-sm text-muted">{example.note}</span>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
