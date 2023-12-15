import * as ToastPrimitive from "@radix-ui/react-toast";
import { Dispatch, SetStateAction } from "react";

export default function Toast({
  open,
  setSucessMessage,
  setErrorMessage,
  successMessage,
  errorMessage,
}: {
  open: boolean;
  setSucessMessage: Dispatch<SetStateAction<string>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  successMessage: string;
  errorMessage: string;
}) {
  return (
    <ToastPrimitive.Provider>
      <ToastPrimitive.Root
        style={{
          backgroundColor: successMessage
            ? "#d6f1df"
            : errorMessage
            ? "#ffdbdc"
            : "",
        }}
        className="data-[state=open]:animate-slideIn data-[state=closed]:animate-hide data-[swipe=end]:animate-swipeOut grid grid-cols-[auto_max-content] items-center gap-x-[15px] rounded-md p-[15px] shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] [grid-template-areas:_'title_action'_'description_action'] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-[transform_200ms_ease-out]"
        open={open}
        onOpenChange={(open) =>
          successMessage ? setSucessMessage(null) : setErrorMessage(null)
        }
      >
        <ToastPrimitive.Description
          style={{
            color: successMessage ? "#218358" : errorMessage ? "#ce2c31" : "",
          }}
          className="text-sm font-semibold"
        >
          {successMessage ? successMessage : errorMessage}
        </ToastPrimitive.Description>
      </ToastPrimitive.Root>
      <ToastPrimitive.Viewport className="fixed top-16 right-0 z-[2147483647] m-0 flex w-[390px] max-w-[100vw] list-none flex-col gap-[10px] p-[var(--viewport-padding)] outline-none [--viewport-padding:_25px]" />
    </ToastPrimitive.Provider>
  );
}
