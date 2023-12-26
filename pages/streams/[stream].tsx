import { useRouter } from "next/router";
import { useContext } from "react";
import Layout from "../../components/Layout";
import SummonSplashScreen from "../../components/common/SummonSplashScreen";
import LoadingMessage from "../../components/messages/LoadingMessage";
import QuickNotePopover from "../../components/streams/QuickNotePopover";
import { UserPreferenceContext, useApiQuery } from "../../utils/renderUtils";

import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { StreamContext } from "../../utils/appUtils";
import { Link } from "../../utils/types/linkTypes";
import {
  Note,
  Stream,
  StreamImage,
  StreamItem,
  StreamSnippet,
} from "../../utils/types/streamTypes";
import { useAuth } from "../../utils/useAuth";
import StreamContextProvider from "../../components/streams/StreamContextProvider";

function StreamCheckBox({ item }: { item: StreamItem }) {
  const { setSelectedItems, isItemSelected } = useContext(StreamContext);

  return (
    <>
      <div
        className={`${
          isItemSelected(item.id) ? "block" : "hidden group-hover:block"
        } absolute bottom-2 right-2`}
      >
        <Checkbox.Root
          onClick={(e) => {
            e.stopPropagation();
          }}
          onChange={(e) => e.stopPropagation()}
          checked={isItemSelected(item.id)}
          onCheckedChange={(checked) => {
            checked
              ? setSelectedItems((items) => [
                  ...items,
                  { id: item.id, type: item.type },
                ])
              : setSelectedItems((selected) =>
                  selected.filter((i) => i.id !== item.id)
                );
          }}
          className="flex h-4 w-4 items-center justify-center rounded-sm border-2 border-gray-600"
        >
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
      </div>
    </>
  );
}

function NoteItem({ note }: { note: Note }) {
  return (
    <div
      className="group relative mt-8 flex break-inside-avoid-column flex-col space-y-2 rounded-md border p-4 shadow-sm"
      style={{ backgroundColor: note.bgColor }}
    >
      {note.chunks.map((chunk, i) => (
        <p key={i} className="text-xs" style={{ color: note.fgColor }}>
          {chunk}
        </p>
      ))}
      <StreamCheckBox item={note} />
    </div>
  );
}

function ImageItem({ image }: { image: StreamImage }) {
  return (
    <div className="group relative mt-8 flex break-inside-avoid-column flex-col rounded-md border shadow-sm">
      <a href={image.url} target="_blank" rel="noreferrer">
        <img src={image.url} className="rounded-t-md" />
      </a>
      <a
        className="break-words bg-gray-50 p-2 text-[10px] text-slate-500"
        target="_blank"
        rel="noreferrer"
        href={image.sourceUrl}
      >
        {image.sourceUrl}
      </a>
      <StreamCheckBox item={image} />
    </div>
  );
}

function SnippetItem({ snippet }: { snippet: StreamSnippet }) {
  return (
    <div
      className="group relative mt-8 flex break-inside-avoid-column flex-col space-y-2 rounded-md border shadow-sm"
      // style={{ backgroundColor: note.bgColor }}
    >
      <div className="p-4">
        {snippet.chunks.map((chunk, i) => (
          <p
            key={i}
            className="text-xs text-slate-700"
            // style={{ color: note.fgColor }}
          >
            {chunk}
          </p>
        ))}
      </div>

      <a
        className="break-words bg-gray-50 p-2 text-[10px] text-slate-500"
        target="_blank"
        rel="noreferrer"
        href={snippet.sourceUrl}
      >
        {snippet.sourceUrl}
      </a>
      <StreamCheckBox item={snippet} />
    </div>
  );
}

function LinkItem({ link }: { link: Link }) {
  return (
    <>
      <a
        href={link.url}
        target="_blank"
        rel="noreferrer"
        className="group relative mt-8 break-inside-avoid-column"
      >
        <img
          src={link.metadata?.image}
          alt="Link image"
          className="rounded-t-lg"
        />
        <p className="text-base">{link.title}</p>
      </a>
      <StreamCheckBox item={link} />
    </>
  );
}

function SingleStreamResult() {
  const router = useRouter();
  const streamId = router.query.stream as string;
  const userPreferences = useContext(UserPreferenceContext);

  const { data, error, isLoading } = useApiQuery<Stream>(
    ["stream", streamId],
    `/streams/${streamId}`
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="your stream of consciousness" />;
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
          </div>
          <div className="columns-2xs gap-x-8 gap-y-8 px-8 py-4">
            {data.items?.map((item, index) => {
              if (item.type === "NOTE") {
                const note = item as Note;
                return <NoteItem note={note} key={index} />;
              }

              if (item.type === "IMAGE") {
                const image = item as StreamImage;
                return <ImageItem image={image} key={index} />;
              }

              if (item.type === "SNIPPET") {
                const snippet = item as StreamSnippet;
                return <SnippetItem snippet={snippet} key={index} />;
              }

              if (item.type === "LINK") {
                const link = item as Link;
                return <LinkItem link={link} key={index} />;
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
  const router = useRouter();
  const { user, loggedOut } = useAuth();

  if (loggedOut) router.push("/");

  return (
    <>
      {user ? (
        <Layout>
          <StreamContextProvider>
            <SingleStreamResult />
          </StreamContextProvider>
        </Layout>
      ) : (
        <SummonSplashScreen />
      )}
    </>
  );
}
