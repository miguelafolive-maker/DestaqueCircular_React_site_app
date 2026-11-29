import { useMemo, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import DetalhesServico from "./DetalhesServico";

const HISTORICO_INICIAL = [
  {
    id: "DC-2026-0112",
    tipoServico: "Mudança",
    veiculo: "Camião ligeiro",
    origem: "Porto",
    destino: "Viana do Castelo",
    carga: "Apartamento T2",
    dataTexto: "14 out. 2026",
    hora: "09:30",
    timestamp: "2026-10-14T09:30:00",
    estado: "Concluído",
    valor: "240,00 €",
  },
  {
    id: "DC-2026-0098",
    tipoServico: "Transporte",
    veiculo: "Carrinha",
    origem: "Braga",
    destino: "Porto",
    carga: "2 paletes",
    dataTexto: "28 set. 2026",
    hora: "15:00",
    timestamp: "2026-09-28T15:00:00",
    estado: "Concluído",
    valor: "110,00 €",
  },
  {
    id: "DC-2026-0084",
    tipoServico: "Mudança",
    veiculo: "Carrinha",
    origem: "Lisboa",
    destino: "Setúbal",
    carga: "Apartamento T1",
    dataTexto: "10 ago. 2026",
    hora: "10:00",
    timestamp: "2026-08-10T10:00:00",
    estado: "Cancelado",
    valor: "0,00 €",
  },
];

export default function HistoricoServicos({
  onBackToAreaCliente: onBackProp,
  onRepetirServico: onRepetirProp,
}) {
  const outlet = useOutletContext() || {};
  const navigate = useNavigate();

  const onBackToAreaCliente =
    onBackProp ?? (() => outlet.onNavigate?.("area-cliente"));

  const onRepetirServico =
    onRepetirProp ??
    ((item) =>
      navigate("/simulador/formulario", {
        state: { servicoRepetir: item },
      }));

  const [pesquisa, setPesquisa] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [ordenacao, setOrdenacao] = useState("recente");
  const [servicoDetalhes, setServicoDetalhes] = useState(null);

  const servicosFiltrados = useMemo(() => {
    const termo = pesquisa.trim().toLowerCase();

    return HISTORICO_INICIAL.filter((item) => {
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
    }).sort((a, b) => {
      if (ordenacao === "antigo") {
        return a.timestamp.localeCompare(b.timestamp);
      }
      return b.timestamp.localeCompare(a.timestamp);
    });
  }, [pesquisa, filtroEstado, filtroTipo, ordenacao]);

  const totalConcluidos = useMemo(
    () => HISTORICO_INICIAL.filter((s) => s.estado === "Concluído").length,
    []
  );

  const renderBadgeEstado = (estado) => {
    const concluido = estado === "Concluído";
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
          concluido
            ? "bg-slate-100 text-slate-700 border border-slate-200"
            : "bg-rose-50 text-rose-700 border border-rose-200"
        }`}
      >
        {estado}
      </span>
    );
  };

  return (
    <section className="w-full max-w-6xl mx-auto py-3 sm:py-5">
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
            <span className="text-slate-700 font-medium">
              Histórico de Serviços
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Histórico de Serviços
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Consulte todos os transportes e mudanças já realizados.
          </p>
        </div>

        <div className="bg-white rounded-md border border-slate-200 shadow-xs px-4 py-2.5 flex items-center gap-4 text-xs self-start sm:self-auto">
          <div>
            <span className="block text-[11px] text-slate-400">
              Serviços concluídos
            </span>
            <span className="font-bold text-slate-900 text-sm">
              {totalConcluidos}
            </span>
          </div>
          <div className="h-7 w-px bg-slate-200" />
          <div>
            <span className="block text-[11px] text-slate-400">
              Total registado
            </span>
            <span className="font-bold text-slate-900 text-sm">
              {HISTORICO_INICIAL.length}
            </span>
          </div>
        </div>
      </div>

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
            <option value="Concluído">Concluído</option>
            <option value="Cancelado">Cancelado</option>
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
            <option value="recente">Mais recente</option>
            <option value="antigo">Mais antigo</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-md border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                <th className="py-3 px-4">Serviço</th>
                <th className="py-3 px-4">Percurso</th>
                <th className="py-3 px-4">Data e hora</th>
                <th className="py-3 px-4">Valor</th>
                <th className="py-3 px-4">Estado</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {servicosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    Nenhum serviço encontrado com os filtros aplicados.
                  </td>
                </tr>
              ) : (
                servicosFiltrados.map((item) => (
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

                    <td className="py-3.5 px-4 font-semibold text-slate-800">
                      {item.valor}
                    </td>

                    <td className="py-3.5 px-4">
                      {renderBadgeEstado(item.estado)}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setServicoDetalhes(item)}
                          className="btn btn-xs bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-md font-medium px-2.5"
                        >
                          Ver detalhes
                        </button>
                        <button
                          type="button"
                          onClick={() => onRepetirServico(item)}
                          className="btn btn-xs bg-[#062c43] hover:bg-[#093d5c] text-white border-none rounded-md font-medium px-2.5"
                        >
                          Nova simulação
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

      <p className="text-[11px] text-slate-400 mt-3">
        {servicosFiltrados.length}{" "}
        {servicosFiltrados.length === 1
          ? "serviço no histórico"
          : "serviços no histórico"}{" "}
        &middot; Datas e horas de Portugal Continental.
      </p>

      <DetalhesServico
        agendamento={servicoDetalhes}
        onClose={() => setServicoDetalhes(null)}
        onReagendar={() => {
          const item = servicoDetalhes;
          setServicoDetalhes(null);
          onRepetirServico(item);
        }}
      />
    </section>
  );
}