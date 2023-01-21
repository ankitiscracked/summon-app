export default function RecentSessionsList({ sessions, heading }) {
  return (
    <div className="flex flex-col space-y-2 rounded-sm p-2 shadow">
      <p className="text-lg font-semibold text-gray-600">{heading}</p>
      {sessions.map((session) => (
        <div className="flex space-y-2">
          <p className="font-sm text-gray-600">{session.title}</p>
        </div>
      ))}
    </div>
  );
}
