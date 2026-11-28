import { useState } from "react";

const ITENS_SIMULADOR = [
  {
    id: "preco-km",
    titulo: "Preço por Km",
    detalhe:
      "O cálculo base considera a distância estimada do percurso entre a origem e o destino, ajustada ao tipo de serviço e veículo selecionado.",
  },
  {
    id: "carga-descarga",
    titulo: "Tempo de Carga / Descarga",
    detalhe:
      "Inclui o tempo estimado para acondicionar e descarregar os volumes, bem como condições de acesso como pisos, elevadores ou distâncias até à viatura.",
  },
  {
    id: "tempo-viagem",
    titulo: "Tempo de Viagem",
    detalhe:
      "Corresponde à duração prevista do trajeto em condições normais de circulação, variando conforme o percurso e o dia/hora pretendidos.",
  },
  {
    id: "objetos-frageis",
    titulo: "Acondicionamento de Objetos Frágeis",
    detalhe:
      "Peças delicadas, vidro, equipamentos eletrónicos ou mobiliário sensível podem exigir proteções reforçadas e cuidados adicionais durante o transporte.",
  },
];

export default function SimuladorHome({ onStart = () => {} }) {
  const [abertoId, setAbertoId] = useState(null);

  const toggleItem = (id) => {
    setAbertoId((atual) => (atual === id ? null : id));
  };

  return (
    <section className="w-full max-w-5xl mx-auto py-4 sm:py-6">
      {/* Cabeçalho */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          Bem vindo ao nosso Simulador!
        </h1>
        <p className="text-sm text-slate-600 mt-1.5">
          Aqui vai poder simular os seus transportes futuros, o valor que lhe é dado é semelhante ao valor real.
        </p>
      </div>

      {/* Layout de 2 Colunas: Acordeão à Esquerda + Cartão Simulador à Direita */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <h3 className="text-base font-bold text-slate-900">F.A.Q. (Perguntas Frequentes)</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-4">
            Antes de começar pode ler a informação adicional para a inserção de dados abaixo &darr;
          </p>
          {/* Lista Expansível (Estilo Acordeão) */}
          <div className="lg:col-span-7 bg-white rounded-md border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-200">
            {ITENS_SIMULADOR.map((item) => {
              const estaAberto = abertoId === item.id;

              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={estaAberto}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900">
                        {item.titulo}
                      </div>
                      {item.subtitulo && (
                        <div className="text-xs text-slate-500 mt-0.5">
                          {item.subtitulo}
                        </div>
                      )}
                    </div>

                    {/* Seta / Chevron */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`w-4 h-4 text-slate-600 shrink-0 transition-transform duration-200 ${
                        estaAberto ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {estaAberto && (
                    <div className="px-5 pb-4 pt-1 text-xs text-slate-600 leading-relaxed bg-slate-50/60">
                      {item.detalhe}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Cartão Lateral: Simulador */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="card bg-white rounded-md border border-slate-200 shadow-xs w-full max-w-sm p-8 text-center flex flex-col items-center">
            <div className="text-slate-900 mb-3" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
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

            <button
              type="button"
              onClick={onStart}
              className="btn btn-sm bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-semibold border-none rounded-md px-6 shadow-xs"
            >
              Começar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}