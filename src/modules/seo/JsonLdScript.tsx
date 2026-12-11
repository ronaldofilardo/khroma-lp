interface JsonLdScriptProps {
  graph: Record<string, unknown>;
}

export function JsonLdScript({ graph }: JsonLdScriptProps) {
  const serialized = JSON.stringify(graph).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
