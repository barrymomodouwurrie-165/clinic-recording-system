import { Navigate } from "react-router-dom";
import { useSession } from "../../store/session";

export default function RequireRole({ roles, children }) {
  const { user } = useSession();
  if (!user) return <Navigate to="/sign-in" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={user.home} replace />;
  return children;
}
