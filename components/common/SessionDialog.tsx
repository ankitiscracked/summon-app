import { zodResolver } from "@hookform/resolvers/zod";
import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useQueryClient } from "react-query";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllTags } from "../../utils/apiUtils";
import { useSessionMutation } from "../../utils/renderUtils";

import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";
import {
  Session,
  UpdateSessionFormData,
  UpdateSessionFormSchema,
  UpdateSessionPayload,
} from "../../utils/types/sessionTypes";
import { EditedSessionAction } from "../../utils/types/userActionTypes";

function SubmitButton({ isSaving }: { isSaving: boolean }) {
  return (
    <div className="flex items-center space-x-2">
      <button
        disabled={isSaving}
        type="submit"
        className="max-w-max rounded-md border bg-slate-600
          py-1 px-4 text-white outline-none
      hover:bg-slate-700 focus:ring-1 focus:ring-slate-400 focus:ring-offset-2
      disabled:opacity-25"
      >
        Submit
      </button>
      {isSaving && <LoadingSpinner display={true} />}
    </div>
  );
}

export default function SessionDialog({
  session,
  setEditedSession,
}: {
  session: Session;
  setEditedSession: EditedSessionAction;
}) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { updateSession } = useSessionMutation(queryClient);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<UpdateSessionFormData>({
    defaultValues: {
      title: "",
    },
    resolver: zodResolver(UpdateSessionFormSchema),
  });

  useEffect(() => {
    if (session) {
      setValue("title", session.title);
      if (session.tags) {
        setValue(
          "tags",
          session.tags.map((tag) => ({ label: tag.name, value: tag.name }))
        );
      }
    } else {
      reset();
      updateSession.reset();
    }
  }, [session]);

  function toggeleDialogDisplay(opened: boolean) {
    if (opened) {
      updateSession.reset();
    } else {
      if (session) {
        setEditedSession(null);
      }
    }
  }

  const tagLoadOptions = (inputValue: string) => getAllTags(inputValue, user);

  const submitSession = handleSubmit(async (data) => {
    const payload: UpdateSessionPayload = {
      id: session.id,
      title: data.title,
      tags: data.tags.map((tag) => tag.value),
    };
    updateSession.mutate(payload);
  });

  return (
    <Dialog.Root open={Boolean(session)} onOpenChange={toggeleDialogDisplay}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-80" />
        <Dialog.Content className="fixed top-[50%] left-[50%] w-[90vw] max-w-[450px] translate-x-[-50%] translate-y-[-50%] rounded-md bg-white p-6 font-sans focus:outline-none">
          <div className="flex flex-col">
            <div className="flex flex-row justify-between">
              <Dialog.Title className="text-lg font-semibold text-gray-600">
                Update session
              </Dialog.Title>
              <Dialog.Close>
                <button
                  className="inline-flex h-[25px] w-[25px] appearance-none items-center justify-center rounded-full text-gray-700 hover:bg-slate-200 focus:shadow-gray-200 focus:outline-none"
                  aria-label="Close"
                >
                  <Cross2Icon />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <form
            onSubmit={submitSession}
            className="mt-4 flex flex-col space-y-4"
          >
            <input
              type="text"
              placeholder="Enter the session title"
              {...register("title")}
              className="rounded-md border border-gray-400 p-2 text-sm"
              value={
                !watch("title") ? session && session.title : watch("title")
              }
            />
            {errors.title && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.title.message}
              </p>
            )}

            <Controller
              name="tags"
              control={control}
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <AsyncCreatableSelect
                  value={
                    !value
                      ? session &&
                        session.tags &&
                        session.tags.map((tag) => ({
                          label: tag.name,
                          value: tag.name,
                        }))
                      : value
                  }
                  placeholder="Enter tags"
                  loadOptions={tagLoadOptions}
                  className="flex-1 text-sm"
                  onChange={onChange}
                  onBlur={onBlur}
                  ref={ref}
                  isMulti
                />
              )}
            />
            {errors.tags && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.tags.message}
              </p>
            )}
            <div className="mt-4 flex items-center justify-between">
              <SubmitButton isSaving={updateSession.isLoading} />
            </div>
          </form>

          <div className="mt-4 font-sans">
            {updateSession.isSuccess && (
              <p className="rounded-md bg-green-50 p-2 text-xs font-semibold text-green-700">
                Session had been updated.
              </p>
            )}

            {updateSession.isError && (
              <p className="rounded-md bg-red-50 p-2 text-xs font-semibold text-red-700">
                Session could not be updated due to an error.
              </p>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
