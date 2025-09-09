import { Navigate, Route, Routes } from "react-router-dom"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard/Dashboard"
import MainLayout from "./components/MainLayout"
import Income from "./pages/income/Income"
import Expense from "./pages/expense/Expense";
import {ToastContainer} from "react-toastify"


function App() {

  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />}/>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/income" element={<Income />} />
          <Route path="/expense" element={<Expense />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
