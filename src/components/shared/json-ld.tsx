import { stegaClean } from "next-sanity";

type JsonLdProps = {
  data: Record<string, unknown>;
  id?: string;
};

export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      // oxlint-disable-next-line react/no-danger -- Escaping every < prevents CMS content from closing the JSON-LD script.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(stegaClean(data)).replace(/</g, "\\u003c"),
      }}
      id={id}
      type="application/ld+json"
    />
  );
}
