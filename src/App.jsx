import WaterScene from "./scenes/WaterSystem/WaterScene";
import DeviceMonitor from "./components/dashboard/DeviceMonitor";
import { IoIosArrowDropright } from "react-icons/io";
import { Activity, useState } from "react";

function App() {
  const [isOpenMonitor, setIsOpenMonitor] = useState(false);
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950">
      <WaterScene />

      <button
        className={`bg-cyan-500 rounded-full p-1 absolute left-6 top-22 ${isOpenMonitor && "rotate-90"}`}
        onClick={() => setIsOpenMonitor((prev) => !prev)}
      >
        <IoIosArrowDropright color="white"/>
      </button>

      <Activity mode={isOpenMonitor ? "visible" : "hidden"}>
        <DeviceMonitor />
      </Activity>
    </main>
  );
}

export default App;
