import { Link } from "react-router";

export function RegisterPage() {
  return (
    <div className="space-y-4 text-center">
      <h2 className="text-xl font-semibold">Register</h2>

      <p>
        Already have an account?{" "}
        <Link to="/login" className="text-primary underline">
          Login
        </Link>
      </p>
    </div>
  );
}
