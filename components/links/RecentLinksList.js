export default function RecentLinksList({ links, heading }) {
  return (
    <div className="flex flex-col rounded-sm p-2 shadow">
      <p className="text-lg font-semibold text-gray-600">{heading}</p>
      {links.map((link) => (
        <div className="flex flex-col space-y-2">
          <p className="font-sm text-gray-600">{link.title}</p>
          <a href={link.url} className="text-xs text-gray-400">
            {link.url}
          </a>
        </div>
      ))}
    </div>
  );
}
