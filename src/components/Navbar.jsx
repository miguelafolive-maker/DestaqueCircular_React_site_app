// src/components/Navbar.jsx
export default function Navbar({
  username = "Username",
  onNavigate = () => {},
  onLogout = () => {},
}) {
  return (
    <header className="navbar bg-[#062c43] text-white border-b-2 border-[#0ea5e9] px-6 py-3 sticky top-0 z-50">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate("area-cliente")}
          className="flex items-center gap-3 bg-transparent border-none cursor-pointer p-0 text-white shrink-0"
        >
          <span className="w-9 h-9 rounded-md bg-white text-[#062c43] flex items-center justify-center font-extrabold text-lg tracking-tighter shadow-sm">
            DC
          </span>
          <span className="font-semibold text-base tracking-wide">
            [ Destaque Circular ]
          </span>
        </button>

        <nav className="flex items-center gap-4 sm:gap-6">
          <span className="hidden sm:inline text-sm text-white">
            Olá, “{username}”
          </span>

          <button
            type="button"
            onClick={() => onNavigate("area-cliente")}
            className="text-sm font-semibold text-[#facc15] hover:underline bg-transparent border-none cursor-pointer p-0"
          >
            Área Cliente
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="btn btn-sm bg-white text-[#062c43] hover:bg-slate-100 border-none rounded-md px-4 sm:px-5 font-medium shadow-none"
          >
            Terminar Sessão
          </button>
        </nav>
      </div>
    </header>
  );
}