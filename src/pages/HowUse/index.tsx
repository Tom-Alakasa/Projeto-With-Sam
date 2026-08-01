import { FaCartArrowDown, FaShoppingCart } from "react-icons/fa";
import { Butao } from "../../components/Butao";
import Card from "../../components/Card";
import { Container } from "../../components/Container";
import { Preset } from "../../components/Preset";
import { BiSupport } from "react-icons/bi";
import { BsGraphUpArrow } from "react-icons/bs";

export function HowUse() {
  return (
    <Preset>
      <Container>
        <div
          style={{
            padding: "25px",
            backgroundColor: "var(--background)",
            color: "var(--text)",
          }}
          className="  text-slate-900 font-sans rounded-2xl"
        >
          <main className="max-w-6xl mx-auto px-6">
            <section className="text-center mb-20">
              <h2
                style={{ marginBottom: "10px" }}
                className="text-3xl md:text-4xl font-extrabold mb-3"
              >
                Como usar o Axiom
              </h2>
              <p
                style={{ marginBottom: "25px" }}
                className=" max-w-2xl mx-auto text-base"
              >
                Aprenda a cadastrar produtos, registrar vendas, controlar o
                estoque e analisar relatórios financeiros de forma simples e
                rápida.
              </p>
            </section>

            <section
              style={{
                marginBottom: "40px",
                backgroundColor: "var(--background)",
                color: "var(--text)",
              }}
              className=""
            >
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                {" "}
                <Card
                  description="Adicione itens ao seu catálogo definindo preço de custo,preço de venda e estoque"
                  title="Cadastre seus produtos"
                  icon={<FaCartArrowDown />}
                ></Card>
                <Card
                  description="Acesse a tela do caixa, selecione os produtos do cliente,
                    escolha a forma de pagamento e finalize."
                  title="Realize Vendas (PDV)"
                  icon={<FaShoppingCart />}
                ></Card>
                <Card
                  description="Consulte o painel para monitorar o faturamento
                    diário, mais vendidos e margem de lucro."
                  title="Acompanhe os Resultados"
                  icon={<BsGraphUpArrow />}
                ></Card>
              </div>
            </section>

            {/* Módulos em Destaque */}
            <section
              style={{
                padding: "15px",
                backgroundColor: "var(--background)",
                color: "var(--text)",
              }}
              className="gap-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center"
            >
              <h3 className="text-2xl font-bold mb-6">
                Atalhos e Funções Principais
              </h3>

              <div
                style={{ padding: "15px" }}
                className="space-y-4 flex flex-col gap-5 "
              >
                <div
                  style={{ color: "var(--text)" }}
                  className="p-4 rounded-xlflex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div>
                    <span
                      style={{ color: "var(--text)" }}
                      className="font-semibold block text-base text-slate-800"
                    >
                      📦 Controle de Estoque
                    </span>
                    <span
                      style={{ color: "var(--text)" }}
                      className="text-sm text-slate-600"
                    >
                      Receba alertas automáticos quando um item atingir a
                      quantidade mínima.
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xlflex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span
                      style={{ color: "var(--text)" }}
                      className="font-semibold block text-base text-slate-800"
                    >
                      👥 Gestão de Clientes
                    </span>
                    <span
                      style={{ color: "var(--text)" }}
                      className="text-sm text-slate-600"
                    >
                      Registre o histórico de compras e fiado/crédito de cada
                      cliente cadastrado.
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span
                      style={{ color: "var(--text)" }}
                      className="font-semibold block text-base text-slate-800"
                    >
                      💰 Fechamento de Caixa
                    </span>
                    <span
                      style={{ color: "var(--text)" }}
                      className="text-sm text-slate-600"
                    >
                      Confira as entradas em dinheiro, Pix e cartão no fim do
                      expediente.
                    </span>
                  </div>
                </div>
                <section
                  id="contato"
                  className="flex flex-col items-center text-center p-8 bg-whiteshadow-sm"
                >
                  <h3
                    style={{ color: "var(--text)" }}
                    className="text-xl font-bold mb-2"
                  >
                    Ainda tem dúvidas?
                  </h3>
                  <p
                    style={{ color: "var(--text)" }}
                    className="text-sm mb-6 max-w-md mx-auto"
                  >
                    Nossa equipe de suporte está pronta para ajudar você a
                    configurar seu comércio.
                  </p>
                  <Butao texto="Falar com suporte" icon={<BiSupport />}></Butao>
                </section>
              </div>
            </section>
          </main>
        </div>
      </Container>
    </Preset>
  );
}
