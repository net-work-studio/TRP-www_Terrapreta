import { expect, test } from "bun:test";
import { javascriptLanguage } from "@codemirror/lang-javascript";
import { syntaxTree } from "@codemirror/language";
import { groq } from "@sanity/lezer-groq";
import { EditorState } from "@uiw/react-codemirror";

test.each([
  ["GROQ", groq(), "*[_type == $type]"],
  ["params", javascriptLanguage, '{"type":"project"}'],
] as const)("Vision initializes the %s editor", (_name, extension, doc) => {
  const state = EditorState.create({ doc, extensions: [extension] });
  expect(state.doc.toString()).toBe(doc);
  expect(syntaxTree(state).length).toBe(doc.length);
});
