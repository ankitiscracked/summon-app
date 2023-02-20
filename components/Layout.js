import { useState } from "react";
import { SidebarContext } from "../utils/contexts";
import { useAuth } from "../utils/useAuth";
import CommandPallete from "./command/CommandPallette";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const auth = useAuth();
  return (
    <div className="flex justify-start">
      <Sidebar
        setSidebarVisible={setSidebarVisible}
        sidebarVisible={sidebarVisible}
      />
      <div className="flex w-full flex-col">
        <Header
          profilePictureUrl={auth.user.photoURL}
          setSidebarVisible={setSidebarVisible}
          sidebarVisible={sidebarVisible}
        />
        <CommandPallete />
        {children}
      </div>
    </div>
  );
}
