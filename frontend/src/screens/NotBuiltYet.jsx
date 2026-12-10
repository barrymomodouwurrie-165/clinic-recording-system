import { Link } from "react-router-dom";

export default function NotBuiltYet() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-page p-8 text-center">
      <h1 className="m-0 text-[30px] font-bold">This screen is not built yet</h1>
      <Link to="/reception" className="text-lg font-semibold text-teal">
        Back to Reception — Home
      </Link>
    </div>
  );
}
