export default function TopLinksInfo({ links, heading }) {
  return (
    <div className="flex-1 p-4">
      <p className="p-4 text-lg font-bold">{heading}</p>
      {links.map((link) => (
        <div className="w-full rounded-sm p-4 py-2 hover:bg-gray-100">
          <p className="text-md font-semibold text-gray-600">{link.title}</p>
          <a
            href={link.url}
            className="text-sm text-blue-400 hover:font-semibold hover:text-blue-600 hover:underline"
          >
            {link.url}
          </a>
        </div>
      ))}
    </div>
  );
}
