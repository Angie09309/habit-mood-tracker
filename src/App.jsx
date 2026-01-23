import { Routes, Route } from "react-router-dom"
import BottomMenu from "./components/BottomMenu"
import Today from "./pages/Today"
import Calendar from "./pages/Calendar"
import Analysis from "./pages/Analysis"
import Profile from "./pages/Profile"
import CreateHabit from "./pages/CreateHabit"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Today />} />
        <Route path="/" element={<Calendar />} />
        <Route path="/" element={<Analysis />} />
        <Route path="/" element={<Profile />} />
        <Route path="/" element={<CreateHabit />} />
      </Routes>

      <BottomMenu />
    </>

  )
}

export default App
