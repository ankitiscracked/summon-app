export default function ProjectCard({ project }) {
  return (
    <div className="grow space-y-2 py-4 px-4 hover:bg-slate-100">
      <p className="text-md font-semibold text-slate-600">{project.title}</p>
      <p className="space-x-2 text-xs">
        <span>{project.linksCount} links</span>{" "}
        <span>{project.tabGroupCount} tab groups</span>{" "}
      </p>
      <p className="text-xs">
        <span>{project.linkBundleCount} link bundles</span>
      </p>
      <ul>
        <p className="text-sm font-semibold text-slate-600">Frequent links:</p>
        {project.frequentLinks.map((link) => (
          <li>
            <a className="text-xs text-blue-400" href={link}>
              {link}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm">Last resumed on: {project.lastResumedOn}</p>
      <p>
        <span className="mt-2 rounded-md bg-blue-200 py-1 px-2 text-xs font-medium">
          {project.tag}
        </span>
      </p>
    </div>
  );
}
