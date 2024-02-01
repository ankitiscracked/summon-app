import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/router";
import { Dispatch, SetStateAction, useContext } from "react";
import { TwitterTweetEmbed } from "react-twitter-embed";
import { LinkMixContext } from "../../utils/appUtils";
import { LinkMixLink } from "../../utils/linkmixTypes";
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
          onChange={(e) => e.stopPropagation()}
          checked={isItemSelected(link.id)}
          onCheckedChange={(checked) => {
            checked
              ? setSelectedItems((items) => [...items, link.id])
              : setSelectedItems((items) =>
                  items.filter((item) => item !== link.id)
                );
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
  showDescription,
}: {
  item: Link | Session | LinkMixLink;
  showDescription?: boolean;
}) {
  if (item.itemType === "LINK" || item.itemType === "LINKMIX_LINK") {
    const link = item as Link;
    if (link.url.includes("twitter")) {
      return <TwitterItem link={link} />;
    } else
      return (
        <div className="group">
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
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
          </a>
          <div className="mb-8 flex flex-col justify-between space-y-2 rounded-b-lg border p-2 lg:p-2">
            <span
              className={`text-[11px] text-gray-700 lg:text-xs ${
                showDescription ? "font-semibold" : ""
              }`}
            >
              {link.title ?? link.metadata?.title}
            </span>
            {showDescription && (
              <span className="break-words text-[11px] text-gray-500 lg:text-[11px]">
                {link.metadata?.description}
              </span>
            )}
            <GridCheckbox link={link} />
          </div>
        </div>
      );
  }
}
