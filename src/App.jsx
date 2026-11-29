// src/App.jsx
import { BrowserRouter } from "react-router-dom";
import Routes from "./routes/Routes";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors closeButton />
      <Routes />
    </BrowserRouter>
  );
}
