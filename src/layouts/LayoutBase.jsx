import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

const ROTAS_POR_CHAVE = {
  "area-cliente": "/area-cliente",
  "simulador-home": "/simulador",
  "simulador-form": "/simulador/formulario",
  "agendamentos": "/agendamentos",
  "historico": "/historico",
};

export default function LayoutBase({
  user,
  agendamentos,
  onAdicionarAgendamento,
  onAtualizarAgendamento,
  onLogout,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const onNavigate = (destino) => {
    const rota = ROTAS_POR_CHAVE[destino] || destino;
    navigate(rota);
  };

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-slate-800">
      <Navbar
        username={user?.nome || "Username"}
        rotaAtual={location.pathname}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Outlet
          context={{
            user,
            agendamentos,
            onAdicionarAgendamento,
            onAtualizarAgendamento,
            onNavigate,
          }}
        />
      </main>
    </div>
  );
}