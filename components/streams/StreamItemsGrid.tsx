import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import _ from "lodash";
import {
  ForwardedRef,
  RefObject,
  forwardRef,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { StreamContext } from "../../utils/appUtils";
import { Link } from "../../utils/types/linkTypes";
import {
  Image,
  Note,
  Snippet,
  StreamImage,
  StreamItem,
  StreamSnippet,
} from "../../utils/types/streamTypes";
import EditNotePopover from "./EditNote";
import SummonImage from "../common/SummonImage";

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
          className="flex h-4 w-4 items-center justify-center rounded-sm border-2 border-gray-500"
        >
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
      </div>
    </>
  );
}

const NoteItem = forwardRef(
  ({ note }: { note: Note }, ref: ForwardedRef<HTMLDivElement>) => (
    <div
      ref={ref}
      className="group relative mb-4 flex break-inside-avoid-column flex-col space-y-2 rounded-md border p-2 shadow-sm lg:p-4"
      style={{ backgroundColor: note.bgColor }}
    >
      {note.chunks.map((chunk, i) => (
        <span
          key={i}
          className="text-[10px] lg:text-xs"
          style={{ color: note.fgColor }}
        >
          {chunk}
        </span>
      ))}
      <StreamCheckBox item={note} />
    </div>
  )
);

const ImageItem = forwardRef(
  ({ image }: { image: StreamImage }, ref?: ForwardedRef<HTMLDivElement>) => {
    const { streamId } = useContext(StreamContext);
    const [editing, setEditing] = useState(false);
    const chunks = image.note?.chunks;

    return (
      <div className="mb-4 break-inside-avoid-column" ref={ref}>
        <div
          className={`group relative flex flex-col ${
            !_.isEmpty(chunks) ? "rounded-r-md" : "rounded-md"
          } border shadow-sm`}
        >
          <a href={image.url} target="_blank" rel="noreferrer">
            <img src={image.url} className="rounded-t-md" />
          </a>
          <a
            className="break-words bg-gray-50 p-2 text-[9px] text-slate-500"
            target="_blank"
            rel="noreferrer"
            href={image.sourceUrl}
          >
            {image.sourceUrl}
          </a>

          <StreamCheckBox item={image} />
        </div>

        <EditNotePopover
          trigger={
            !_.isEmpty(chunks) ? (
              <div className="mt-1 flex flex-col space-y-2 rounded-tr-md rounded-bl-md border bg-amber-50 p-2 hover:cursor-pointer">
                {chunks.map((chunk, i) => (
                  <span key={i} className="text-[11px] text-amber-700">
                    {chunk}
                  </span>
                ))}
              </div>
            ) : (
              <div
                className={`flex justify-center ${
                  editing ? "invisible h-0" : "block"
                }`}
              >
                <button
                  onClick={() => {
                    setEditing(true);
                  }}
                  className="mt-2 rounded-md border border-amber-900/25 bg-amber-50 px-2 py-1 text-xs text-amber-800 shadow-md"
                >
                  Add note
                </button>
              </div>
            )
          }
          chunks={chunks}
          streamId={streamId}
          itemType="IMAGE"
          itemId={image.id}
          setEditing={setEditing}
        />
      </div>
    );
  }
);

const SnippetItem = forwardRef(
  (
    { snippet }: { snippet: StreamSnippet },
    ref?: ForwardedRef<HTMLDivElement>
  ) => {
    const chunks = snippet.note?.chunks;
    const { streamId } = useContext(StreamContext);
    const [editing, setEditing] = useState(false);

    return (
      <div className="mb-4 break-inside-avoid-column" ref={ref}>
        <div
          className="group relative flex flex-col space-y-2 rounded-r-md border border-l-4 p-2 shadow-sm lg:p-4"
          // style={{ backgroundColor: note.bgColor }}
        >
          {snippet.chunks?.map((chunk, i) => (
            <span
              key={i}
              className="text-[10px] text-slate-700 lg:text-xs"
              // style={{ color: note.fgColor }}
            >
              {chunk}
            </span>
          ))}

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
        <EditNotePopover
          trigger={
            !_.isEmpty(snippet.note?.chunks) ? (
              <div className="mt-1 flex flex-col space-y-2 rounded-tr-md rounded-bl-md border bg-amber-50 p-2 hover:cursor-pointer">
                {chunks.map((chunk, i) => (
                  <span key={i} className="text-[11px] text-amber-700">
                    {chunk}
                  </span>
                ))}
              </div>
            ) : (
              <div
                className={`flex justify-center ${
                  editing ? "invisible h-0" : "block"
                }`}
              >
                <button
                  onClick={() => setEditing(true)}
                  className="mt-2 rounded-md border border-amber-900/25 bg-amber-50 px-2 py-1 text-xs text-amber-800 shadow-md "
                >
                  Add note
                </button>
              </div>
            )
          }
          chunks={chunks}
          streamId={streamId}
          itemType="SNIPPET"
          itemId={snippet.id}
          setEditing={setEditing}
        />
      </div>
    );
  }
);

