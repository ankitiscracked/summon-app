import * as HoverCard from "@radix-ui/react-hover-card";
import { DashboardIcon, ResumeIcon } from "@radix-ui/react-icons";
import { ReactElement } from "react";
import { SessionLink } from "../../../utils/types/sessionTypes";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import Favicon from "../../links/Favicon";

export default function SessionItemHover({
  item,
  links,
  trigger,
  width,
}: {
  item: { title?: string; hostname?: string };
  links: SessionLink[];
  trigger?: ReactElement;
  width?: string;
}) {
  return (
    <HoverCard.Root openDelay={300}>
      {trigger ?? (
        <HoverCard.Trigger asChild>
          <button
            className={`flex items-center ${
              width ?? ""
            } space-x-2 rounded-md bg-orange-50 px-2 py-1 text-[12px] text-amber-800`}
          >
            <DashboardIcon className="h-3 w-3" />
            <span>{item.title ?? item.hostname}</span>
          </button>
        </HoverCard.Trigger>
      )}
      <HoverCard.Portal>
        <HoverCard.Content sideOffset={5}>
          <HoverCard.Arrow />

          <ScrollArea.Root>
            <ScrollArea.Viewport className="h-48 w-[420px] rounded-r-md">
              <div className="flex flex-col gap-y-2 rounded-md bg-amber-50 p-4 shadow-lg">
                <div className="flex justify-between space-x-16">
                  <DashboardIcon className="h-4 w-4" />
                  <span className="font-bold text-amber-800">
                    {item.title ?? item.hostname}
                  </span>
                  <button className="group/resume rounded-lg border border-blue-200 p-1 hover:bg-blue-700">
                    <ResumeIcon
                      onClick={() => console.log("")}
                      className="text-blue-500 group-hover/resume:text-white"
                    />
                  </button>
                </div>

                <div className="mt-4 flex flex-col space-y-2">
                  {links.map((link, i) => (
                    <a
                      href={link.url}
                      key={i}
                      target="_blank"
                      rel="noreferrer"
                      className="flex space-x-2 text-[12px] text-gray-700 hover:underline"
                    >
                      <Favicon link={link} />
                      <span>{link.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar
              className="flex touch-none select-none bg-amber-900/25 p-0.5 transition-colors duration-[160ms] ease-out hover:bg-amber-900/25 data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col"
              orientation="vertical"
            >
              <ScrollArea.Thumb className="relative flex-1 rounded-[10px] bg-amber-900 before:absolute before:top-1/2 before:left-1/2 before:h-full before:min-h-[44px] before:w-full before:min-w-[44px] before:-translate-x-1/2 before:-translate-y-1/2 before:content-['']" />
            </ScrollArea.Scrollbar>
            <ScrollArea.Corner className="bg-amber-900/25" />
          </ScrollArea.Root>
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}
