type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Renders a JSON-LD script tag. Escapes `<` so the payload cannot close the script element. */
export const JsonLd = ({ data }: JsonLdProps) => (
  <script
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    type="application/ld+json"
  />
);
