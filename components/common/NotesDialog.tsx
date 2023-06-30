import { Cross1Icon } from "@radix-ui/react-icons";
import { Link } from "../../utils/types";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState } from "react";
import Editor from "../notes/NotesEditor";
import NotesEditor from "../notes/NotesEditor";

export default function NotesDialog({ link }: { link: Link }) {
  const [open, setOpen] = useState(false);
  const [selectedContent, setSelectedContent] = useState("");

  const iframeRef = useRef();

  useEffect(() => {
    setOpen(true);
  }, [link]);

  function closeDialog() {
    setOpen(false);
  }

  function handleSelection() {
    const iframeDocument = this.iframeRef.current.contentDocument;
    const selectedContent = iframeDocument.getSelection().toString();
    this.setState({ selectedContent });
  }

  return (
    <Dialog.Root open={open}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-50"></Dialog.Overlay>
        <Dialog.Content className="fixed top-[50%] left-[50%] flex h-[90%] w-[95%] translate-x-[-50%] translate-y-[-50%] flex-col rounded-md bg-white font-sans focus:outline-none">
          <div className="flex justify-end p-2">
            <button onClick={closeDialog}>
              <Cross1Icon />
            </button>
          </div>
          <div className="flex flex-1 rounded-md">
            <div className="w-1/2 rounded-md border-y">
              <iframe
                title="Preview"
                src={link.url}
                style={{ width: "100%", height: "100%" }}
                ref={iframeRef}
                onMouseUp={handleSelection}
              ></iframe>
            </div>
            <NotesEditor />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
