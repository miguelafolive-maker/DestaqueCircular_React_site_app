import { useState } from "react";
import { useLocation, useOutletContext } from "react-router-dom";

const TIPOS_SERVICO = [
  "Mudança",
  "Transporte de mercadorias",
  "Recolha / Entrega",
];
const TIPOS_VEICULO = ["Carrinha", "Camião ligeiro", "Camião pesado"];

export default function SimuladorForm({
  onBackToAreaCliente: onBackProp,
  onAgendar: onAgendarProp,
}) {
  const outlet = useOutletContext() || {};
  const location = useLocation();
  const servicoBase = location.state?.servicoRepetir || {};

  const onBackToAreaCliente =
    onBackProp ?? (() => outlet.onNavigate?.("area-cliente"));

  const onAgendar =
    onAgendarProp ??
    ((dadosSimulacao) => {
      outlet.onAdicionarAgendamento?.(dadosSimulacao);
      outlet.onNavigate?.("agendamentos");
    });

  const [formData, setFormData] = useState({
    tipoServico: TIPOS_SERVICO.includes(servicoBase.tipoServico)
      ? servicoBase.tipoServico
      : "Mudança",
    tipoVeiculo: TIPOS_VEICULO.includes(servicoBase.veiculo)
      ? servicoBase.veiculo
      : "Carrinha",
    origem: servicoBase.origem || "",
    destino: servicoBase.destino || "",
    dia: "",
    mes: "",
    ano: "",
    cargaDescricao: servicoBase.carga || "",
  });

  const [simulacao, setSimulacao] = useState({
    calculada: false,
    distanciaKm: "",
    duracao: "",
    precoEstimado: "",
  });

  const handleChange = (campo) => (e) => {
    setFormData((prev) => ({ ...prev, [campo]: e.target.value }));
  };

  const handleSimular = (e) => {
    e.preventDefault();

    // Estimativa base provisória até ligares o cálculo real / mapa / backend
    const baseKm = formData.origem && formData.destino ? 42 : 18;
    const multiplicadorVeiculo =
      formData.tipoVeiculo === "Camião pesado"
        ? 1.6
        : formData.tipoVeiculo === "Camião ligeiro"
        ? 1.25
        : 1;

    const preco = (25 + baseKm * 1.15 * multiplicadorVeiculo).toFixed(2);
    const minutosTotais = Math.round(baseKm * 1.35 + 25);
    const horas = String(Math.floor(minutosTotais / 60)).padStart(2, "0");
    const mins = String(minutosTotais % 60).padStart(2, "0");

    setSimulacao({
      calculada: true,
      distanciaKm: `${baseKm} km`,
      duracao: `${horas}:${mins}`,
      precoEstimado: `${preco} €`,
    });
  };

  return (
    <section className="w-full max-w-6xl mx-auto py-3 sm:py-5">
      {/* Breadcrumb + Título */}
      <div className="mb-6">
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
          <span className="text-slate-700 font-medium">Simulador</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          Simulador
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Indique o percurso e veja a simulação do serviço.
        </p>
      </div>

      {/* Layout de 2 Colunas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coluna Esquerda: Dados do serviço */}
        <form
          onSubmit={handleSimular}
          className="lg:col-span-6 bg-white rounded-md border border-slate-200 shadow-xs p-5 sm:p-6 flex flex-col gap-4"
        >
          <h2 className="text-base font-bold text-slate-900">
            Dados do serviço
          </h2>

          {/* Tipo de serviço */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tipo de serviço
            </label>
            <select
              value={formData.tipoServico}
              onChange={handleChange("tipoServico")}
              className="select select-bordered select-sm w-full bg-white border-slate-200 text-slate-800 focus:border-[#062c43] focus:outline-none"
            >
              {TIPOS_SERVICO.map((servico) => (
                <option key={servico} value={servico}>
                  {servico}
                </option>
              ))}
            </select>
          </div>

          {/* Tipo de veículo */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tipo de veículo
            </label>
            <select
              value={formData.tipoVeiculo}
              onChange={handleChange("tipoVeiculo")}
              className="select select-bordered select-sm w-full bg-white border-slate-200 text-slate-800 focus:border-[#062c43] focus:outline-none"
            >
              {TIPOS_VEICULO.map((veiculo) => (
                <option key={veiculo} value={veiculo}>
                  {veiculo}
                </option>
              ))}
            </select>
          </div>

          {/* Origem e Destino */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-6">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Origem
              </label>
              <input
                type="text"
                value={formData.origem}
                onChange={handleChange("origem")}
                placeholder="Local de partida"
                className="input input-bordered input-sm w-full bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-[#062c43] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-6">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Destino
              </label>
              <input
                type="text"
                value={formData.destino}
                onChange={handleChange("destino")}
                placeholder="Local de chegada"
                className="input input-bordered input-sm w-full bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-[#062c43] focus:outline-none"
              />
            </div>
          </div>

          {/* Data (dd / mm / aaaa) */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Data
            </label>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                value={formData.dia}
                onChange={handleChange("dia")}
                placeholder="dd"
                className="input input-bordered input-sm w-full bg-white border-slate-200 text-center text-slate-800 placeholder:text-slate-400 focus:border-[#062c43] focus:outline-none"
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                value={formData.mes}
                onChange={handleChange("mes")}
                placeholder="mm"
                className="input input-bordered input-sm w-full bg-white border-slate-200 text-center text-slate-800 placeholder:text-slate-400 focus:border-[#062c43] focus:outline-none"
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={formData.ano}
                onChange={handleChange("ano")}
                placeholder="aaaa"
                className="input input-bordered input-sm w-full bg-white border-slate-200 text-center text-slate-800 placeholder:text-slate-400 focus:border-[#062c43] focus:outline-none"
              />
            </div>
          </div>

          {/* O que vamos transportar? */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              O que vamos transportar?
            </label>
            <input
              type="text"
              value={formData.cargaDescricao}
              onChange={handleChange("cargaDescricao")}
              placeholder="Ex: casa T2, 2 paletes, 15 caixas"
              className="input input-bordered input-sm w-full bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-[#062c43] focus:outline-none"
            />
          </div>

          {/* Botão Simular */}
          <button
            type="submit"
            className="btn btn-sm bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-semibold border-none rounded-md w-full mt-2 shadow-xs"
          >
            Simular
          </button>
        </form>

        {/* Coluna Direita: Resultado da simulação */}
        <div className="lg:col-span-6 bg-white rounded-md border border-slate-200 shadow-xs p-5 sm:p-6 flex flex-col gap-4">
          <h2 className="text-base font-bold text-slate-900">
            Resultado da simulação
          </h2>

          <div className="relative h-44 rounded-md border border-slate-200 overflow-hidden bg-slate-100 flex items-end p-3">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #e2e8f0, #e2e8f0 10px, #f8fafc 10px, #f8fafc 20px)",
              }}
            />
            <span className="relative z-10 inline-block bg-[#062c43] text-white text-[11px] font-medium px-2.5 py-1 rounded-sm">
              [Mapa do percurso]
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Distância
              </label>
              <input
                type="text"
                readOnly
                value={simulacao.distanciaKm}
                placeholder="[km]"
                className="input input-bordered input-sm w-full bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Duração
              </label>
              <input
                type="text"
                readOnly
                value={simulacao.duracao}
                placeholder="[h:min]"
                className="input input-bordered input-sm w-full bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preço estimado
              </label>
              <input
                type="text"
                readOnly
                value={simulacao.precoEstimado}
                placeholder="[€]"
                className="input input-bordered input-sm w-full bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            disabled={!simulacao.calculada}
            onClick={() => onAgendar({ ...formData, ...simulacao })}
            className={`btn btn-sm w-full mt-1 rounded-md border-none font-medium ${
              simulacao.calculada
                ? "bg-[#062c43] hover:bg-[#093d5c] text-white cursor-pointer"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            Agendar este serviço
          </button>
        </div>
      </div>
    </section>
  );
}