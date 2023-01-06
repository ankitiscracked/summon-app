export default function FrequestWebsitesInfo({ links, heading }) {
  return (
    <div className="flex-1 p-4">
      <p className="p-4 text-lg font-bold text-gray-600">{heading}</p>
      {links.map((link) => (
        <div className="p-4 hover:bg-gray-100">
          <p className="text-md font-normal text-blue-400 hover:font-semibold hover:text-blue-600 hover:underline">
            {link}
          </p>
        </div>
      ))}
    </div>
  );
}
