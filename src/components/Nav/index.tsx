import "./styles.css";
import "./";
import { Logo } from "../Logo";
import { Link } from "react-router";
import { Butao } from "../Butao";
import { BiDownload } from "react-icons/bi";
import { SideBtn } from "../SideBtn";

export default function Nav() {
  return (
    <nav id="navbar">
      <div className="container">
        <Logo></Logo>
        <div className="links">
          <Link to={"/howuse"}>Como usar</Link>
          <Link to={"/prices"}>Preços</Link>
          <Link to={"/us"}>Quem somos?</Link>
        </div>
        <div className="nav-buttons-area">
          <Butao texto="Baixar" icon={<BiDownload></BiDownload>}></Butao>
          <SideBtn></SideBtn>
        </div>
      </div>
    </nav>
  );
}
