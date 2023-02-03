function FrequentLinks({ frequentLinks }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Misc links</p>
        <p className="text-xs text-slate-500">
          {frequentLinks.length} misc links
        </p>
      </div>
      {frequentLinks.map((link) => (
        <div className="px-4 py-1 hover:bg-gray-200">
          <p className="text-sm text-gray-900">{link.title}</p>
          <a
            href={link.link}
            target="_blank"
            className="font-mono text-xs text-blue-500"
          >
            {link.link}
          </a>
        </div>
      ))}
    </div>
  );
}

function RecentTabGroups({ recentTabGroups }) {
  function openLinks(tabGroup) {
    tabGroup.links.forEach((link) => {
      window.open(link.link, "_blank");
    });
  }
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Recent Tab Groups</p>
        <p className="font-slate-500 text-xs">
          {recentTabGroups.length} tab groups
        </p>
      </div>
      {recentTabGroups.map((tabGroup) => (
        <div className="flex items-center justify-between px-4 py-1">
          <div className="flex flex-col">
            <p className="text-sm font-semibold text-gray-700">
              {tabGroup.title}
            </p>
            <p className="text-xs text-gray-500">{tabGroup.linksCount} links</p>
            <p className="text-xs text-gray-500">
              Last resumed: {tabGroup.lastResumedOn} days ago
            </p>
          </div>
          <button
            className="rounded-md border px-2 py-1 text-center text-xs text-gray-600 shadow-md"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openLinks(tabGroup);
              return false;
            }}
          >
            Open links
          </button>
        </div>
      ))}
    </div>
  );
}

function RecentLinkBundles({ recentLinkBundles }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Recent Link Bundles</p>
        <p className="font-slate-500 text-xs">
          {recentLinkBundles.length} links bundles
        </p>
      </div>
      {recentLinkBundles.map((linkBundle) => (
        <div className="flex items-center justify-between px-4 py-1">
          <div className="flex flex-col">
            <p className="rounded-md bg-slate-200 p-2 text-sm text-gray-800">
              {linkBundle.hostName}
            </p>
          </div>
          <button className="rounded-md border px-2 py-1 text-center text-xs text-gray-600 shadow-md">
            Open links
          </button>
        </div>
      ))}
    </div>
  );
}

export default function CommandPalleteSessionInfo({ activeOption }) {
  return (
    <div className="flex max-h-96 flex-col space-y-4 divide-y overflow-y-auto overflow-x-hidden">
      {activeOption.recentTabGroups && (
        <RecentTabGroups recentTabGroups={activeOption.tabGroups} />
      )}

      {activeOption.recentLinkBundles && (
        <RecentLinkBundles recentLinkBundles={activeOption.linkBundles} />
      )}

      {activeOption.miscLinks && (
        <FrequentLinks frequentLinks={activeOption.miscLinks} />
      )}
    </div>
  );
}
