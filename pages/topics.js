import axios from "axios";
import Link from "next/link";
import { useQuery } from "react-query";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { useAuth } from "../utils/useAuth";

export default function Topics() {
  const { user } = useAuth();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data, status } = useQuery(
    "recentObjects",
    async () => {
      const response = await axios.get(`${url}/topics/grouped`, {
        headers: {
          idToken: user.getIdToken(true),
        },
      });
      return response.data;
    },
    {
      enabled: !!user,
    }
  );

  if (isLoading) {
    return <LoadingMessage message="Summoning all topics" />;
  }

  if (error) {
    return (
      <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />
    );
  }
  return (
    <div className="grid grid-cols-5 gap-4">
      {data.map((topicGroup) => (
        <div key={topicGroup.id} className="rounded border p-4">
          <p className="text-md font-semibold">{topicGroup.id}</p>
          {topicGroup.topic.map((topic) => (
            <Link
              key={topic.id}
              href={`/search?topic=${topic.title}`}
              className="inline-block bg-slate-200 p-1 text-sm"
            >
              {topic.title}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
