import * as Dialog from "@radix-ui/react-dialog";
import { ReactNode } from "react";

export default function LinkDialogTrigger({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Dialog.Trigger>
      {children}
      {/* <button className="ml-4 rounded-2xl bg-slate-600 px-4 py-1 text-sm text-white focus:outline-none">
        Add Link
      </button> */}
    </Dialog.Trigger>
  );
}
