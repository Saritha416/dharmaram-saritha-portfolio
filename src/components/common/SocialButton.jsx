function SocialButton({
  href,
  icon,
  text,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl"
    >
      <span className="text-blue-600 text-xl">
        {icon}
      </span>

      <span className="font-medium text-slate-700">
        {text}
      </span>
    </a>
  );
}

export default SocialButton;