import "./styles.css";
import "./";
import { Logo } from "../Logo";
import { Link } from "react-router";
import { Butao } from "../Butao";
import { BiDownload, BiMoon, BiSun } from "react-icons/bi";
import { SideBtn } from "../SideBtn";
import { useTheme } from "../../context/ThemeContext";

export default function Nav() {
  const { theme, toggleTheme } = useTheme();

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
          <div
            style={{ marginRight: "20px", backgroundColor: "#02061700" }}
            className="bg-amber-200"
          >
            <Butao texto="Baixar" icon={<BiDownload></BiDownload>}></Butao>
          </div>
          <SideBtn></SideBtn>
          <button className="hover:cursor-pointer  ml-8" onClick={toggleTheme}>
            {theme === "light" ? (
              <BiMoon size={23}></BiMoon>
            ) : (
              <BiSun size={23}></BiSun>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
