import axios from "axios";
import { useQuery } from "react-query";
import { useAuth } from "../utils/useAuth";
import LinkInfo from "./LinkInfo";
import NoteInfo from "./NoteInfo";
import ProjectInfo from "./ProjectInfo";
import SessionInfo from "./SessionInfo";
import LoadingMessage from "./messages/LoadingMessage";
import ErrorMessage from "./messages/ErrorMessage";

export default function RecentsPanel() {
  const auth = useAuth;
  //todo: get the firebase idToken here and send with the request

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery("recentData", async () => {
    const response = await axios.get(`${url}/home/recents`);
    return response.data;
  });

  if (isLoading) {
    <LoadingMessage message="Summoning recent links, sessions, projects and notes" />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <>
      <div className="space-y-8">
        <LinkInfo links={data.recentLinks} heading="Recent Links" />
        <SessionInfo sessions={data.recentSessions} heading="Recent Sessions" />
        <ProjectInfo projects={data.recentProjects} heading="Recent Projects" />
        <NoteInfo notes={data.recentNotes} heading="Recent Notes" />
      </div>
    </>
  );
}
