export default function RecentSessionsList({ sessions, heading }) {
  return (
    <div className="flex flex-col space-y-2 p-2">
      <p className="text-md font-semibold">{heading}</p>
      {sessions.map((session) => (
        <div className="flex space-y-2">
          <p className="text-sm text-gray-600">{session.title}</p>
        </div>
      ))}
    </div>
  );
}
