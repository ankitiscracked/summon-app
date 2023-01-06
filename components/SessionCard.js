import { ResumeIcon } from "@radix-ui/react-icons";

export default function SessionCard({ session }) {
  function handleOnResumeClick(e) {
    window.postMessage(
      {
        type: "SUMMON_MESSAGE",
        payload: { type: "RESUME_SESSION", session: session },
      },
      "*"
    );
  }

  return (
    <div className="grow space-y-2 py-4 px-4 hover:bg-slate-100">
      <p className="text-md font-semibold text-slate-600">{session.title}</p>
      <p className="space-x-2 text-xs">
        <span>{session.linksCount} links</span>{" "}
        <span>{session.tabGroupCount} tab groups</span>{" "}
      </p>
      <p className="text-xs">
        <span>{session.linkBundleCount} link bundles</span>
      </p>
      <ul>
        <p className="text-sm font-semibold text-slate-600">Frequent links:</p>
        {session.frequentLinks.map((link) => (
          <li>
            <a className="text-xs text-blue-400" href={link}>
              {link}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm">Last resumed on: {session.lastResumedOn}</p>
      <p>
        <span className="mt-2 rounded-md bg-blue-200 py-1 px-2 text-xs font-medium">
          {session.tag}
        </span>
        <span>
          <ResumeIcon onClick={handleOnResumeClick} />
        </span>
      </p>
    </div>
  );
}
