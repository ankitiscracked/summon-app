import { BaseEditor, Descendant, Text } from "slate";
import { ReactEditor } from "slate-react";

type ParagraphElement = { type: "paragraph"; children: CustomText[] };
type CodeElement = { type: "code"; children: CustomText[] };
type CustomText = { text: string; bold?: boolean };

declare module "slate" {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor;
    Element: ParagraphElement | CodeElement;
    Text: CustomText;
  }
}

import { useCallback, useEffect, useState } from "react";
import { Element, Editor, Transforms, createEditor } from "slate";
import { Editable, Slate, withReact } from "slate-react";
import { useApiQuery, useNoteMutation } from "../../utils/renderUtils";
import axios from "axios";
import { SUMMON_API_BASE } from "../../utils/constants";
import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";

const initialValue: Descendant[] = [
  {
    type: "paragraph",
    children: [{ text: "" }],
  },
];

function isBoldMarkActive(editor: BaseEditor & ReactEditor) {
  const marks = Editor.marks(editor);
  return marks ? marks.bold === true : false;
}

function isCodeBlockActive(editor: BaseEditor & ReactEditor) {
  const [match] = Editor.nodes(editor, {
    match: (n) => Element.isElement(n) && n.type === "code",
  });

  return !!match;
}

function toggleBoldMark(editor: BaseEditor & ReactEditor) {
  const isActive = isBoldMarkActive(editor);
  if (isActive) {
    Editor.removeMark(editor, "bold");
  } else {
    Editor.addMark(editor, "bold", true);
  }
}

function toggleCodeBlock(editor: BaseEditor & ReactEditor) {
  const isActive = isCodeBlockActive(editor);
  Transforms.setNodes(
    editor,
    { type: isActive ? null : "code" },
    { match: (n) => Element.isElement(n) && Editor.isBlock(editor, n) }
  );
}

export default function NotesEditor({ linkId }: { linkId?: string }) {
  const [editor] = useState(() => withReact(createEditor()));
  const { user } = useAuth();
  const [isNoteSaving, setIsNoteSaving] = useState(false);

  const { data } = useApiQuery<{ note: Array<Descendant> }>(
    ["notes", linkId],
    `/notes/${linkId}`
  );

  useEffect(() => {
    if (data) {
      // Update the editor value with the received content
      Transforms.select(editor, []);
      Transforms.delete(editor);
      Transforms.insertNodes(editor, data.note, { at: [0, 0] });
    }
  }, [data]);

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

  async function saveNote(value: Descendant[]) {
    try {
      setIsNoteSaving(true);
      const note = { note: value, linkId: linkId };
      console.log("notes payload: ", note);
      await axios.post(`${SUMMON_API_BASE}/notes`, note, {
        headers: { idToken: await user.getIdToken(true) },
      });
      setIsNoteSaving(false);
      alert("Note saved");
    } catch (error) {
      setIsNoteSaving(false);
      alert("Couldn't saved note");
    }
  }

  return (
    <div className="flex h-full flex-col font-serif">
      <Slate editor={editor} initialValue={(data && data.note) || initialValue}>
        <Editable
          className="flex-1 border p-3 text-gray-700 outline-none"
          renderElement={renderElement}
          renderLeaf={renderLeaf}
          onKeyDown={(event) => {
            if (!event.ctrlKey) return;

            switch (event.key) {
              case "`": {
                event.preventDefault();
                toggleCodeBlock(editor);
                break;
              }
              case "b": {
                event.preventDefault();
                toggleBoldMark(editor);
                break;
              }
            }
          }}
        />
      </Slate>
      <div className="flex justify-end p-2">
        <button
          onClick={() => saveNote(editor.children)}
          className="rounded-full border bg-orange-50 px-2 text-amber-800 hover:bg-amber-800 hover:text-orange-50"
        >
          Save note
        </button>
        <LoadingSpinner display={isNoteSaving} />
      </div>
    </div>
  );
}

const CodeElement = (props) => {
  return (
    <pre
      {...props.attributes}
      className="h-fit whitespace-pre-line rounded-md border bg-gray-50 p-2"
    >
      <code>{props.children}</code>
    </pre>
  );
};

const DefaultElement = (props) => {
  return (
    <p className="h-fit whitespace-pre-wrap" {...props.attributes}>
      {props.children}
    </p>
  );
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
