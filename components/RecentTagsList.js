export default function RecentTagsList({ tags, heading }) {
  return (
    <div className="flex space-y-2 rounded-sm p-2 shadow">
      <p className="text-lg font-semibold text-gray-600">{heading}</p>
      {tags.map((tag) => {
        <p className="font-sm py-2 text-gray-600">{tag.title}</p>;
      })}
    </div>
  );
}
