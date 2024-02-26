import "../styles/globals.css";
import "@fontsource-variable/figtree";
import { AuthProvider } from "../utils/useAuth";
import { QueryClient, QueryClientProvider } from "react-query";
import localfont from "@next/font/local";

const gambarino = localfont({
  src: "../public/Gambarino-Regular.woff2",
  variable: "--font-gambarino",
});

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
            <main className={`${gambarino.variable}`}>
              <Component {...pageProps} />
            </main>
          </QueryClientProvider>
        )
      ) : (
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <main className={`${gambarino.variable}`}>
              <Component {...pageProps} />
            </main>
          </AuthProvider>
        </QueryClientProvider>
      )}
    </>
  );
}

export default MyApp;
