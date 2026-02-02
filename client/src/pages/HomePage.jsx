import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="min-h-screen flex justify-center items-center bg-zinc-900">
      <div className="max-w-3xl bg-zinc-800 p-10 rounded-xl text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Clinic Web App
        </h1>

        <h2 className="text-xl text-sky-400 mb-6">
          Appointment Management System
        </h2>

        <p className="text-gray-300 mb-8 leading-relaxed">
          This web application allows clinics to manage patient appointments
          efficiently. Users can register, log in securely, and create, update,
          or delete appointments through a clean and intuitive interface.
          <br /><br />
          The system is built as a full-stack MERN application using
          MongoDB, Express, React, and Node.js.
        </p>

        <Link
          to="/register"
          className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-md font-medium inline-block"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
