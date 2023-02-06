function MiscLinks({ miscLinks }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Misc links</p>
        <p className="text-xs text-slate-500">{miscLinks.length} misc links</p>
      </div>
      {miscLinks.map((link) => (
        <div className="px-4 py-1 hover:bg-gray-200" key={link.id}>
          <p className="text-sm text-gray-900">{link.title}</p>
          <a
            href={link.link}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-blue-500"
          >
            {link.link}
          </a>
        </div>
      ))}
    </div>
  );
}

function TabGroups({ tabGroups }) {
  function openLinks(tabGroup) {
    tabGroup.links.forEach((link) => {
      window.open(link.link, "_blank");
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Recent Tab Groups</p>
        <p className="font-slate-500 text-xs">{tabGroups.length} tab groups</p>
      </div>
      {tabGroups.map((tabGroup) => (
        <div
          className="flex items-center justify-between px-4 py-1"
          key={tabGroup.id}
        >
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

function LinkBundles({ linkBundles }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Recent Link Bundles</p>
        <p className="font-slate-500 text-xs">
          {linkBundles.length} links bundles
        </p>
      </div>
      {linkBundles.map((linkBundle) => (
        <div
          className="flex items-center justify-between px-4 py-1"
          key={linkBundle.id}
        >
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

export default function CommandResultSessionDetail({
  session: { tabGroups, linkBundles, miscLinks },
}) {
  return (
    <div className="flex max-h-96 flex-col space-y-4 divide-y overflow-y-auto overflow-x-hidden">
      {tabGroups && <TabGroups tabGroups={tabGroups} />}
      {linkBundles && <LinkBundles linkBundles={linkBundles} />}
      {miscLinks && <MiscLinks miscLinks={miscLinks} />}
    </div>
  );
}
