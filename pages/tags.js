import axios from "axios";
import Link from "next/link";
import { useQuery } from "react-query";
import Layout from "../components/Layout";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { useAuth } from "../utils/useAuth";

export default function Tags() {
  const { user } = useAuth();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data, status } = useQuery(
    "tags",
    async () => {
      const response = await axios.get(`${url}/tags/grouped`, {
        headers: { idToken: user.getIdToken(true) },
      });
      return response.data;
    },
    { enabled: !!user }
  );

  if (isLoading) {
    return <LoadingMessage message="Summoning all tags" />;
  }

  if (error) {
    return (
      <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />
    );
  }
  return (
    <Layout>
      <div className="grid grid-cols-5 gap-4 p-8">
        {data.data.map((tagGroup) => (
          <div key={tagGroup.id} className="rounded border p-4">
            <p className="text-lg font-semibold">{tagGroup.alphabet}</p>
            {tagGroup.tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/search?tag=${tag.title}`}
                className="inline-block bg-slate-200 p-1 text-sm"
              >
                {tag.title}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </Layout>
  );
}
