import WaterScene from "./scenes/WaterSystem/WaterScene";
import DeviceDashboard from "./components/dashboard/DeviceDashboard";

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <WaterScene />
      </div>

      <DeviceDashboard />
    </main>
  );
}

export default App;