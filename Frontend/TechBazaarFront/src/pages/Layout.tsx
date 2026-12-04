import { NavLink, Outlet } from "react-router"
import "../css/layout.css";

function Layout() {
  return (
    <div className="page-layout">
      <header>
        <h1>Tech Bazaar</h1>
      </header>
      <nav>
        <NavLink to="/" end>Public</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/uj-termek">Új Termék</NavLink>
      </nav>
      <main>
        <Outlet/>
      </main>
      <footer>
        <p className="lablec">&copy;Bea-Feri-Tibi Kft</p>
      </footer>
    </div>
  )
}

export default Layout