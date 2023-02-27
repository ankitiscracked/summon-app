import LinkItem from "../links/LinkItem";
import SessionItem from "../sessions/SessionItem";

export default function Results({ results }) {
  console.log("results: ", results);
  return (
    <div className="mt-8 mb-32 flex flex-col divide-y">
      {results.map((item) =>
        item.itemType === "LINK" ? (
          <LinkItem link={item} itemPadding={3} />
        ) : (
          <SessionItem session={item} itemPadding={3} />
        )
      )}
    </div>
  );
}
