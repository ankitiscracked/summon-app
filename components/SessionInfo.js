export default function SessionInfo({ sessions, heading }) {
  return (
    <>
      <p className="text-lg font-bold text-gray-700">{heading}</p>
      {sessions.map((session) => (
        <div className="w-full space-y-2 py-4 px-4 hover:bg-slate-100">
          <p className="text-md font-semibold text-slate-600">
            {session.title}
          </p>
          <p className="space-x-2 text-xs">
            <span>{session.linksCount} links</span>
            <span>{session.tabGroupCount} tab groups</span>
            <span>{session.linkBundleCount} link bundles</span>
          </p>
          <p className="text-sm">Last resumed on: {session.lastResumedOn}</p>
          <p>
            <span className="mt-2 rounded-md bg-blue-200 py-1 px-2 text-xs font-medium">
              {session.tag}
            </span>
          </p>
        </div>
      ))}
    </>
  );
}
