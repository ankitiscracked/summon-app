import * as Dialog from "@radix-ui/react-dialog";
import { Cross1Icon } from "@radix-ui/react-icons";
import { useEffect, useRef, useState } from "react";
import { Link } from "../../utils/types";
import NotesEditor from "../notes/NotesEditor";
import { EditedLinkAction } from "../../utils/types";

export default function NotesDialog({
  link,
  setEditedLink,
}: {
  link: Link;
  setEditedLink: EditedLinkAction;
}) {
  const [opened, setOpened] = useState(false);
  const iframeRef = useRef(null);

  useEffect(() => {
    const handleSelection = () => {
      const iframeDocument =
        iframeRef.current.contentDocument ||
        iframeRef.current.contentWindow.document;
      const selectedText = iframeDocument.getSelection().toString();
      // Do something with the selected text
      console.log("Selected text:", selectedText);
    };

    const iframe = iframeRef.current;

    const handleIframeLoad = () => {
      iframe.removeEventListener("load", handleIframeLoad);
      const frame = iframe as HTMLIFrameElement;
      console.log(frame);
      // iframe.contentWindow.document.addEventListener(
      //   "mouseup",
      //   handleSelection
      // );
    };

    iframe.addEventListener("load", handleIframeLoad);

    return () => {
      iframe.removeEventListener("load", handleIframeLoad);
      // iframe.contentDocument.removeEventListener("mouseup", handleSelection);
    };
  }, []);

  return (
    <Dialog.Root
      open={Boolean(link) || opened}
      onOpenChange={(open) => {
        if (open) {
          setOpened(true);
        } else {
          setEditedLink(null);
          setOpened(false);
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-50"></Dialog.Overlay>
        <Dialog.Content className="fixed top-[50%] left-[50%] flex h-[90%] w-[95%] translate-x-[-50%] translate-y-[-50%] flex-col rounded-md bg-white font-sans focus:outline-none">
          <div className="flex justify-end p-2">
            <Dialog.Close>
              <button>
                <Cross1Icon />
              </button>
            </Dialog.Close>
          </div>
          <div className="flex flex-1 rounded-md">
            <div className="w-1/2 rounded-md border-y">
              <iframe
                title="Preview"
                src={link.url}
                style={{ width: "100%", height: "100%" }}
                ref={iframeRef}
              ></iframe>
            </div>
            <NotesEditor linkId={link.id} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
