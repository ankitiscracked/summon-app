import { useEffect, useState } from "react";
import { getMockSessions } from "../data/mockData";
import SessionCard from "./SessionCard";
import SessionInfo from "./SessionInfo";

export default function SessionsPanel() {
  const [mockSessions, setMockSessions] = useState();

  useEffect(() => {
    setMockSessions(getMockSessions());
  }, []);

  return (
    <>
      {mockSessions && (
        <div className="flex flex-col">
          <p className="text-lg font-bold text-gray-700">Your top sessions</p>
          <div className="flex justify-between space-x-8 p-4">
            {mockSessions.top.map((session) => (
              <SessionCard session={session} />
            ))}
          </div>
          <SessionInfo
            sessions={mockSessions.todayAndYesterday}
            heading="Today & Yesterday"
          />
          <SessionInfo
            sessions={mockSessions.pastWeek}
            heading="Earlier this week"
          />
          <SessionInfo
            sessions={mockSessions.pastMonth}
            heading="Earlier this month"
          />
        </div>
      )}
    </>
  );
}
