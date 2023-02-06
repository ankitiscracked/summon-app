import CommandPallete from "./command/CommandPallette";

export default function Layout({ children }) {
  return (
    // <div className="flex h-screen justify-start">
    //   <Sidebar />
    <div>
      <CommandPallete />
      {children}
    </div>
    // </div>
  );
}
