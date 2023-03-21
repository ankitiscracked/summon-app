import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { SidebarContext } from "../utils/contexts";
import CommandPallete from "./command/CommandPallette";
import Fallback from "./common/Fallback";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [openCommandPallette, setOpenCommandPallette] = useState(false);
  return (
    <SidebarContext.Provider value={sidebarVisible}>
      <div className="flex justify-start">
        <ErrorBoundary FallbackComponent={Fallback}>
          <Sidebar setSidebarVisible={setSidebarVisible} />
        </ErrorBoundary>

        <div className="flex w-full flex-col justify-start">
          <ErrorBoundary FallbackComponent={Fallback}>
            <Header
              setSidebarVisible={setSidebarVisible}
              setOpenCommandPallette={setOpenCommandPallette}
            />
          </ErrorBoundary>

          <ErrorBoundary FallbackComponent={Fallback}>
            <CommandPallete
              openCommandPallette={openCommandPallette}
              setOpenCommandPallette={setOpenCommandPallette}
            />
          </ErrorBoundary>

          {children}
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
