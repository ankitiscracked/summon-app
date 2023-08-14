import { PlusCircledIcon } from "@radix-ui/react-icons";
import * as Popover from "@radix-ui/react-popover";
import * as Tabs from "@radix-ui/react-tabs";
import QuickNoteForm from "../homepage/QuickNoteForm";
import AddStreamLink from "./AddStreamLink";

export default function QuickNotePopover({ streamId }: { streamId: string }) {
  return (
    <>
      <Popover.Root>
        <Popover.Trigger className="fixed bottom-0 right-0 mr-4 mb-14">
          <PlusCircledIcon className="h-8 w-8" />
        </Popover.Trigger>

        <Popover.Portal className="fixed bottom-0 right-0">
          <Popover.Content
            className="mb-14 flex h-72 w-[460px] flex-col rounded-md border bg-white p-2 shadow-md"
            sideOffset={5}
            side="left"
          >
            <Tabs.Root defaultValue="note" className="h-full">
              <Tabs.List className="flex">
                <Tabs.Trigger
                  value="note"
                  className=" flex flex-1 justify-center rounded-md py-1 text-sm text-amber-800 data-[state=active]:bg-orange-100"
                >
                  <span className="font-sm">Add Note</span>
                </Tabs.Trigger>
                <Tabs.Trigger
                  value="link"
                  className="flex flex-1 items-center justify-center rounded-md py-1 text-sm  text-amber-800 data-[state=active]:bg-orange-100"
                >
                  <span>Add Link</span>
                </Tabs.Trigger>
              </Tabs.List>
              <Tabs.Content value="note" className="mt-4 h-full">
                <QuickNoteForm showStreamSelect={false} streamId={streamId} />
              </Tabs.Content>
              <Tabs.Content value="link" className="mt-4">
                <AddStreamLink streamId={streamId} />
              </Tabs.Content>
            </Tabs.Root>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}
