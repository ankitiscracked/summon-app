import "../styles/globals.css";
import "@fontsource-variable/figtree";
import { AuthProvider } from "../utils/useAuth";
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
  const getLayout = Component.getLayout;

  return (
    <>
      {getLayout ? (
        getLayout(
          <QueryClientProvider client={queryClient}>
            <Component {...pageProps} />
          </QueryClientProvider>
        )
      ) : (
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <Component {...pageProps} />
          </AuthProvider>
        </QueryClientProvider>
      )}
    </>
  );
}

export default MyApp;
