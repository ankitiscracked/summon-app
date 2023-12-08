import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { TwitterTweetEmbed } from "react-twitter-embed";
import { CommonActionsContext } from "../../utils/renderUtils";
import { Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";

export default function GridItem({ item }: { item: Link | Session }) {
  const { setSelectedItemsActioin, functions } =
    useContext(CommonActionsContext);

  const [isSelected] = functions;

  if (item.itemType === "LINK") {
    const link = item as Link;
    if (link.url.includes("twitter")) {
      const split = link.url.split("/");
      const tweetId = split[split.length - 1];
      return (
        <TwitterTweetEmbed
          tweetId={tweetId}
          options={{ hideConversation: true }}
        />
      );
    } else
      return (
        <a
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="group max-h-min"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target.getAttribute("role") === "checkbox") {
              e.preventDefault();
            }
          }}
        >
          <img
            src={link.metadata?.image}
            alt="Link image"
            className="rounded-t-lg"
          />
          <div className="mb-8 flex items-center justify-between rounded-b-lg border p-2 ">
            <p className="text-base">{link.title}</p>
            {/* <p className="text-sm text-gray-400">
                    {link.metadata?.description}
                  </p> */}
            <div
              className={`${
                isSelected(link) ? "block" : "hidden group-hover:block"
              }`}
            >
              <Checkbox.Root
                onChange={(e) => e.stopPropagation()}
                checked={isSelected(link)}
                onCheckedChange={(e) => {
                  if (!isSelected(link)) {
                    setSelectedItemsActioin((items) => [...items, link]);
                  } else {
                    setSelectedItemsActioin((items) =>
                      items.filter((item) => item.id !== link.id)
                    );
                  }
                }}
                className="flex h-4 w-4 items-center justify-center rounded-sm border-2 border-gray-600"
              >
                <Checkbox.Indicator>
                  <CheckIcon />
                </Checkbox.Indicator>
              </Checkbox.Root>
            </div>
          </div>
        </a>
      );
  }
}
