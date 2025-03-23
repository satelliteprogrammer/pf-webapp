import "./root.css";
import { NavLink, Outlet } from "react-router";

export default function App() {
  return (
    <>
      <h1>Personal Finance</h1>
      <nav>
        <NavLink to="/transactions">Transactions</NavLink>
      </nav>
      <Outlet />
    </>
  );
}
