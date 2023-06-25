import { useState } from "react";
import { Link, LinkOrSessionArray, Session } from "../../utils/types";
import LinkItem from "../links/LinkItem";
import SessionItem from "../sessions/SessionItem";

export default function Results({
  results,
}: {
  results: Array<Link | Session>;
}) {
  const [editedLink, setEditedLink] = useState<Link>();
  const [editedSession, setEditedSession] = useState<Session>();
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);

  const isSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

  return (
    <div className="mt-8 mb-32 flex flex-col divide-y">
      {results &&
        results.map((item) =>
          item.itemType === "LINK" ? (
            <LinkItem
              link={item as Link}
              padding={3}
              key={item.id}
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
              setEditedLink={setEditedLink}
            />
          ) : (
            <SessionItem
              session={item as Session}
              padding={3}
              key={item.id}
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
              setEditedSession={setEditedSession}
            />
          )
        )}
    </div>
  );
}
