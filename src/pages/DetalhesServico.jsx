export default function DetalhesServico({
  agendamento,
  onClose = () => {},
  onReagendar = () => {},
}) {
  if (!agendamento) return null;

  const confirmado = agendamento.estado === "Confirmado";

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-detalhes-titulo"
    >
      <div className="bg-white rounded-lg border border-slate-200 shadow-xl w-full max-w-md p-6 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-lg leading-none cursor-pointer bg-transparent border-none"
        >
          &times;
        </button>

        <h3
          id="modal-detalhes-titulo"
          className="text-lg font-bold text-slate-900"
        >
          Detalhes do  serviço
        </h3>
        <p className="text-xs text-slate-400 mt-0.5 mb-3">
          {agendamento.id}
        </p>

        <div className="mb-4">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
              confirmado
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"
            }`}
          >
            {agendamento.estado}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-y-4 gap-x-4 text-xs border-t border-slate-100 pt-4">
          <div>
            <span className="block text-slate-400">Tipo de serviço</span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {agendamento.tipoServico}
            </span>
          </div>

          <div>
            <span className="block text-slate-400">Veículo</span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {agendamento.veiculo}
            </span>
          </div>

          <div>
            <span className="block text-slate-400">Origem</span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {agendamento.origem}
            </span>
          </div>

          <div>
            <span className="block text-slate-400">Destino</span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {agendamento.destino}
            </span>
          </div>

          <div>
            <span className="block text-slate-400">Data</span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {agendamento.dataTexto}
            </span>
          </div>

          <div>
            <span className="block text-slate-400">Hora</span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {agendamento.hora}
            </span>
          </div>

          <div>
            <span className="block text-slate-400">
              O que vamos transportar?
            </span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {agendamento.carga}
            </span>
          </div>

          <div>
            <span className="block text-slate-400">Valor do serviço</span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {agendamento.valor}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-md font-medium"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={() => onReagendar(agendamento)}
            className="btn btn-sm bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-semibold border-none rounded-md"
          >
            Reagendar
          </button>
        </div>
      </div>
    </div>
  );
}