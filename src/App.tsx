import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout/Layout";
import Index from "./pages/Index";
import Brief from "./pages/Brief";
import Work from "./pages/Work";
import Privacy from "./pages/Privacy";
import Photography from "./pages/Photography";
import NotFound from "./pages/NotFound";

const App = () => (
  <TooltipProvider>
    <Sonner position="top-center" />
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/photography" element={<Photography />} />
          <Route path="/work" element={<Work />} />
          <Route path="/brief" element={<Brief />} />
          <Route path="/privacy" element={<Privacy />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
