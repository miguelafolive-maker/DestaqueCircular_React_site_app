import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LayoutBase from "./layouts/LayoutBase";

import Login from "./pages/Login";
import AreaCliente from "./pages/AreaCliente";
import SimuladorHome from "./pages/Simulador";
import SimuladorForm from "./pages/SimuladorForm";
import Agendamentos from "./pages/Agendamentos";
import HistoricoServicos from "./pages/HistoricoServicos";

const AGENDAMENTOS_INICIAIS = [
  {
    id: "DC-2026-0145",
    tipoServico: "Mudança",
    veiculo: "Carrinha",
    origem: "Lisboa",
    destino: "Almada",
    carga: "Apartamento T2",
    dataDestaqueDia: "23 NOV.",
    dataTexto: "23 nov. 2026",
    hora: "09:00",
    timestamp: "2026-11-23T09:00:00",
    estado: "Confirmado",
    valor: "A confirmar",
  },
  {
    id: "DC-2026-0151",
    tipoServico: "Transporte",
    veiculo: "Carrinha",
    origem: "Sintra",
    destino: "Lisboa",
    carga: "12 caixas",
    dataDestaqueDia: "26 NOV.",
    dataTexto: "26 nov. 2026",
    hora: "14:30",
    timestamp: "2026-11-26T14:30:00",
    estado: "Confirmado",
    valor: "95,00 €",
  },
  {
    id: "DC-2026-0158",
    tipoServico: "Mudança",
    veiculo: "Camião ligeiro",
    origem: "Sintra",
    destino: "Cascais",
    carga: "Apartamento T3",
    dataDestaqueDia: "02 DEZ.",
    dataTexto: "02 dez. 2026",
    hora: "10:00",
    timestamp: "2026-12-02T10:00:00",
    estado: "Por confirmar",
    valor: "A confirmar",
  },
];

export default function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    id: 1,
    nome: "Utilizador Teste",
    tipo: "user",
  });
  const [agendamentos, setAgendamentos] = useState(AGENDAMENTOS_INICIAIS);

  const handleLogin = (username) => {
    setUser((prev) => ({
      ...prev,
      nome: username || "Utilizador Teste",
    }));
  };

  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  const handleAdicionarAgendamento = (novoAgendamento) => {
    setAgendamentos((prev) => [
      ...prev,
      {
        id: `DC-2026-${String(Math.floor(1000 + Math.random() * 9000))}`,
        estado: "Por confirmar",
        ...novoAgendamento,
      },
    ]);
  };

  const handleAtualizarAgendamento = (dadosAtualizados) => {
    setAgendamentos((prev) =>
      prev.map((item) =>
        item.id === dadosAtualizados.id
          ? {
              ...item,
              ...dadosAtualizados,
              estado: "Por confirmar",
            }
          : item
      )
    );
  };

  return (
    <Routes>
      <Route index element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login onLogin={handleLogin} />} />

      <Route
        element={
          <LayoutBase
            user={user}
            agendamentos={agendamentos}
            onAdicionarAgendamento={handleAdicionarAgendamento}
            onAtualizarAgendamento={handleAtualizarAgendamento}
            onLogout={handleLogout}
          />
        }
      >
        <Route path="/area-cliente" element={<AreaCliente />} />
        <Route path="/simulador" element={<SimuladorHome />} />
        <Route path="/simulador/formulario" element={<SimuladorForm />} />
        <Route path="/agendamentos" element={<Agendamentos />} />
        <Route path="/historico" element={<HistoricoServicos />} />

        <Route path="*" element={<Navigate to="/area-cliente" replace />} />
      </Route>
    </Routes>
  );
}