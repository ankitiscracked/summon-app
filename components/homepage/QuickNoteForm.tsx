import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { isEmpty } from "lodash";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllStreams } from "../../utils/apiUtils";
import { SUMMON_API_BASE } from "../../utils/constants";
import { QuickNoteFormData, QuickNoteFormSchema } from "../../utils/types";
import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";
import { useQueryClient } from "react-query";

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

export default function QuickNoteForm({
  streamId,
  showStreamSelect,
}: {
  streamId?: string;
  showStreamSelect: boolean;
}) {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [note, setNote] = useState("");
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    watch,
    control,
    reset,
    formState: { errors },
  } = useForm<QuickNoteFormData>({
    resolver: zodResolver(QuickNoteFormSchema),
  });

  const streamLoadOptions = (inputValue: string) =>
    getAllStreams(inputValue, user);

  const submitNote = handleSubmit(async (data) => {
    setIsSaving(true);
    try {
      let paylaod;
      if (data.stream) {
        if (data.stream.id) {
          paylaod = {
            id: data.stream.id,
            note: data.note,
          };
        } else {
          paylaod = {
            title: data.stream.value,
            note: data.note,
          };
        }
        await axios.post(`${SUMMON_API_BASE}/streams`, paylaod, {
          headers: { idToken: await user.getIdToken(true) },
        });
      } else if (streamId) {
        paylaod = { id: streamId, note: data.note, linkUrl: data.linkUrl };
        await axios.put(`${SUMMON_API_BASE}/streams/${streamId}`, paylaod, {
          headers: { idToken: await user.getIdToken(true) },
        });
        queryClient.invalidateQueries(["stream", streamId]);
      } else {
        paylaod = {
          note: data.note,
        };
        await axios.post(`${SUMMON_API_BASE}/notes`, paylaod, {
          headers: { idToken: await user.getIdToken(true) },
        });
      }
      reset();
    } catch (error) {
      console.log(error);
    } finally {
      setIsSaving(false);
    }
  });

  return (
    <form onSubmit={submitNote}>
      <Controller
        name="note"
        control={control}
        render={({ field: { onChange, value = [] } }) => (
          <textarea
            className="h-40 w-full rounded-md border p-2 text-sm text-gray-700 focus:outline-none"
            placeholder="Enter your stream of consciousness"
            onChange={(e) => {
              const text = e.target.value;
              setNote(text);
              const chunks = text
                .split("\n")
                .filter((chunk) => !isEmpty(chunk));
              onChange({ chunks: chunks });
            }}
            value={note}
          ></textarea>
        )}
      />
      {showStreamSelect && (
        <Controller
          name="stream"
          control={control}
          defaultValue={{ label: "", value: "", id: "" }}
          render={({ field }) => (
            <AsyncCreatableSelect
              {...field}
              loadOptions={streamLoadOptions}
              placeholder="Choose or create stream"
              className="flex-1 text-xs"
              name="stream"
            />
          )}
        />
      )}
      {!showStreamSelect && (
        <input
          placeholder="Add link"
          className="w-full rounded-md border p-2 text-xs focus:outline-none"
          {...register("linkUrl")}
        />
      )}
      <div className="mt-2 flex items-center justify-between">
        <SubmitButton isSaving={isSaving} />
      </div>
    </form>
  );
}
