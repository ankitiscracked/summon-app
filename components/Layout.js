import { useState } from "react";
import { SidebarContext } from "../utils/contexts";
import { useAuth } from "../utils/useAuth";
import CommandPallete from "./command/CommandPallette";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  console.log("sidebar visible:", sidebarVisible);
  const auth = useAuth();
  return (
    <SidebarContext.Provider value={sidebarVisible}>
      <div className="flex justify-start">
        <Sidebar setSidebarVisible={setSidebarVisible} />
        <div className="flex w-full flex-col justify-start">
          <Header
            profilePictureUrl={auth.user.photoURL}
            setSidebarVisible={setSidebarVisible}
          />
          <CommandPallete />
          {children}
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
