import { Link } from "../../utils/types";
import LinkItem from "./LinkItem";

export default function TimeGroupedLinks({
  links,
  heading,
}: {
  links: Link[];
  heading: string;
}) {
  return (
    <>
      {links && (
        <div>
          <p className="text-md font-semibold">{heading}</p>
          <div className="mt-4 flex flex-col divide-y">
            {links.map((link) => (
              <LinkItem
                link={link}
                padding={3}
                key={link.id}
                viewContext="LINK"
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
