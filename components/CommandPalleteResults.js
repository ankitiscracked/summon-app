export default function CommandPalleteResults({ commandResults }) {
  return (
    <div className="flex w-3/5 flex-col">
      <Combobox.Options
        static
        className="max-h-96 overflow-y-auto py-4 text-sm"
      >
        {commandResults.map((res) => {
          return (
            <Combobox.Option value={res}>
              {({ active }) => (
                <div
                  className={`px-4 py-2 ${
                    active ? "bg-indigo-500" : "bg-white"
                  }`}
                >
                  <div
                    className={`font-medium ${
                      active ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {res.data.title}
                  </div>
                  <div className={active ? "text-indigo-200" : "text-gray-500"}>
                    {res.data.url}
                  </div>
                </div>
              )}
            </Combobox.Option>
          );
        })}
      </Combobox.Options>
    </div>
  );
}
