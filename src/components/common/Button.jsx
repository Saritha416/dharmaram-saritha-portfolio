function Button({
  children,
  href,
  variant = "primary",
}) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-8 py-4 font-semibold transition-all duration-300 hover:-translate-y-1";

  const styles = {
    primary:
      "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg hover:shadow-2xl hover:from-blue-700 hover:to-cyan-600",

    secondary:
      "bg-white/80 backdrop-blur-md border border-slate-200 text-slate-700 shadow-md hover:bg-white hover:shadow-xl",
  };

  if (href) {
    return (
      <a href={href} className={`${base} ${styles[variant]}`}>
        {children}
      </a>
    );
  }

  return (
    <button className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}

export default Button;