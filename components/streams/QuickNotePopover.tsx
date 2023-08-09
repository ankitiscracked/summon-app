import { PlusCircledIcon } from "@radix-ui/react-icons";
import * as Popover from "@radix-ui/react-popover";
import QuickNoteForm from "../homepage/QuickNoteForm";

export default function QuickNotePopover() {
  return (
    <>
      <Popover.Root>
        <Popover.Trigger className="fixed bottom-0 right-0 mr-4 mb-14">
          <PlusCircledIcon className="h-8 w-8" />
        </Popover.Trigger>

        <Popover.Portal className="fixed bottom-0 right-0">
          <Popover.Content
            className="mb-14 flex w-96 flex-col rounded-md border p-2 shadow-md"
            sideOffset={5}
            side="left"
          >
            {/* <span className="text-sm">Enter your stream of consciosness</span>
            <textarea className="mt-2 h-32 w-48 rounded-md border p-2"></textarea>
            <button className="mt-2 w-16 rounded-full border">Submit</button> */}
            <QuickNoteForm showStreamSelect={false} />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}
