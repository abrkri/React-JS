import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./pages/App.tsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import EgyPizza from "./pages/EgyPizza.tsx";
import { ToastContainer } from "react-toastify";
import NotFound from "./pages/NotFound.tsx";
import PutPizza from "./pages/PutPizza.tsx";
import NavBarBlotty from "./pages/NavBarBlotty.tsx";
import AddPizza from "./pages/AddPizza.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NavBarBlotty />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/p/:id" element={<EgyPizza />} />
        <Route path="/add" element={<AddPizza />} />
        <Route path="/put/:id" element={<PutPizza />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    <ToastContainer theme="colored" closeOnClick={true} />
  </StrictMode>,
);
