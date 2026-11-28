import { useMemo, useState } from "react";
import DetalhesServico from "./DetalhesServico";
import ReagendarServico from "./ReagendarServico";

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

export default function Agendamentos({
  onBackToAreaCliente = () => {},
  onNovoAgendamento = () => {},
}) {
  const [lista, setLista] = useState(AGENDAMENTOS_INICIAIS);

  // Filtros
  const [pesquisa, setPesquisa] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [ordenacao, setOrdenacao] = useState("proxima");

  // Estados dos modais
  const [agendamentoDetalhes, setAgendamentoDetalhes] = useState(null);
  const [agendamentoReagendar, setAgendamentoReagendar] = useState(null);

  const proximoAgendamento = useMemo(() => {
    const ordenados = [...lista].sort((a, b) =>
      a.timestamp.localeCompare(b.timestamp)
    );
    return ordenados[0] || null;
  }, [lista]);

  const agendamentosFiltrados = useMemo(() => {
    const termo = pesquisa.trim().toLowerCase();

    return lista
      .filter((item) => {
        const correspondePesquisa =
          !termo ||
          item.id.toLowerCase().includes(termo) ||
          item.origem.toLowerCase().includes(termo) ||
          item.destino.toLowerCase().includes(termo) ||
          item.carga.toLowerCase().includes(termo);

        const correspondeEstado =
          filtroEstado === "todos" || item.estado === filtroEstado;

        const correspondeTipo =
          filtroTipo === "todos" || item.tipoServico === filtroTipo;

        return correspondePesquisa && correspondeEstado && correspondeTipo;
      })
      .sort((a, b) => {
        if (ordenacao === "distante") {
          return b.timestamp.localeCompare(a.timestamp);
        }
        return a.timestamp.localeCompare(b.timestamp);
      });
  }, [lista, pesquisa, filtroEstado, filtroTipo, ordenacao]);

  const handleAbrirReagendar = (item) => {
    setAgendamentoDetalhes(null);
    setAgendamentoReagendar(item);
  };

  const handleConfirmarReagendamento = (dadosAtualizados) => {
    setLista((prev) =>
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
    setAgendamentoReagendar(null);
  };

  const renderBadgeEstado = (estado) => {
    const confirmado = estado === "Confirmado";
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
          confirmado
            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
            : "bg-amber-50 text-amber-700 border border-amber-200"
        }`}
      >
        {estado}
      </span>
    );
  };

  return (
    <section className="w-full max-w-6xl mx-auto py-3 sm:py-5">
      {/* Cabeçalho + Botão Novo agendamento */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-slate-500 mb-2 flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={onBackToAreaCliente}
              className="hover:text-[#062c43] hover:underline cursor-pointer bg-transparent border-none p-0"
            >
              Área Cliente
            </button>
            <span>&gt;</span>
            <span className="text-slate-700 font-medium">Agendamentos</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Agendamentos
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Consulte os seus próximos serviços e gira os seus agendamentos.
          </p>
        </div>

        <button
          type="button"
          onClick={onNovoAgendamento}
          className="btn btn-sm bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-semibold border-none rounded-md px-4 shadow-xs self-start sm:self-auto"
        >
          Novo agendamento
        </button>
      </div>

      {/* Cartão Destaque: PRÓXIMO AGENDAMENTO */}
      {proximoAgendamento && (
        <div className="bg-white rounded-md border border-slate-200 shadow-xs p-4 sm:p-5 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="pr-4 sm:pr-5 border-r border-slate-200 text-center shrink-0 min-w-[78px]">
              <div className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                {proximoAgendamento.dataDestaqueDia}
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                {proximoAgendamento.hora}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                PRÓXIMO AGENDAMENTO
              </span>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                {proximoAgendamento.tipoServico} &middot;{" "}
                {proximoAgendamento.origem} &rarr; {proximoAgendamento.destino}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {proximoAgendamento.id} &middot; {proximoAgendamento.veiculo}{" "}
                &middot; {proximoAgendamento.carga}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            {renderBadgeEstado(proximoAgendamento.estado)}
            <button
              type="button"
              onClick={() => setAgendamentoDetalhes(proximoAgendamento)}
              className="btn btn-xs sm:btn-sm bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-md font-medium px-3.5"
            >
              Ver detalhes
            </button>
          </div>
        </div>
      )}

      {/* Barra de Filtros */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-4 mb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-5">
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Pesquisar
          </label>
          <input
            type="text"
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
            placeholder="Referência ou percurso"
            className="input input-bordered input-sm w-full bg-white border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#062c43] focus:outline-none"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Estado
          </label>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="select select-bordered select-sm w-full bg-white border-slate-200 text-xs text-slate-800 focus:border-[#062c43] focus:outline-none"
          >
            <option value="todos">Todos os estados</option>
            <option value="Confirmado">Confirmado</option>
            <option value="Por confirmar">Por confirmar</option>
          </select>
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Tipo de serviço
          </label>
          <select
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
            className="select select-bordered select-sm w-full bg-white border-slate-200 text-xs text-slate-800 focus:border-[#062c43] focus:outline-none"
          >
            <option value="todos">Todos os serviços</option>
            <option value="Mudança">Mudança</option>
            <option value="Transporte">Transporte</option>
          </select>
        </div>

        <div className="lg:col-span-3">
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Ordenar por
          </label>
          <select
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value)}
            className="select select-bordered select-sm w-full bg-white border-slate-200 text-xs text-slate-800 focus:border-[#062c43] focus:outline-none"
          >
            <option value="proxima">Data mais próxima</option>
            <option value="distante">Data mais distante</option>
          </select>
        </div>
      </div>

      {/* Tabela de Agendamentos */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                <th className="py-3 px-4">Serviço</th>
                <th className="py-3 px-4">Percurso</th>
                <th className="py-3 px-4">Data e hora</th>
                <th className="py-3 px-4">Estado</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {agendamentosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    Nenhum agendamento encontrado com os filtros aplicados.
                  </td>
                </tr>
              ) : (
                agendamentosFiltrados.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">
                        {item.tipoServico}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {item.id}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-800">
                        {item.origem} &rarr; {item.destino}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {item.veiculo} &middot; {item.carga}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-800">
                        {item.dataTexto}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {item.hora}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      {renderBadgeEstado(item.estado)}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setAgendamentoDetalhes(item)}
                          className="btn btn-xs bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-md font-medium px-2.5"
                        >
                          Ver detalhes
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAbrirReagendar(item)}
                          className="btn btn-xs bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-md font-medium px-2.5"
                        >
                          Reagendar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rodapé informativo */}
      <p className="text-[11px] text-slate-400 mt-3">
        {agendamentosFiltrados.length}{" "}
        {agendamentosFiltrados.length === 1 ? "agendamento" : "agendamentos"}{" "}
        &middot; Datas e horas de Portugal Continental.
      </p>

      {/* Componentes de Pop-up */}
      <DetalhesServico
        agendamento={agendamentoDetalhes}
        onClose={() => setAgendamentoDetalhes(null)}
        onReagendar={handleAbrirReagendar}
      />

      <ReagendarServico
        agendamento={agendamentoReagendar}
        onClose={() => setAgendamentoReagendar(null)}
        onConfirm={handleConfirmarReagendamento}
      />
    </section>
  );
}