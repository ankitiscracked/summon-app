import * as Dialog from "@radix-ui/react-dialog";
import { CheckIcon, Cross2Icon } from "@radix-ui/react-icons";
import axios from "axios";
import { useState } from "react";
import LoadingSpinner from "../messages/LoadingSpinner";

export default function LinkBundleDialog({ linkIds }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [successMessage, setSuccessMessage] = useState();
  const [errorMessage, setErrorMessage] = useState();
  const [spin, setSpin] = useState(false);
  const [open, setOpen] = useState();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;

  console.log(linkIds);

  async function createLinkBundle() {
    setSpin(true);
    const linkBundle = {
      linkIds: linkIds,
      title: title,
      description: description,
    };

    const response = await axios.post(`${url}/link_bundles`, linkBundle);
    if (response.status >= 200 && response.status <= 209) {
      setSpin(false);
      setSuccessMessage(response.data);
      setTitle("");
      setDescription("");
      setTimeout(() => {
        setOpen(false);
      }, 2000);
    } else {
      setErrorMessage(response.errorMessage);
    }
  }
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className=" rounded-md border p-2 font-semibold text-slate-600">
          Create Link Bundle
        </button>
      </Dialog.Trigger>
      <Dialog.Portal
        className="fixed inset-0 flex items-center justify-center"
        container={document.body}
      >
        <Dialog.Overlay className="fixed inset-0 bg-gray-500/75" />
        <Dialog.Content className="fixed top-1/4 left-1/3 w-1/3 rounded-md border bg-white p-4 shadow-xl shadow-gray-500">
          <Dialog.Title className="pl-4">
            <p className="text-lg font-semibold text-gray-700">
              Create a link bundle
            </p>
          </Dialog.Title>
          <Dialog.Description />
          <div className="mt-4 flex flex-col space-y-2 px-4">
            <label className="font-gray-600 block font-semibold">Title</label>
            <input
              value={title}
              className="h-8 rounded-sm border border-gray-200 px-2 focus:border-gray-100"
              onChange={(e) => setTitle(e.target.value)}
            ></input>
            <label className="font-gray-600 block font-semibold">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="h-16 border border-gray-200 px-2 focus:border-gray-100"
            ></textarea>
          </div>
          <div className="flex space-x-4 p-4">
            <button
              onClick={createLinkBundle}
              className=" rounded-md border bg-blue-200 p-2 font-semibold text-blue-800"
            >
              Create
            </button>
            <LoadingSpinner display={spin} />
          </div>

          {successMessage && (
            <div className="flex space-x-2">
              <CheckIcon className="text-green-400" />
              <p className="text-sm font-semibold text-green-400">
                {successMessage}
              </p>
            </div>
          )}
          {errorMessage && (
            <div className="flex space-x-2">
              <Cross2Icon className="text-red-400" />
              <p className="text-sm font-semibold text-red-400">
                {errorMessage}
              </p>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
