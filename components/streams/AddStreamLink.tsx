import axios from "axios";
import { isEmpty } from "lodash";
import { FormEvent, useState } from "react";
import { useQueryClient } from "react-query";
import { SUMMON_API_BASE } from "../../utils/constants";
import { UpdateStreamPayload } from "../../utils/types/streamTypes";
import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";

function SubmitButton({ isSaving }: { isSaving: boolean }) {
  return (
    <div className="flex items-center space-x-2">
      <button
        disabled={isSaving}
        type="submit"
        className="max-w-max rounded-full border bg-amber-800
                py-1 px-4 text-xs text-white outline-none
            hover:bg-amber-900 focus:ring-1 focus:ring-slate-400 focus:ring-offset-2
            disabled:opacity-25"
      >
        Submit
      </button>
      {isSaving && <LoadingSpinner display={true} />}
    </div>
  );
}

export default function AddStreamLink({ streamId }: { streamId: string }) {
  const { currentUser: user } = useAuth();
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const queryClient = useQueryClient();

  async function submitStreamLink(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSaving(true);
    try {
      const paylaod: UpdateStreamPayload = {
        streamId: streamId,
        link: { url: url, title: "test", createdOn: 123456789 },
      };
      if (!isEmpty(title)) paylaod.link.title = title;
      await axios.put(`${SUMMON_API_BASE}/streams/${streamId}`, paylaod, {
        headers: { idToken: await user.getIdToken() },
      });
      queryClient.invalidateQueries(["stream", streamId]);
    } catch (error) {
      console.log(error);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form
      className="flex h-32 flex-col space-y-4"
      onSubmit={(e) => submitStreamLink(e)}
    >
      <input
        placeholder="Enter title"
        className="w-full rounded-md border p-2 text-xs focus:outline-none"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Enter URL"
        className="w-full rounded-md border p-2 text-xs focus:outline-none"
        onChange={(e) => setUrl(e.target.value)}
        required
      />
      <div className="mt-2 flex items-center justify-between">
        <SubmitButton isSaving={isSaving} />
      </div>
    </form>
  );
}
