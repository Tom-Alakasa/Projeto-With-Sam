import { Butao } from "../../components/Butao";
import { Container } from "../../components/Container";
import { Preset } from "../../components/Preset";

export function Prices() {
  return (
    <Preset>
      <Container>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-12 px-6">
          <main className="max-w-5xl mx-auto flex flex-col items-center">
            <section
              style={{ paddingBottom: "40px", padding: "40px" }}
              className="gap-4 text-center mb-12 flex flex-col items-center"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900">
                Comece grátis, evolua quando precisar
              </h2>
              <p className="text-slate-600 max-w-xl mx-auto text-base">
                Aproveite as ferramentas essenciais sem pagar nada ou libere o
                potencial completo do seu negócio com o plano Premium.
              </p>
            </section>

            {/* Cards de Preços */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch w-full max-w-4xl">
              {/* Plano Gratuito */}
              <div
                style={{ paddingBottom: "40px", padding: "40px" }}
                className=" p-8 justify-center rounded-2xl border border-slate-200 flex flex-col  shadow-sm hover:shadow-md transition-shadow items-center text-center sm:items-start sm:text-left"
              >
                <div className="w-full flex flex-col items-center sm:items-start">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Gratuito
                  </h3>
                  <p className="text-slate-600 text-sm mb-6">
                    Ideal para quem está começando a organizar as vendas e
                    estoque.
                  </p>

                  <div className="mb-6">
                    <span className="text-4xl font-extrabold text-slate-900">
                      R$ 0
                    </span>
                    <span className="text-slate-500 text-sm">
                      {" "}
                      / para sempre
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8 text-sm text-slate-700 w-full flex flex-col items-center sm:items-start">
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>{" "}
                      Cadastro de até 50 produtos
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>{" "}
                      Registro básico de vendas
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>{" "}
                      Controle simples de estoque
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>{" "}
                      Suporte por e-mail
                    </li>
                  </ul>
                </div>

                <button className="w-full py-3 px-4 rounded-xl font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer">
                  Começar Agora
                </button>
              </div>

              {/* Plano Premium */}
              <div
                style={{ paddingBottom: "40px", padding: "40px" }}
                className="bg-white p-8 rounded-2xl border-2 border-blue-600 flex flex-col justify-between shadow-lg relative items-center text-center sm:items-start sm:text-left"
              >
                <span className="absolute -top-3.5 right-1/2 translate-x-1/2 sm:translate-x-0 sm:right-6 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Mais Popular
                </span>

                <div className="w-full flex flex-col items-center sm:items-start">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Premium
                  </h3>
                  <p className="text-slate-600 text-sm mb-6">
                    Para quem deseja automação completa, relatórios avançados e
                    suporte prioritário.
                  </p>

                  <div className="mb-6">
                    <span className="text-4xl font-extrabold text-slate-900">
                      R$ 29,90
                    </span>
                    <span className="text-slate-500 text-sm"> / mês</span>
                  </div>

                  <ul className="space-y-3 mb-8 text-sm text-slate-700 w-full flex flex-col items-center sm:items-start">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600 font-bold">✓</span>{" "}
                      Produtos e vendas ilimitados
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600 font-bold">✓</span>{" "}
                      Relatórios e gráficos financeiros avançados
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600 font-bold">✓</span> Alertas
                      de estoque baixo via WhatsApp
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600 font-bold">✓</span> Leitor
                      de código de barras
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600 font-bold">✓</span> Suporte
                      prioritário via WhatsApp
                    </li>
                  </ul>
                </div>

                <Butao
                  texto="Testar 7 Dias Grátis"
                ></Butao>
              </div>
            </section>
          </main>
        </div>
      </Container>
    </Preset>
  );
}
