function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 text-sm font-semibold shadow-md">
      {children}
    </span>
  );
}

export default Badge;