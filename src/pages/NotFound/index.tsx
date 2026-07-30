import { Container } from "../../components/Container";
import { Preset } from "../../components/Preset";
export function NotFound() {
  return (
    <Preset>
      <Container>
        {" "}
        <h1
          style={{
            fontSize: "clamp(38px, 6vw, 68px)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: "var(--text)",
            marginBottom: 20,
          }}
        >
          Pagina não encontrada
          <br />
          <span style={{ color: "#2563eb" }}> 404</span>
        </h1>
      </Container>
    </Preset>
  );
}
