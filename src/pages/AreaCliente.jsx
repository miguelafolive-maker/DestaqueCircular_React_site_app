import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import DetalhesServico from "./DetalhesServico";

export default function AreaCliente({
  username: usernameProp,
  onNavigate: onNavigateProp,
}) {
  const outlet = useOutletContext() || {};
  const username = usernameProp ?? outlet.user?.nome ?? "username";
  const onNavigate = onNavigateProp ?? outlet.onNavigate ?? (() => {});
  const agendamentos = outlet.agendamentos || [];
  const onAtualizarAgendamento = outlet.onAtualizarAgendamento || (() => {});

  const [detalhesAberto, setDetalhesAberto] = useState(null);

  const proximoAgendamento = useMemo(() => {
    if (!agendamentos.length) return null;
    const ordenados = [...agendamentos].sort((a, b) =>
      a.timestamp.localeCompare(b.timestamp)
    );
    return ordenados[0];
  }, [agendamentos]);

  return (
    <section className="w-full max-w-5xl mx-auto py-4 sm:py-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-7">
        Olá, “{username}”
      </h1>

      {proximoAgendamento && (
        <div className="bg-white rounded-md border border-slate-200 shadow-xs px-5 py-4 mb-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <span className="mt-0.5 sm:mt-0 text-slate-700 shrink-0" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="7.5" cy="15.5" r="5.5" />
                <path d="m21 2-9.6 9.6" />
                <path d="m15.5 7.5 3 3L22 7l-3-3" />
              </svg>
            </span>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">
                Próximo Agendamento
              </p>
              <p className="text-xs text-slate-500 truncate sm:whitespace-normal mt-0.5">
                {proximoAgendamento.tipoServico} ({proximoAgendamento.carga}) -{" "}
                {proximoAgendamento.origem} &rarr; {proximoAgendamento.destino} -{" "}
                {proximoAgendamento.dataTexto} às {proximoAgendamento.hora}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDetalhesAberto(proximoAgendamento)}
            className="btn btn-sm bg-[#062c43] hover:bg-[#093d5c] text-white border-none rounded-md px-4 font-medium shrink-0 self-end sm:self-auto"
          >
            Ver Detalhes
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="card bg-white rounded-md border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="text-slate-800 mb-3" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="2" x2="12" y2="22" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>

            <h2 className="text-lg font-bold text-slate-900 mb-2">
              Simulador
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed mb-6">
              Simule o seu próximo transporte com o nosso próprio simulador para ter um preço semelhante ao real.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigate("simulador-home")}
              className="btn btn-sm bg-[#062c43] hover:bg-[#093d5c] text-white border-none rounded-md px-5 font-medium"
            >
              Simular
            </button>
          </div>
        </article>

        <article className="card bg-white rounded-md border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="text-slate-800 mb-3" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>

            <h2 className="text-lg font-bold text-slate-900 mb-2">
              Agendamentos
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed mb-6">
              Consulte todos os seus serviços agendados
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigate("agendamentos")}
              className="btn btn-sm bg-[#062c43] hover:bg-[#093d5c] text-white border-none rounded-md px-5 font-medium"
            >
              Consultar
            </button>
          </div>
        </article>

        <article className="card bg-white rounded-md border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="text-slate-800 mb-3" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
              </svg>
            </div>

            <h2 className="text-lg font-bold text-slate-900 mb-2">
              Histórico de Serviços
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed mb-6">
              Consulte todos os seus serviços passados
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigate("historico")}
              className="btn btn-sm bg-[#062c43] hover:bg-[#093d5c] text-white border-none rounded-md px-5 font-medium"
            >
              Histórico
            </button>
          </div>
        </article>
      </div>

      <DetalhesServico
        agendamento={detalhesAberto}
        onClose={() => setDetalhesAberto(null)}
        onReagendar={(item) => {
          setDetalhesAberto(null);
          onNavigate("agendamentos");
        }}
      />
    </section>
  );
}