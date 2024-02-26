import { useRouter } from "next/router";
import { useAuth } from "../../utils/useAuth";

export default function ProtectedPage({ children }) {
  const { currentUser } = useAuth();
  const router = useRouter();

  // Redirect to login if user is not authenticated
  if (!currentUser) {
    router.push("/");
    return null;
  }

  return <>{children}</>;
}
