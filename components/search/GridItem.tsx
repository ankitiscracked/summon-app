import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { LinkMixLink } from "../../utils/linkmixTypes";
import { CommonActionsContext } from "../../utils/renderUtils";
import { Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";
import SummonImage from "../common/SummonImage";
import TwitterWidget from "../common/TwitterWidget";
import _ from "lodash";

function GridCheckbox({ link }: { link: Link }) {
  const { isItemSelected, setSelectedItemsAction } =
    useContext(CommonActionsContext);

  return (
    <>
      <div
        className={`${
          isItemSelected(link) ? "block" : "hidden group-hover:block"
        } absolute bottom-2 right-2`}
      >
        <Checkbox.Root
          checked={isItemSelected(link)}
          onCheckedChange={(checked) => {
            checked
              ? setSelectedItemsAction((items) => [...items, link])
              : setSelectedItemsAction((items) =>
                  items.filter((item) => item !== link)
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
    if (_.includes(link.url, "twitter")) {
      return <TwitterWidget link={link} />;
    } else
      return (
        <div className="group relative">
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
