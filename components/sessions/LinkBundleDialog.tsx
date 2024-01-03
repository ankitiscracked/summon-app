import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { useState } from "react";
import { LinkBundle } from "../../utils/types/sessionTypes";
import DialogItemLinks from "./common/DialogItemLinks";
import DialogItems from "./common/DialogItems";

export default function LinkBundleDialog({
  linkBundles,
  sessionTitle,
}: {
  linkBundles: LinkBundle[];
  sessionTitle: string;
}) {
  const [currLinkBundle, setCurrLinkBundle] = useState<LinkBundle>();

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="w-20 rounded-md px-2 py-1 text-xs text-gray-700 underline hover:bg-amber-800 hover:text-amber-50">
          more
        </button>
      </Dialog.Trigger>
      <Dialog.Overlay className="fixed inset-0 bg-black opacity-50" />
      <Dialog.Content className="fixed top-[50%] left-[50%] w-[90vw] max-w-[650px] translate-x-[-50%] translate-y-[-50%] rounded-md bg-amber-50 p-4 font-sans focus:outline-none">
        <div className="flex justify-between">
          <Dialog.Title className="text-lg font-semibold text-gray-600">
            Link Bundles in{" "}
            <span className="rounded-md bg-orange-100 px-2 py-1 text-amber-800">
              {sessionTitle}
            </span>
          </Dialog.Title>
          <Dialog.Close>
            <button
              onClick={() => console.log("")}
              className="inline-flex h-[25px] w-[25px] appearance-none items-center justify-center rounded-full text-gray-700 hover:bg-slate-200 focus:shadow-gray-200 focus:outline-none"
              aria-label="Close"
            >
              <Cross2Icon />
            </button>
          </Dialog.Close>
        </div>

        <div className="mt-8 flex h-72 divide-x">
          <DialogItems items={linkBundles} setCurrItem={setCurrLinkBundle} />
          {currLinkBundle && <DialogItemLinks links={currLinkBundle.links} />}
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}
