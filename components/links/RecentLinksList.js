export default function RecentLinksList({ links, heading }) {
  return (
    <div className="p-2">
      <p className="text-md font-semibold">{heading}</p>
      <div className="flex flex-col divide-y">
        {links.map((link) => (
          <div className="py-2">
            <p className="text-sm font-normal text-gray-900">{link.title}</p>
            <a
              href={link.url}
              target="_blank"
              className="m-0 font-mono text-xs text-gray-600"
            >
              {link.url}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
