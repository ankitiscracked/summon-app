import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { isEmpty } from "lodash";
import { useState } from "react";
import { Controller, FormState, useForm } from "react-hook-form";
import { useQueryClient } from "react-query";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllStreams } from "../../utils/apiUtils";
import { SUMMON_API_BASE } from "../../utils/constants";

import { useAuth } from "../../utils/useAuth";
import SubmitFeedback from "../common/SubmitFeedback";
import LoadingSpinner from "../messages/LoadingSpinner";
import {
  QuickNoteFormData,
  QuickNoteFormSchema,
} from "../../utils/types/commonTypes";
import {
  Note,
  SaveStreamPayload,
  UpdateStreamPayload,
} from "../../utils/types/streamTypes";

function SubmitButton({
  isSaving,
  formState,
}: {
  isSaving: boolean;
  formState: FormState<QuickNoteFormData>;
}) {
  return (
    <div className="flex items-center space-x-2">
      <button
        disabled={isSaving || !formState.isValid}
        type="submit"
        className="max-w-max rounded-full border bg-amber-800
              py-1 px-6 text-sm text-white outline-none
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

  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const { handleSubmit, control, reset, formState } =
    useForm<QuickNoteFormData>({
      resolver: zodResolver(QuickNoteFormSchema),
    });

  console.log("form state: ", formState);

  const streamLoadOptions = (inputValue: string) =>
    getAllStreams(inputValue, user);

  function resetForm() {
    setNote(null);
  }

  function clearStatusMessages() {
    setSuccessMessage(null);
    setErrorMessage(null);
  }

  const submitNote = handleSubmit(async (formData) => {
    clearStatusMessages();
    setIsSaving(true);
    try {
      if (formData.stream.id || streamId) {
        await addNoteToStream(formData, streamId);
      } else if (formData.stream.value) {
        await addNoteToNewStream(formData);
      }

      setSuccessMessage("Note has been saved to stream");
      resetForm();
    } catch (error) {
      console.log(error);
      setErrorMessage("Failed to save note to the stream");
    } finally {
      setIsSaving(false);
    }
  });

  return (
    <form onSubmit={submitNote} className="mt-4 flex h-1/3 flex-col">
      <Controller
        name="note"
        control={control}
        render={({ field: { onChange, value = [] } }) => (
          <textarea
            className="w-full flex-grow rounded-md border p-2 text-sm text-gray-700 focus:outline-none"
            placeholder="Enter your stream of consciousness"
            onChange={(e) => {
              clearStatusMessages();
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
          render={({ field }) => (
            <AsyncCreatableSelect
              {...field}
              loadOptions={streamLoadOptions}
              placeholder="Choose or create stream"
              isClearable={true}
              backspaceRemovesValue={true}
              className="mt-2 text-xs"
              name="stream"
            />
          )}
        />
      )}
      <div className="mt-2 flex items-center justify-between">
        <SubmitButton isSaving={isSaving} formState={formState} />
      </div>

      <SubmitFeedback
        successMessage={successMessage}
        errorMessage={errorMessage}
      />
    </form>
  );

  async function addNoteToNewStream(formData: {
    note?: { chunks?: string[] };
    stream?: { label?: string; value?: string; id?: string };
  }) {
    const paylaod: SaveStreamPayload | UpdateStreamPayload = {
      title: formData.stream.value,
      note: formData.note as Note,
    };
    await axios.post(`${SUMMON_API_BASE}/streams`, paylaod, {
      headers: { idToken: await user.getIdToken(true) },
    });
  }

  async function addNoteToStream(
    formData: {
      note?: { chunks?: string[] };
      stream?: { label?: string; value?: string; id?: string };
    },
    streamId?: string
  ) {
    const paylaod: SaveStreamPayload | UpdateStreamPayload = {
      streamId: streamId ?? formData.stream.id,
      note: formData.note as Note,
    };
    await axios.put(
      `${SUMMON_API_BASE}/streams/${formData.stream.id}`,
      paylaod,
      {
        headers: { idToken: await user.getIdToken(true) },
      }
    );

    // refresh the stream page contents after adding any item to it
    if (streamId) queryClient.invalidateQueries(["stream", streamId]);
  }
}
