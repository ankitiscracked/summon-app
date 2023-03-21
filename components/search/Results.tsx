import { Link, Session } from "../../utils/types";
import LinkItem from "../links/LinkItem";
import SessionItem from "../sessions/SessionItem";

export default function Results({
  results,
}: {
  results: Array<Link | Session>;
}) {
  return (
    <div className="mt-8 mb-32 flex flex-col divide-y">
      {results &&
        results.map((item) =>
          item.itemType === "LINK" ? (
            <LinkItem link={item as Link} padding={3} key={item.id} />
          ) : (
            <SessionItem session={item as Session} padding={3} key={item.id} />
          )
        )}
    </div>
  );
}
