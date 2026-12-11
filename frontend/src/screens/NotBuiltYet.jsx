import { Link, useLocation } from "react-router-dom";
import { useSession } from "../store/session";

export default function NotBuiltYet() {
  const { user } = useSession();
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-page p-8 text-center">
      <h1 className="m-0 text-[30px] font-bold">This screen is not built yet</h1>
      {user.home !== pathname && (
        <Link to={user.home} className="text-lg font-semibold text-teal">
          Back to Home
        </Link>
      )}
    </div>
  );
}
