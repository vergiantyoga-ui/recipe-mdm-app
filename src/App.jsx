import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import { ToastProvider } from "./context/ToastContext";
import Dashboard from "./pages/Dashboard";
import EquipmentPage from "./pages/EquipmentPage";
import ParameterPage from "./pages/ParameterPage";
import ProcessPage from "./pages/ProcessPage";
import MachinePage from "./pages/MachinePage";
import LossTolerancePage from "./pages/LossTolerancePage";

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/master/peralatan" element={<EquipmentPage />} />
            <Route path="/master/parameter" element={<ParameterPage />} />
            <Route path="/master/proses" element={<ProcessPage />} />
            <Route path="/master/mesin" element={<MachinePage />} />
            <Route path="/master/loss-tolerance" element={<LossTolerancePage />} />
            <Route path="*" element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
