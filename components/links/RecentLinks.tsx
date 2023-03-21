import { RecentLinksData } from "../../utils/types";
import ErrorOrEmpty from "../common/ErrorOrEmpty";
import LinkItem from "./LinkItem";

export default function RecentLinks({
  links,
  heading,
}: {
  links: RecentLinksData;
  heading: string;
}) {
  return (
    <>
      {links.data && links.data.length > 0 ? (
        <div>
          <p className="text-base font-bold text-gray-700">{heading}</p>
          <div className="mt-6 flex flex-col divide-y">
            {links.data.map((link) => (
              <LinkItem link={link} key={link.id} padding={3} />
            ))}
          </div>
        </div>
      ) : (
        <ErrorOrEmpty errorMessage={links.errorMessage} itemName="Links" />
      )}
    </>
  );
}
