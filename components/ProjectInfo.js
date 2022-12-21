export default function ProjectInfo({ projects, heading }) {
  return (
    <div>
      <p className="text-lg font-bold text-gray-700">{heading}</p>
      {projects.map((project) => (
        <div className="space-y-2 py-4 px-4 hover:bg-slate-100">
          <p className="text-md font-semibold text-slate-600">
            {project.title}
          </p>
          <p className="space-x-2 text-xs">
            <span>{project.linksCount} links</span>
            <span>{project.tabGroupCount} tab groups</span>
            <span>{project.linkBundleCount} link bundles</span>
          </p>
          <p className="text-sm">Last resumed on: {project.lastResumedOn}</p>
          <p>
            <span className="mt-2 rounded-md bg-blue-200 py-1 px-2 text-xs font-medium">
              {project.tag}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}
