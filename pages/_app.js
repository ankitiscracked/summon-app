import "../styles/globals.css";
import "@fontsource/inter";
import { ProvideAuth } from "../utils/useAuth";
import { QueryClient, QueryClientProvider } from "react-query";

const queryClient = new QueryClient();
function MyApp({ Component, pageProps }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ProvideAuth>
        <Component {...pageProps} />
      </ProvideAuth>
    </QueryClientProvider>
  );
}

export default MyApp;
