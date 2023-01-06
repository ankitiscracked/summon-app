function FrequentLinks({ activeOption, frequentLinks }) {
  return (
    <>
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Top links</p>
        <p className="text-xs text-slate-500">
          {activeOption.data.linksCount} total links
        </p>
      </div>
      {frequentLinks.map((link) => (
        <div className="px-4 py-1 hover:bg-gray-200">
          <p className="text-sm font-semibold text-gray-900">{link.title}</p>
          <a
            href={link.url}
            className="text-sm font-normal text-gray-500 hover:font-semibold hover:text-blue-600"
          >
            {link.url}
          </a>
        </div>
      ))}
      <div className="flex justify-center pt-2 pb-2">
        <a className="text-xs underline">See all links</a>
      </div>
    </>
  );
}

function RecentTabGroups({ activeOption, recentTabGroups }) {
  return (
    <>
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Recent Tab Groups</p>
        <p className="font-slate-500 text-xs">
          {activeOption.data.tabGroupCount} links groups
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
          <button className="rounded-md border px-2 py-1 text-center text-xs text-gray-600 shadow-md">
            Resume
          </button>
        </div>
      ))}
      <div className="flex justify-center pt-2 pb-2">
        <a className="text-xs underline">See all tab groups</a>
      </div>
    </>
  );
}

function RecentLinkBundles({ activeOption, recentLinkBundles }) {
  return (
    <>
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-md font-bold text-gray-700">Recent Link Bundles</p>
        <p className="font-slate-500 text-xs">
          {activeOption.data.linkBundleCount} links bundles
        </p>
      </div>
      {recentLinkBundles.map((linkBundle) => (
        <div className="flex items-center justify-between px-4 py-1">
          <div className="flex flex-col">
            <p className="text-sm font-semibold text-gray-700">
              {linkBundle.title}
            </p>
            <p className="text-xs text-gray-500">
              {linkBundle.linksCount} links
            </p>
            <p className="text-xs text-gray-500">
              Last resumed: {linkBundle.lastResumedOn} days ago
            </p>
          </div>
          <button className="rounded-md border px-2 py-1 text-center text-xs text-gray-600 shadow-md">
            Resume
          </button>
        </div>
      ))}
      <div className="flex justify-center pt-2 pb-2">
        <a className="text-xs underline">See all link bundles</a>
      </div>
    </>
  );
}

export default function CommandPalleteProjectInfo({ activeOption }) {
  return (
    <div className="max-h-96 w-2/5 overflow-y-auto">
      <FrequentLinks
        activeOption={activeOption}
        frequentLinks={activeOption.data.frequentLinks}
      />
      <RecentTabGroups
        activeOption={activeOption}
        recentTabGroups={activeOption.data.recentTabGroups}
      />
      <RecentLinkBundles
        activeOption={activeOption}
        recentLinkBundles={activeOption.data.recentLinkBundles}
      />
    </div>
  );
}
