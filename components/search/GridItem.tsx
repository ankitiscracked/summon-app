import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { TwitterTweetEmbed } from "react-twitter-embed";
import { CommonActionsContext } from "../../utils/renderUtils";
import { Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";
import SummonImage from "../common/SummonImage";
import { LinkMixLink } from "../../utils/linkmixTypes";

function TwitterItem({ link }: { link: Link }) {
  const split = link.url.split("/");
  const tweetId = split[split.length - 1];
  return (
    <TwitterTweetEmbed tweetId={tweetId} options={{ hideConversation: true }} />
  );
}

function GridCheckbox({ link }: { link: Link }) {
  const { setSelectedItemsActioin, functions } =
    useContext(CommonActionsContext);

  const [isSelected] = functions;
  return (
    <div
      className={`${isSelected(link) ? "block" : "hidden group-hover:block"}`}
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
  );
}

export default function GridItem({
  item,
}: {
  item: Link | Session | LinkMixLink;
}) {
  if (item.itemType === "LINK" || item.itemType === "LINKMIXLINK") {
    const link = item as Link;
    if (link.url.includes("twitter")) {
      return <TwitterItem link={link} />;
    } else
      return (
        <a
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="group"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target.getAttribute("role") === "checkbox") {
              e.preventDefault();
            }
          }}
        >
          <div className="rounded-sm">
            <SummonImage
              imageUrl={link.metadata?.image}
              rounded="rounded-t-md"
            />
          </div>

          <div className="mb-8 flex items-center justify-between rounded-b-lg border p-2 ">
            <span className="text-xs text-gray-700">{link.title}</span>
            <GridCheckbox link={link} />
          </div>
        </a>
      );
  }
}
