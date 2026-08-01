import { Butao } from "../../components/Butao";
import { Container } from "../../components/Container";
import { Preset } from "../../components/Preset";

export function Us() {
  return (
    <Preset>
      <Container>
        <div
          style={{
            padding: "25px",
            backgroundColor: "var(--background)",
            color: "var(--text)",
          }}
          className="font-sans py-12 px-6"
        >
          <main className="max-w-4xl mx-auto flex flex-col items-center">
            <section
              style={{ paddingBottom: "40px", padding: "40px" }}
              className="gap-4 text-center mb-12 flex flex-col items-center"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                Sua gestão mais simples, seu negócio mais forte
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-base leading-relaxed">
                Nossa jornada começou com um objetivo claro: eliminar a
                burocracia do dia a dia para que empreendedores possam focar no
                que realmente importa — fazer seus negócios crescerem.
              </p>
            </section>

            <section className="text-center pt-8  w-full flex flex-col items-center">
              <h3 className="text-2xl font-bold   mb-2">
                Faça parte da nossa história
              </h3>
              <p className="text-slate-600 text-sm mb-6 max-w-md">
                Comece agora mesmo a organizar seu negócio com as ferramentas
                que você precisa.
              </p>
              <Butao texto="Começar Agora" />
            </section>
          </main>
        </div>
      </Container>
    </Preset>
  );
}
