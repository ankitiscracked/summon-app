import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Toast from "@radix-ui/react-toast";

export default function ItemAction({ title, action, showToast, setShowToast }) {
  return (
    <Toast.Provider swipeDirection="right">
      <button className="flex w-full items-start rounded-md hover:bg-slate-200">
        <DropdownMenu.Item
          onSelect={() => action()}
          className="py-1 px-3 text-sm outline-none"
        >
          <button>{title}</button>
        </DropdownMenu.Item>
      </button>

      <Toast.Root
        className="fixed inset-x-4 bottom-4 z-50 w-auto rounded-lg bg-white shadow-lg dark:bg-gray-800 md:top-4 md:right-4 md:left-auto md:bottom-auto md:w-full md:max-w-sm"
        open={showToast}
        onOpenChange={setShowToast}
      >
        <Toast.Title className="text-slate12 mb-[5px] text-[15px] font-medium [grid-area:_title]">
          Success
        </Toast.Title>
        <Toast.Description asChild>Link has been saved</Toast.Description>
        <Toast.Action
          className="[grid-area:_action]"
          asChild
          altText="Goto schedule to undo"
        >
          <button className="bg-green2 text-green11 shadow-green7 hover:shadow-green8 focus:shadow-green8 inline-flex h-[25px] items-center justify-center rounded px-[10px] text-xs font-medium leading-[25px] shadow-[inset_0_0_0_1px] hover:shadow-[inset_0_0_0_1px] focus:shadow-[0_0_0_2px]">
            Undo
          </button>
        </Toast.Action>
      </Toast.Root>
      <Toast.Viewport />
    </Toast.Provider>
  );
}
