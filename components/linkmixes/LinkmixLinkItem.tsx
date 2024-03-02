import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import _ from "lodash";
import { useContext, useState } from "react";
import { LinkMixContext } from "../../utils/appUtils";
import { LinkMixLink } from "../../utils/linkmixTypes";
import RedditWidget from "../common/RedditWidget";
import SummonImage from "../common/SummonImage";
import TwitterWidget from "../common/TwitterWidget";
import EditNotePopover from "../streams/EditNote";
import InstagramWidget from "../common/InstagramWidget";

function GridCheckbox({ link }: { link: LinkMixLink }) {
  const { isLinkSelected, setSelectedLinkIds } = useContext(LinkMixContext);

  return (
    <>
      <div
        className={`${
          isLinkSelected(link.id) ? "block" : "hidden group-hover:block"
        } absolute bottom-2 right-2`}
      >
        <Checkbox.Root
          checked={isLinkSelected(link.id)}
          onCheckedChange={(checked) => {
            checked
              ? setSelectedLinkIds((items) => [...items, link.id])
              : setSelectedLinkIds((items) =>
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

export default function LinkmixLinkItem({
  link,
  showDescription,
}: {
  link: LinkMixLink;
  showDescription?: boolean;
}) {
  const chunks = link.note?.chunks;
  const { mixId } = useContext(LinkMixContext);
  const [editing, setEditing] = useState(false);

  if (_.includes(link.url, "twitter")) {
    return <TwitterWidget link={link} />;
  } else if (_.includes(link.url, "reddit")) {
    return <RedditWidget link={link} />;
  } else if (_.includes(link.url, "instagram")) {
    return <InstagramWidget link={link} />;
  } else
    return (
      <div className="mb-4 break-inside-avoid-column">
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
        <EditNotePopover
          trigger={
            !_.isEmpty(chunks) ? (
              <div className="mt-1 flex flex-col space-y-2 rounded-tr-md rounded-bl-md border bg-amber-50 p-2 hover:cursor-pointer">
                {chunks.map((chunk, i) => (
                  <span
                    key={i}
                    className="text-[11px] text-amber-700 lg:text-[13px]"
                  >
                    {chunk}
                  </span>
                ))}
              </div>
            ) : (
              <div
                className={`flex justify-center ${
                  editing ? "invisible h-0" : "block"
                }`}
              >
                <button
                  onClick={() => setEditing(true)}
                  className="mt-2 rounded-md border border-amber-900/25 bg-amber-50 px-2 py-1 text-xs text-amber-800 shadow-md "
                >
                  Add note
                </button>
              </div>
            )
          }
          chunks={chunks}
          collectionId={mixId}
          itemType="LINKMIX_LINK"
          itemId={link.id}
          setEditing={setEditing}
        />
      </div>
    );
}
