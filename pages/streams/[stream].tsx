import { useRouter } from "next/router";
import { UserPreferenceContext, useApiQuery } from "../../utils/renderUtils";
import { Link, Note, Stream } from "../../utils/types";
import LoadingMessage from "../../components/messages/LoadingMessage";
import Layout from "../../components/Layout";
import { useContext } from "react";
import QuickNotePopover from "../../components/streams/QuickNotePopover";
import { sortBy } from "lodash";

function SingleStreamResult() {
  const router = useRouter();
  const streamId = router.query.stream as string;
  const userPreferences = useContext(UserPreferenceContext);

  const { data, error, isLoading } = useApiQuery<Stream>(
    ["stream", streamId],
    `/streams/${streamId}`
  );

  let notesAndLink: Array<Note | Link> = [];

  if (data && data.notes) {
    notesAndLink = [...notesAndLink, ...data.notes];
  }
  if (data && data.links) {
    notesAndLink = [...notesAndLink, ...data.links];
  }

  if (isLoading) {
    return <LoadingMessage itemTitle="your link mix" />;
  }

  if (error) {
    return <div>error</div>;
  }

  return (
    <>
      {data && (
        <div
          className={`${
            userPreferences && userPreferences.sidebarVisible
              ? "ml-[240px]"
              : "ml-0"
          } py-4`}
        >
          <div className="flex items-center">
            <span className="ml-8 p-2 text-2xl font-bold text-amber-900">
              {data.title}
            </span>
            <span className="mt-1 rounded-md border px-1 py-0.5 text-[8px] text-gray-900">
              STREAM OF CONSCIOUSNESS
            </span>
          </div>
          <div className={`grid grid-cols-5 gap-8 px-8 py-4`}>
            {notesAndLink.map((item, i) => {
              if (item.itemType === "NOTE") {
                const note = item as Note;
                return (
                  <div
                    key={i}
                    className="flex flex-col space-y-2 rounded-md border p-4 shadow-sm"
                    style={{ backgroundColor: note.bgColor }}
                  >
                    {note.chunks.map((chunk, i) => (
                      <p
                        key={i}
                        className="text-[12px]"
                        style={{ color: note.fgColor }}
                      >
                        {chunk}
                      </p>
                    ))}
                  </div>
                );
              }

              if (item.itemType === "LINK") {
                const link = item as Link;
                let src: string;
                if (link.mediaType && link.mediaType === "IMAGE") {
                  src = link.url;
                } else {
                  src = link.metadata.image;
                }
                return (
                  <a href={link.url} key={item.id} className="rounded-md">
                    <img src={src} className="rounded-t-md" />
                    <div className="bordertext-sm rounded-b-md text-gray-700">
                      {link.title && link.title.length > 0 && (
                        <p className="p-2">{link.title}</p>
                      )}
                    </div>
                  </a>
                );
              }
            })}
          </div>

          <QuickNotePopover streamId={streamId} />
        </div>
      )}
    </>
  );
}

export default function SingleStream() {
  return (
    <Layout>
      <SingleStreamResult />
    </Layout>
  );
}
