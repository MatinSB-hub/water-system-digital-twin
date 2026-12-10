import WaterScene from "./scenes/WaterSystem/WaterScene";
import DeviceMonitor from "./components/dashboard/DeviceMonitor";

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950">
      <WaterScene />

      <DeviceMonitor />
    </main>
  );
}

export default App;