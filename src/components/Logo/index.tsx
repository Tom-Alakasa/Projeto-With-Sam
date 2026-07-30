import { Link } from "react-router";
import "./logo.css";
export function Logo() {
  return (
    <div className="logo">
      <img src="/axiomIcon.png" alt="" width={40} />

      <Link to={"/"}>
        {" "}
        <b>Axiom</b>
      </Link>
    </div>
  );
}
