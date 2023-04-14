import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useApiQuery, UserPreferenceContext } from "../utils/renderUtils";
import CommandPallete from "./command/CommandPallette";
import Fallback from "./common/Fallback";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [openCommandPallette, setOpenCommandPallette] = useState(false);

  const { data } = useApiQuery<Record<string, unknown>>(
    "userPreferences",
    "/user/preferences"
  );

  return (
    <UserPreferenceContext.Provider value={data}>
      <div className="flex justify-start">
        <ErrorBoundary FallbackComponent={Fallback}>
          <Sidebar />
        </ErrorBoundary>

        <div className="flex w-full flex-col justify-start">
          <ErrorBoundary FallbackComponent={Fallback}>
            <Header setOpenCommandPallette={setOpenCommandPallette} />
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
    </UserPreferenceContext.Provider>
  );
}
