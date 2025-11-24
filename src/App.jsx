import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Project from "./pages/Project";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/project/:id" element={<Project></Project>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
