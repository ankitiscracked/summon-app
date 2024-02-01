import { useContext } from "react";
import { Link } from "../../utils/types/linkTypes";
import {
  Note,
  StreamImage,
  StreamItem,
  StreamSnippet,
} from "../../utils/types/streamTypes";
import { StreamContext } from "../../utils/appUtils";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import _ from "lodash";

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

function NoteItem({ note }: { note: Note }) {
  return (
    <div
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
  );
}

function ImageItem({ image }: { image: StreamImage }) {
  const chunks = image.note?.chunks;
  return (
    <div className="mb-4">
      <div
        className={`group relative flex break-inside-avoid-column flex-col ${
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
      {!_.isEmpty(chunks) && (
        <div className="flex flex-col space-y-2 rounded-r-md border border-orange-400 bg-amber-50 p-2">
          {chunks.map((chunk, i) => (
            <span key={i} className="text-[11px] text-orange-700">
              {chunk}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function SnippetItem({ snippet }: { snippet: StreamSnippet }) {
  return (
    <div className="mb-4">
      <div
        className="group relative flex break-inside-avoid-column flex-col space-y-2 rounded-r-md border border-l-4 p-2 shadow-sm lg:p-4"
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
      {!_.isEmpty(snippet.note?.chunks) && (
        <div className="flex flex-col space-y-2 rounded-r-md border border-orange-400 bg-amber-50 p-2">
          {snippet.note.chunks.map((chunk, i) => (
            <span key={i} className="text-[11px] text-orange-700">
              {chunk}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function LinkItem({ link }: { link: Link }) {
  return (
    <div className="mb-4 break-inside-avoid-column rounded-md border text-gray-700">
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
      <StreamCheckBox item={link} />
    </div>
  );
}

export default function StreamsItemsGrid({ items }: { items: StreamItem[] }) {
  return (
    <div className="mt-4 columns-[8rem] gap-4 lg:mt-12 lg:columns-5 lg:gap-8">
      {items?.map((item, index) => {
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
  );
}
