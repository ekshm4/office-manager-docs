import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/sidebar";
import Overview from "./pages/overview.tsx"
import Social from "./pages/social.tsx";
import Mvp from "./pages/mvp.tsx";
import ServerArch from "./pages/s-architecture.tsx";
import GetStarted from  "./pages/get-started.tsx";
import DevTips from "./pages/developmentKit.tsx";
import TroubleShooting from "./pages/troubleshooting.tsx";
import Apiref from "./pages/apireference.tsx";
import DbSchema from "./pages/databaseschema.tsx"
import DevNotes from "./pages/devNote.tsx";
import SDiagram from "./pages/sequenceDiagram.tsx";
//import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen w-screen bg-background text-foreground">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/social" element={<Social />} />
            <Route path="/mvp" element={<Mvp />} />
            <Route path="/server-arch" element={<ServerArch />} />
            <Route path="/getStarted" element={<GetStarted />} />
            <Route path="/devtips" element={<DevTips />} />
            <Route path="/troubleshooting" element={<TroubleShooting />} />
            <Route path="/apireference" element={<Apiref />} /> 
            <Route path="/databaseschema" element={<DbSchema />} />
            <Route path="/developmentnotes" element={<DevNotes />} />
            <Route path="/sequencediagram" element={<SDiagram />} />

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

