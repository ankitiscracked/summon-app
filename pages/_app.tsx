import "../styles/globals.css";
import "@fontsource-variable/figtree";
import { ProvideAuth } from "../utils/useAuth";
import { QueryClient, QueryClientProvider } from "react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 120000,
      refetchInterval: 300000,
    },
  },
});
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