const LinkItem = forwardRef(
  ({ link }: { link: Link }, ref?: ForwardedRef<HTMLDivElement>) => {
    const chunks = link.note?.chunks;
    const { streamId } = useContext(StreamContext);
    const [editing, setEditing] = useState(false);
    return (
      <div className="mb-4 break-inside-avoid-column">
        <div
          ref={ref}
          className="group relative rounded-md border text-gray-700"
        >
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="group relative mb-4"
          >
            <SummonImage
              imageUrl={link.metadata?.image}
              rounded="rounded-t-md"
            />
          </a>
          <span className="inline-block p-2 text-xs font-semibold text-gray-700">
            {link.title ?? link.metadata?.title}
          </span>
          <span className="inline-block p-2 text-[11px] text-gray-500">
            {link.metadata?.description}
          </span>
          <StreamCheckBox item={link} />
        </div>
        <EditNotePopover
          trigger={
            !_.isEmpty(chunks) ? (
              <div className="mt-1 flex flex-col space-y-2 rounded-tr-md rounded-bl-md border bg-amber-50 p-2 hover:cursor-pointer">
                {chunks.map((chunk, i) => (
                  <span key={i} className="text-[11px] text-amber-700">
                    {chunk}
                  </span>
                ))}
              </div>
            ) : (
              <div
                className={`flex justify-center ${
                  editing ? "invisible h-0" : "block"
                }`}
              >
                <button
                  onClick={() => setEditing(true)}
                  className="mt-2 rounded-md border border-amber-900/25 bg-amber-50 px-2 py-1 text-xs text-amber-800 shadow-md "
                >
                  Add note
                </button>
              </div>
            )
          }
          chunks={chunks}
          streamId={streamId}
          itemType="LINK"
          itemId={link.id}
          setEditing={setEditing}
        />
      </div>
    );
  }
);

export default function StreamsItemsGrid({
  items,
  fetchNextPage,
  lgColumns,
}: {
  items: StreamItem[];
  fetchNextPage?: () => any;
  lgColumns?: string;
}) {
  const [loadNextPage, setLoadNextPage] = useState(false);
  const lastItem = _.last(items);
  const lastItemRef = useRef<HTMLDivElement>();

  useEffect(() => {
    if (lastItemRef.current) {
      const rect = lastItemRef.current.getBoundingClientRect();
      if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
        setLoadNextPage(true);
      }
    }
  });

  return (
    <>
      <div
        className={`mt-4 w-[100%] columns-[8rem] gap-4 lg:mt-12 ${
          lgColumns ?? "lg:columns-[220px]"
        } lg:gap-8`}
      >
        {_.initial(items)?.map((item, index) => {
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

        {lastItem?.type === "NOTE" && (
          <NoteItem note={lastItem as Note} ref={lastItemRef} />
        )}
        {lastItem?.type === "IMAGE" && (
          <ImageItem image={lastItem as Image} ref={lastItemRef} />
        )}
        {lastItem?.type === "SNIPPET" && (
          <SnippetItem snippet={lastItem as Snippet} ref={lastItemRef} />
        )}
        {lastItem?.type === "LINK" && (
          <LinkItem link={lastItem as Link} ref={lastItemRef} />
        )}
      </div>
      {loadNextPage && (
        <div className="flex justify-center">
          <button
            onClick={() => fetchNextPage()}
            className="mt-4 border-amber-900/50 bg-amber-50 p-2 text-amber-800"
          >
            Load more...
          </button>
        </div>
      )}
    </>
  );
}
