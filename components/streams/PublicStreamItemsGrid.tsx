import _ from "lodash";
import { ForwardedRef, forwardRef } from "react";
import { Link } from "../../utils/types/linkTypes";
import {
  Image,
  Note,
  Snippet,
  StreamImage,
  StreamItem,
  StreamSnippet,
} from "../../utils/types/streamTypes";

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
          className="text-[11px] lg:text-[13px]"
          style={{ color: note.fgColor }}
        >
          {chunk}
        </span>
      ))}
    </div>
  )
);

const ImageItem = forwardRef(
  ({ image }: { image: StreamImage }, ref?: ForwardedRef<HTMLDivElement>) => {
    const chunks = image.note?.chunks;

    return (
      <div className="mb-4 break-inside-avoid-column" ref={ref}>
        <div
          className={`group relative flex  flex-col ${
            !_.isEmpty(chunks) ? "rounded-r-md" : "rounded-md"
          } border shadow-sm`}
        >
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
        </div>

        {!_.isEmpty(chunks) && (
          <div className="mt-1 flex flex-col space-y-2 rounded-tr-md rounded-bl-md border bg-amber-50 p-2 hover:cursor-pointer">
            {chunks?.map((chunk, i) => (
              <span
                key={i}
                className="text-[11px] text-amber-700 lg:text-[13px]"
              >
                {chunk}
              </span>
            ))}
          </div>
        )}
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

    return (
      <div className="mb-4 break-inside-avoid-column" ref={ref}>
        <div
          className="group relative flex flex-col space-y-2 rounded-r-md border border-l-4 p-2 shadow-sm lg:p-4"
          // style={{ backgroundColor: note.bgColor }}
        >
          {snippet.chunks?.map((chunk, i) => (
            <span
              key={i}
              className="text-[11px] text-slate-700 lg:text-[13px] lg:text-xs"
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
        </div>

        {!_.isEmpty(chunks) && (
          <div className="mt-1 flex flex-col space-y-2 rounded-tr-md rounded-bl-md border bg-amber-50 p-2 hover:cursor-pointer">
            {chunks?.map((chunk, i) => (
              <span
                key={i}
                className="text-[11px] text-amber-700 lg:text-[13px]"
              >
                {chunk}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }
);

const LinkItem = forwardRef(
  ({ link }: { link: Link }, ref?: ForwardedRef<HTMLDivElement>) => {
    const chunks = link.note?.chunks;
    return (
      <div ref={ref} className="mb-4 break-inside-avoid-column">
        <div className="rounded-md border text-gray-700">
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="group relative mb-4"
          >
            <img
              src={link.metadata?.image}
              alt="Link image"
              className="rounded-t-md"
            />
          </a>
          <span className="inline-block p-2 text-xs font-semibold text-gray-700">
            {link.title ?? link.metadata?.title}
          </span>
          <span className="inline-block p-2 text-[11px] text-gray-500">
            {link.metadata?.description}
          </span>
        </div>

        {!_.isEmpty(chunks) && (
          <div className="mt-1 flex flex-col space-y-2 rounded-tr-md rounded-bl-md border bg-amber-50 p-2 hover:cursor-pointer">
            {chunks?.map((chunk, i) => (
              <span
                key={i}
                className="text-[11px] text-amber-700 lg:text-[13px]"
              >
                {chunk}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }
);

export const PublicStreamItemsGrid = forwardRef(
  (
    {
      items,
      lgColumns,
    }: {
      items: StreamItem[];
      lgColumns?: string;
    },
    ref: ForwardedRef<HTMLDivElement>
  ) => {
    const lastItem = _.last(items);

    return (
      <>
        <div
          className={`w-[100%] columns-[8rem] gap-4 ${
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
            <NoteItem note={lastItem as Note} ref={ref} />
          )}
          {lastItem?.type === "IMAGE" && (
            <ImageItem image={lastItem as Image} ref={ref} />
          )}
          {lastItem?.type === "SNIPPET" && (
            <SnippetItem snippet={lastItem as Snippet} ref={ref} />
          )}
          {lastItem?.type === "LINK" && (
            <LinkItem link={lastItem as Link} ref={ref} />
          )}
        </div>
      </>
    );
  }
);
