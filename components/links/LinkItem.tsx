import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { getTagColors } from "../../utils/constants";
import { ExpandedViewContext } from "../../utils/contexts";
import { LinkItemData } from "../../utils/types";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import Favicon from "./Favicon";
import _ from "lodash";

export default function LinkItem({
  link,
  padding,
  parentId,
  viewContext,
}: LinkItemData) {
  const homepageViewType = useContext(ExpandedViewContext);

  const topicColor = getTagColors();
  const tagColors = link.tags?.map((tag) => getTagColors());

  return (
    <div className={`group flex space-x-4 py-${padding} hover:bg-gray-50`}>
      <div className="flex items-center group-hover:visible">
        <Checkbox.Root
          onCheckedChange={() => console.log(link.id)}
          className="flex h-3 w-3 items-center justify-center rounded-sm border-2 border-gray-600"
        >
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
      </div>
      <div className="flex-1">
        {homepageViewType !== "CARD" ? (
          <a
            className="flex items-center space-x-2"
            href={link.url}
            target="_blank"
            rel="noreferrer"
          >
            <Favicon link={link} />
            <p className="text-sm  text-gray-900">{link.title}</p>
          </a>
        ) : (
          <div className="flex items-center space-x-2">
            <Favicon link={link} />
            <p className="text-sm font-semibold text-gray-900">{link.title}</p>
          </div>
        )}

        {homepageViewType === "CARD" && (
          <>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="m-0 overflow-hidden text-clip text-xs text-gray-600"
            >
              {link.url}
            </a>
            <div
              className={`flex ${
                viewContext === "LINK"
                  ? "flex-row items-center space-x-2"
                  : "flex-col space-y-2"
              } pt-2`}
            >
              {link.topic && (
                <p className="text-xs">
                  In:{" "}
                  <span
                    className="ml-2 rounded-sm px-1 text-xs"
                    style={{
                      backgroundColor: topicColor.bg,
                      color: topicColor.fg,
                    }}
                  >
                    {link.topic}
                  </span>
                </p>
              )}
              {link.tags && (
                <div className="flex space-x-2 text-xs">
                  <p>Under:</p>
                  <div className="flex space-x-1">
                    {link.tags.map((tag, i) => (
                      <span
                        className="rounded-sm px-1 text-xs"
                        style={{
                          backgroundColor: tagColors[i].bg,
                          color: tagColors[i].fg,
                        }}
                        key={i}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      <div className="flex items-center">
        <ItemDropdownMenu
          itemId={parentId ?? link.id}
          itemType="LINK"
          viewContext={viewContext}
        ></ItemDropdownMenu>
      </div>
    </div>
  );
}
