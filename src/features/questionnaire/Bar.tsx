import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import type { SaveStatus } from "../../lib/saveQueue";

const LABEL: Record<SaveStatus, string> = {
  idle: "Saved",
  saving: "Saving…",
  saved: "Saved",
  error: "Not saved yet. Retrying…",
  offline: "Offline. Your answers are kept on this device.",
};

export function Bar({ status, wide, right }: { status?: SaveStatus; wide?: boolean; right?: React.ReactNode }) {
  const { signOut, isAdmin } = useAuth();
  return (
    <header className={`bar${wide ? " wide" : ""}`}>
      <Link className="brand" to={isAdmin ? "/admin" : "/plan"}>The Inner World Project</Link>
      <span className="row">
        {status && (
          <span className={`save${status === "error" || status === "offline" ? " bad" : ""}`} aria-live="polite">{LABEL[status]}</span>
        )}
        {right}
        <button className="lnk" type="button" onClick={() => void signOut()}>Sign out</button>
      </span>
    </header>
  );
}
