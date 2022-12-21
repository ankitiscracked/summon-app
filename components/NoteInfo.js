export default function NoteInfo({ notes, heading }) {
  return (
    <div className="space-y-4 p-4">
      <p className="p-4 text-lg font-bold">{heading}</p>
      {notes.map((note) => (
        <div className="w-full rounded-sm p-4 py-2 hover:bg-gray-100">
          <p className="text-md text-gray-600">{note.note}</p>
          <p className="mb-4 mt-2 font-semibold text-gray-700">{note.in}</p>
          <p className="w-16 rounded-sm border-2 border-blue-500 bg-blue-200 p-1">
            {note.type}
          </p>
        </div>
      ))}
    </div>
  );
}
