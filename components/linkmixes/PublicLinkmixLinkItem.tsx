import { LinkMixLink } from "../../utils/linkmixTypes";
import SummonImage from "../common/SummonImage";
import TwitterWidget from "../common/TwitterWidget";

export default function PublicLinkmixLinkItem({
  link,
  showDescription,
  readOnly,
}: {
  link: LinkMixLink;
  showDescription?: boolean;
  readOnly?: boolean;
}) {
  const chunks = link.note?.chunks;

  if (link.url.includes("twitter")) {
    return <TwitterWidget link={link} />;
  } else
    return (
      <div className="mb-4 break-inside-avoid-column">
        <div className="group relative">
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
              const target = e.target as HTMLElement;
              if (target.getAttribute("role") === "checkbox") {
                e.preventDefault();
              }
            }}
          >
            <div className="rounded-sm">
              <SummonImage
                imageUrl={link.metadata?.image}
                rounded="rounded-t-md"
              />
            </div>
          </a>
          <div className="mb-2 flex flex-col justify-between space-y-2 rounded-b-lg border p-2 lg:p-2">
            <span
              className={`text-[11px] text-gray-700 lg:text-xs ${
                showDescription ? "font-semibold" : ""
              }`}
            >
              {link.title ?? link.metadata?.title}
            </span>
            {showDescription && (
              <span className="break-words text-[11px] text-gray-500 lg:text-[11px]">
                {link.metadata?.description}
              </span>
            )}
          </div>
        </div>

        {chunks && (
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
