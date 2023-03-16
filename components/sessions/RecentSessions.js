import { useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ExpandedViewContext } from "../../utils/contexts";
import ErrorOrEmpty from "../common/ErrorOrEmpty";
import SessionItem from "./SessionItem";
import SessionResumeProgress from "./SessionResumeProgress";

export default function RecentSessions({ sessions, heading }) {
  const expandedView = useContext(ExpandedViewContext);

  return (
    <>
      {sessions.data && sessions.data.length > 0 ? (
        <>
          <div>
            <p className="text-base font-bold text-gray-700">{heading}</p>
            <div className="mt-6 flex flex-col divide-y">
              {sessions.data.map((session, index) => (
                // <div className="flex items-center">
                <SessionItem session={session} itemPadding={3} key={index} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <ErrorOrEmpty items={sessions} itemName="Sessions" />
      )}
    </>
  );
}
