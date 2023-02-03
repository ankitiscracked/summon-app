import CommandPallete from "./CommandPallete";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    // <div className="flex h-screen justify-start">
    //   <Sidebar />
    <div className="bg-white">
      <CommandPallete />
      {children}
    </div>
    // </div>
  );
}
