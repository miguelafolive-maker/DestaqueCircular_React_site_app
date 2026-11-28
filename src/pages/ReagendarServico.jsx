import { useState } from "react";

const MESES_PT = [
  "jan.",
  "fev.",
  "mar.",
  "abr.",
  "mai.",
  "jun.",
  "jul.",
  "ago.",
  "set.",
  "out.",
  "nov.",
  "dez.",
];

export default function ReagendarServico({
  agendamento,
  onClose = () => {},
  onConfirm = () => {},
}) {
  const [novoDia, setNovoDia] = useState("");
  const [novoMes, setNovoMes] = useState("");
  const [novoAno, setNovoAno] = useState("");
  const [novaHora, setNovaHora] = useState("");
  const [erro, setErro] = useState("");

  if (!agendamento) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    if (!novoDia || !novoMes || !novoAno || !novaHora) {
      setErro("Preencha a nova data (dd/mm/aaaa) e selecione a hora.");
      return;
    }

    const diaNum = Number(novoDia);
    const mesNum = Number(novoMes);
    const anoNum = Number(novoAno);

    if (
      diaNum < 1 ||
      diaNum > 31 ||
      mesNum < 1 ||
      mesNum > 12 ||
      String(novoAno).length !== 4
    ) {
      setErro("Indique uma data válida.");
      return;
    }

    const diaPad = String(diaNum).padStart(2, "0");
    const mesPad = String(mesNum).padStart(2, "0");
    const mesAbrev = MESES_PT[mesNum - 1] || "nov.";

    onConfirm({
      id: agendamento.id,
      dataTexto: `${diaPad} ${mesAbrev} ${anoNum}`,
      dataDestaqueDia: `${diaPad} ${mesAbrev.replace(".", "").toUpperCase()}.`,
      hora: novaHora,
      timestamp: `${anoNum}-${mesPad}-${diaPad}T${novaHora}:00`,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-reagendar-titulo"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg border border-slate-200 shadow-xl w-full max-w-md p-6 relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-lg leading-none cursor-pointer bg-transparent border-none"
        >
          &times;
        </button>

        <h3
          id="modal-reagendar-titulo"
          className="text-lg font-bold text-slate-900"
        >
          Reagendar serviço
        </h3>
        <p className="text-xs text-slate-500 mt-0.5 mb-4">
          Escolha uma nova data e hora para o seu serviço.
        </p>

        {/* Cartão resumo atual */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-md p-3.5 mb-4 text-xs">
          <span className="block text-[11px] text-slate-400 mb-2">
            {agendamento.id}
          </span>

          <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
            <div>
              <span className="block text-[11px] text-slate-400">Origem</span>
              <span className="font-semibold text-slate-900">
                {agendamento.origem}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-400">Destino</span>
              <span className="font-semibold text-slate-900">
                {agendamento.destino}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-400">
                Data atual
              </span>
              <span className="font-semibold text-slate-900">
                {agendamento.dataTexto}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-400">
                Hora atual
              </span>
              <span className="font-semibold text-slate-900">
                {agendamento.hora}
              </span>
            </div>
          </div>
        </div>

        {erro && (
          <div className="alert alert-error text-xs py-2 px-3 mb-3 rounded-md">
            {erro}
          </div>
        )}

        {/* Nova data e Nova hora */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-3">
          <div className="sm:col-span-7">
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Nova data
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                value={novoDia}
                onChange={(e) => setNovoDia(e.target.value)}
                placeholder="dd"
                className="input input-bordered input-sm w-full bg-white border-slate-200 text-center text-xs focus:border-[#062c43] focus:outline-none"
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                value={novoMes}
                onChange={(e) => setNovoMes(e.target.value)}
                placeholder="mm"
                className="input input-bordered input-sm w-full bg-white border-slate-200 text-center text-xs focus:border-[#062c43] focus:outline-none"
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={novoAno}
                onChange={(e) => setNovoAno(e.target.value)}
                placeholder="aaaa"
                className="input input-bordered input-sm w-full bg-white border-slate-200 text-center text-xs focus:border-[#062c43] focus:outline-none"
              />
            </div>
          </div>

          <div className="sm:col-span-5">
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Nova hora
            </label>
            <select
              value={novaHora}
              onChange={(e) => setNovaHora(e.target.value)}
              className="select select-bordered select-sm w-full bg-white border-slate-200 text-xs focus:border-[#062c43] focus:outline-none"
            >
              <option value="">Selecione a hora</option>
              <option value="09:00">09:00</option>
              <option value="10:30">10:30</option>
              <option value="14:00">14:00</option>
              <option value="15:30">15:30</option>
              <option value="17:00">17:00</option>
            </select>
          </div>
        </div>

        <p className="text-[11px] text-slate-400 mb-5">
          O reagendamento está sujeito à confirmação da disponibilidade.
        </p>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-md font-medium"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-sm bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-semibold border-none rounded-md"
          >
            Confirmar reagendamento
          </button>
        </div>
      </form>
    </div>
  );
}