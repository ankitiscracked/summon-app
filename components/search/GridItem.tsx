import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/router";
import { Dispatch, SetStateAction, useContext, useEffect } from "react";
import { TwitterTweetEmbed } from "react-twitter-embed";
import { LinkMixContext } from "../../utils/appUtils";
import { LinkMixLink } from "../../utils/linkmixTypes";
import { CommonActionsContext } from "../../utils/renderUtils";
import { Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";
import SummonImage from "../common/SummonImage";

function TwitterItem({ link }: { link: Link }) {
  const split = link.url.split("/");
  const tweetId = split[split.length - 1];
  return (
    <TwitterTweetEmbed tweetId={tweetId} options={{ hideConversation: true }} />
  );
}

function GridCheckbox({ link }: { link: Link }) {
  const { setSelectedItemsAction: setSelectedItemsActioin, functions } =
    useContext(CommonActionsContext);
  const [isSelected] = functions;

  const { isLinkSelected, setSelectedLinkIds } = useContext(LinkMixContext);

  let isItemSelected: (itemId: string) => boolean;
  let setSelectedItems: Dispatch<SetStateAction<string[]>>;

  const router = useRouter();

  if (router.route.includes("linkMixes")) {
    isItemSelected = isLinkSelected;
    setSelectedItems = setSelectedLinkIds;
  }

  return (
    <>
      <div
        className={`${
          isItemSelected(link.id) ? "block" : "hidden group-hover:block"
        }`}
      >
        <Checkbox.Root
          onClick={(e) => e.stopPropagation()}
          checked={isItemSelected(link.id)}
          onCheckedChange={(e) => {
            if (!isItemSelected(link.id)) {
              setSelectedItems((items) => [...items, link.id]);
            } else {
              setSelectedItems((items) =>
                items.filter((item) => item !== link.id)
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
    </>
  );
}

export default function GridItem({
  item,
}: {
  item: Link | Session | LinkMixLink;
}) {
  if (item.itemType === "LINK" || item.itemType === "LINKMIX_LINK") {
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

          <div className="mb-8 flex items-center justify-between rounded-b-lg border p-2">
            <span className="text-xs text-gray-700">{link.title}</span>
            <GridCheckbox link={link} />
          </div>
        </a>
      );
  }
}
