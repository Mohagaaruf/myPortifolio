export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
      © {year} Your Name. All rights reserved.
    </footer>
  );
}
