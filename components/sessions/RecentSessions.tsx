import { RecentSesssionsData } from "../../utils/types";
import ErrorOrEmpty from "../common/ErrorOrEmpty";
import SessionItem from "./SessionItem";

export default function RecentSessions({
  sessions,
  heading,
}: {
  sessions: RecentSesssionsData;
  heading: string;
}) {
  return (
    <>
      {sessions.data && sessions.data.length > 0 ? (
        <>
          <div>
            <p className="text-base font-bold text-gray-700">{heading}</p>
            <div className="mt-6 flex flex-col divide-y">
              {sessions.data.map((session) => (
                // <div className="flex items-center">
                <SessionItem session={session} padding={3} key={session.id} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <ErrorOrEmpty
          errorMessage={sessions.errorMessage}
          itemName="Sessions"
        />
      )}
    </>
  );
}
