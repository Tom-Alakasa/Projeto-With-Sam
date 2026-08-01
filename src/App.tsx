import { Route, Routes } from "react-router";
import { Home } from "./pages/Home";
import "./styles/App.css";
import { NotFound } from "./pages/NotFound";
import { HowUse } from "./pages/HowUse";
import { Us } from "./pages/Us";
import { Prices } from "./pages/Prices";
import SmoothScroll from "./components/SmoothScroll";
function App() {
  return (
    <>
      <SmoothScroll />
      <Routes>
        
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/howuse" element={<HowUse></HowUse>}></Route>
        <Route path="/prices" element={<Prices></Prices>}></Route>
        <Route path="/us" element={<Us></Us>}></Route>
        <Route path="*" element={<NotFound></NotFound>}></Route>
      </Routes>
    </>
  );
}

export default App;
