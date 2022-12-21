import { useEffect, useState } from "react";
import { getMockLinks } from "../data/mockData";
import LinkInfo from "./LinkInfo";

export default function LinksPanel() {
  const [mockLinks, setMockLinks] = useState();

  useEffect(() => {
    setMockLinks(getMockLinks());
  }, []);

  return (
    <>
      {mockLinks && (
        <div className="flex flex-col">
          <div className="flex w-full space-x-4">
            <LinkInfo links={mockLinks.top} heading="Your top links" />
            <div className="flex-1 p-4">
              <p className="p-4 text-lg font-bold text-gray-600">
                Frequently visited websites
              </p>
              {mockLinks.common.map((link) => (
                <div className="p-4 hover:bg-gray-100">
                  <p className="text-md font-normal text-blue-400 hover:font-semibold hover:text-blue-600 hover:underline">
                    {link}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <LinkInfo
            links={mockLinks.todayAndYesterday}
            heading="Today & Yesterday"
          />
          <LinkInfo links={mockLinks.pastWeek} heading="Earlier this week" />
          <LinkInfo links={mockLinks.pastMonth} heading="Earlier this month" />
        </div>
      )}
    </>
  );
}
