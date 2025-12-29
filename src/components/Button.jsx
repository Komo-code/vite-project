function Button({ text, onClick, className = "", type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        px-6 py-3
        bg-blue-600 text-white font-semibold
        rounded-lg
        shadow-md
        hover:bg-blue-700
        hover:shadow-lg
        transition duration-300 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
        ${className}
      `}
    >
      {text}
    </button>
  );
}

export default Button;
