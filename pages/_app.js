import "../styles/globals.css";
import "@fontsource/inter";
import { ProvideAuth } from "../utils/useAuth";

function MyApp({ Component, pageProps }) {
  return (
    <ProvideAuth>
      <Component {...pageProps} />
    </ProvideAuth>
  );
}

export default MyApp;
