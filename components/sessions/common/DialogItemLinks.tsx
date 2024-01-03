import { ExternalLinkIcon } from "@radix-ui/react-icons";
import { SessionLink } from "../../../utils/types/sessionTypes";
import * as ScrollArea from "@radix-ui/react-scroll-area";

export default function DialogItemLinks({ links }: { links: SessionLink[] }) {
  return (
    <ScrollArea.Root className="flex-1">
      <ScrollArea.Viewport className="h-full flex-1">
        <div className="flex-1">
          <div className="flex flex-col space-y-1 pl-4 pr-2">
            {links.map((link, i) => (
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                key={i}
                className="group flex items-center justify-between space-x-2 rounded-md px-2  py-1 hover:bg-orange-100"
              >
                <span className="text-[13px] text-gray-700">{link.title}</span>
                <ExternalLinkIcon className="h-4 w-4 text-amber-900/75 group-hover:block" />
              </a>
            ))}
          </div>
        </div>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        className="flex touch-none select-none bg-black p-0.5 transition-colors duration-[160ms] ease-out hover:bg-black data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col"
        orientation="vertical"
      >
        <ScrollArea.Thumb className="bg-mauve10 relative flex-1 rounded-[10px] before:absolute before:top-1/2 before:left-1/2 before:h-full before:min-h-[44px] before:w-full before:min-w-[44px] before:-translate-x-1/2 before:-translate-y-1/2 before:content-['']" />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner className="bg-blackA5" />
    </ScrollArea.Root>
  );
}
