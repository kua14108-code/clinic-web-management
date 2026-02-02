import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { ButtonLink } from "./ui/ButtonLink";

export function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <nav className="bg-zinc-800 my-3 flex justify-between py-5 px-10 rounded-lg">
      <div>
        <h1 className="text-2xl font-bold text-white">
          <Link to={isAuthenticated ? "/tasks" : "/"}>
            Clinic Web App
          </Link>
        </h1>
        <p className="text-sm text-gray-400">
          Appointment Management System
        </p>
      </div>

      <ul className="flex gap-x-4 items-center">
        {isAuthenticated ? (
          <>
            <li className="text-gray-300">
              Welcome, {user.username}
            </li>

            <li>
              <ButtonLink to="/add-task">
                Add Appointment
              </ButtonLink>
            </li>

            <li>
              <button
                onClick={() => logout()}
                className="text-red-400 hover:text-red-300"
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <ButtonLink to="/login">Login</ButtonLink>
            </li>
            <li>
              <ButtonLink to="/register">Register</ButtonLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
