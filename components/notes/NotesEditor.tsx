import { BaseEditor, Descendant } from "slate";
import { ReactEditor } from "slate-react";

type ParagraphElement = { type: "paragraph"; children: CustomText[] };
type CodeElement = { type: "code"; children: CustomText[] };
type CustomText = { text: string };

declare module "slate" {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor;
    Element: ParagraphElement | CodeElement;
    Text: CustomText;
  }
}

import { useCallback, useState } from "react";
import { Element, Editor, Transforms, createEditor } from "slate";
import { Editable, Slate, withReact } from "slate-react";

const initialValue: Descendant[] = [
  {
    type: "paragraph",
    children: [{ text: "A line of text in a paragraph.\n\n" }],
  },
];

export default function NotesEditor() {
  const [editor] = useState(() => withReact(createEditor()));

  const renderElement = useCallback((props) => {
    switch (props.element.type) {
      case "code":
        return <CodeElement {...props} />;
      default:
        return <DefaultElement {...props} />;
    }
  }, []);

  const renderLeaf = useCallback((props) => {
    return <Leaf {...props} />;
  }, []);

  return (
    <div className="flex h-full w-1/2 flex-col font-serif">
      <Slate editor={editor} initialValue={initialValue}>
        <Editable
          className="flex flex-1 flex-wrap whitespace-normal border p-3 text-gray-700 outline-none"
          renderElement={renderElement}
          renderLeaf={renderLeaf}
          onKeyDown={(event) => {
            if (!event.ctrlKey) return;

            switch (event.key) {
              case "`": {
                console.log("running in `");
                event.preventDefault();
                // Determine whether any of the currently selected blocks are code blocks.
                const [match] = Editor.nodes(editor, {
                  match: (n) => Element.isElement(n) && n.type === "code",
                });
                // Toggle the block type depending on whether there's already a match.
                Transforms.setNodes(
                  editor,
                  { type: match ? "paragraph" : "code" },
                  {
                    match: (n) =>
                      Element.isElement(n) && Editor.isBlock(editor, n),
                  }
                );
                break;
              }
              case "b": {
                console.log("running in b");

                event.preventDefault();
                Editor.addMark(editor, "bold", true);
                break;
              }
            }
          }}
        />
      </Slate>
      <div className="flex justify-end p-2">
        <button className="rounded-full border bg-orange-50 px-2 text-amber-800 hover:bg-amber-800 hover:text-orange-50">
          Save note
        </button>
      </div>
    </div>
  );
}

const CodeElement = (props) => {
  return (
    <pre {...props.attributes}>
      <code>{props.children}</code>
    </pre>
  );
};

const DefaultElement = (props) => {
  return <p {...props.attributes}>{props.children}</p>;
};

const Leaf = (props) => {
  return (
    <span
      {...props.attributes}
      style={{ fontWeight: props.leaf.bold ? "bolder" : "normal" }}
      className={`${props.leaf.bold ? "font-extrabold" : "font-normal"}`}
    >
      {props.children}
    </span>
  );
};
