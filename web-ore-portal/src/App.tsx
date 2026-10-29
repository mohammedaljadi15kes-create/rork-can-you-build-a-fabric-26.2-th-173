import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import { SiteLayout } from "./components/SiteLayout";
import Home from "./pages/Home";
import Ores from "./pages/Ores";
import OreDetail from "./pages/OreDetail";
import PortalGuide from "./pages/PortalGuide";
import Download from "./pages/Download";
import Gear from "./pages/Gear";
import Bestiary from "./pages/Bestiary";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster theme="dark" />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/ores" element={<Ores />} />
            <Route path="/ores/:id" element={<OreDetail />} />
            <Route path="/portal" element={<PortalGuide />} />
            <Route path="/download" element={<Download />} />
            <Route path="/gear" element={<Gear />} />
            <Route path="/bestiary" element={<Bestiary />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
