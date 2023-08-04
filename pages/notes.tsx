import Layout from "../components/Layout";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { useApiQuery } from "../utils/renderUtils";
import { Note } from "../utils/types";
import { useAuth } from "../utils/useAuth";

export default function Notes() {
  const { user } = useAuth();
  const { data, error, isLoading } = useApiQuery<Note[]>(["notes"], "/notes");

  if (isLoading) {
    <LoadingMessage itemTitle="link mixes" />;
  }

  if (error) {
    <ErrorMessage itemTitle="link mixes" />;
  }

  return (
    <>
      {user && (
        <Layout>
          <div className="mx-auto mt-16 flex w-3/4 flex-col">
            <div>
              <h3 className="text-2xl font-semibold text-gray-700">
                Your notes
              </h3>
              {data && (
                <div className="mt-8 grid grid-cols-4 gap-8">
                  {data.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-md border-2 border-orange-100 bg-amber-50 p-4"
                    >
                      {note.note.map((node, i) => {
                        const n = node as any;
                        const children = n.children[0] as any;
                        return <p key={i}>{children?.text}</p>;
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Layout>
      )}
    </>
  );
}
