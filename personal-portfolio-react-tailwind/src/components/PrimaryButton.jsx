export default function PrimaryButton({ children, href }) {
  const commonClasses =
    "inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-600 transition";
  if (href) {
    return (
      <a href={href} className={commonClasses}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={commonClasses}>
      {children}
    </button>
  );
}
