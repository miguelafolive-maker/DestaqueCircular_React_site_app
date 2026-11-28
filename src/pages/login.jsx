import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin = () => {} }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    // Extrai o nome antes do "@" (ex: "miguel@ipvc.pt" -> "miguel") e entra na app
    const username = email.split('@')[0] || 'Username';
    onLogin(username);
    navigate('/area-cliente');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Coluna Esquerda: Azul-Escuro (#062c43), Logo, Título e Imagem */}
      <div className="bg-[#062c43] text-white flex flex-col justify-between p-8 sm:p-12 lg:p-16">
        <div className="max-w-lg mx-auto w-full my-auto flex flex-col gap-10">
          {/* Logótipo */}
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-md bg-white text-[#062c43] flex items-center justify-center font-extrabold text-xl tracking-tighter shadow-sm">
              DC
            </span>
            <span className="font-semibold text-base tracking-wide">
              [ Destaque Circular ]
            </span>
          </div>

          {/* Título Principal */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight">
            Simule, agende as suas mudanças e transportes.
          </h1>

          {/* Imagem do Veículo / Frota */}
          <div className="overflow-hidden rounded-sm shadow-lg">
            <img
              src="/images/autocarro.jpg"
              alt="Frota Destaque Circular"
              className="w-full h-56 sm:h-64 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Coluna Direita: Fundo Claro + Cartão de Login */}
      <div className="bg-[#f4f5f7] flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-[380px] bg-white rounded-md shadow-sm border border-slate-100 p-8 sm:p-9">
          <h2 className="text-2xl font-bold text-slate-900">Entrar</h2>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            Aceda à sua Área Cliente
          </p>

          {error && (
            <div className="alert alert-error text-xs py-2 px-3 mb-4 rounded-md">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Exemplo@yourDomain.com"
                className="input input-bordered w-full bg-white border-slate-200 text-sm focus:border-[#062c43] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="input input-bordered w-full bg-white border-slate-200 text-sm focus:border-[#062c43] focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="btn bg-[#062c43] hover:bg-[#093d5c] text-white border-none rounded-md w-full mt-2 font-medium normal-case"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}