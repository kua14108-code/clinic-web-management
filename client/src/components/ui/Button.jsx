export function Button({ children, type = "submit", onClick, className = "" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-md mt-4 ${className}`}
    >
      {children}
    </button>
  );
}
