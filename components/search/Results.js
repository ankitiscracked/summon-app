import LinkItem from "../links/LinkItem";
import SessionItem from "../sessions/SessionItem";

export default function Results({ results }) {
  return (
    <div className="mt-8 mb-32 flex flex-col divide-y">
      {results.data &&
        results.data.map((item) =>
          item.itemType === "LINK" ? (
            <LinkItem link={item} itemPadding={3} key={item.id} />
          ) : (
            <SessionItem session={item} itemPadding={3} key={item.id} />
          )
        )}
    </div>
  );
}
