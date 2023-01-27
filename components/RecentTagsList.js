import * as Accordion from "@radix-ui/react-accordion";
import { LinkedInLogoIcon } from "@radix-ui/react-icons";
import ListDropdownMenu from "./links/ListDropDownMenu";

export default function RecentTagsList({ tags, heading }) {
  return (
    <div className="mb-24 flex flex-col space-y-2 p-2">
      <p className="text-md font-semibold">{heading}</p>
      <Accordion.Root
        className="space-y-4"
        type="single"
        defaultValue="item-0"
        collapsible
      >
        {tags.map((tag, index) => (
          <Accordion.Item value={`item-${index}`} key={tag.id}>
            <Accordion.Trigger className="border bg-slate-200 p-1 text-sm font-semibold text-gray-700">
              {`# ${tag.title}`}
            </Accordion.Trigger>
            <Accordion.Content>
              {tag.links.length > 0 && (
                <>
                  <p className="text-md font-nomal underline">Links</p>
                  <div className="flex flex-col divide-y">
                    {tag.links.map((link) => (
                      <div className="flex justify-between">
                        <div className="py-2">
                          <p className="text-sm font-normal text-gray-700">
                            {link.title}
                          </p>
                          <a
                            href={link.url}
                            target="_blank"
                            className="font-mono text-xs text-gray-500"
                          >
                            {link.url}
                          </a>
                        </div>
                        <div className="flex items-center">
                          <ListDropdownMenu></ListDropdownMenu>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
              {tag.sessions.length > 0 && (
                <div>
                  <p className="text-md font-nomal underline">Sessions</p>
                  {tag.sessions.map((session) => (
                    <div>
                      <p className="text-sm font-normal text-gray-700">
                        {session.title}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
