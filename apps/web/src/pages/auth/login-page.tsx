import { Link } from "react-router";

export function LoginPage() {
  return (
    <div className="space-y-4 text-center">
      <h2 className="text-xl font-semibold">Login</h2>

      <p>
        Don't have an account?{" "}
        <Link to="/register" className="text-primary underline">
          Register
        </Link>
      </p>
    </div>
  );
}
