import './App.css'
import { NavLink, Outlet } from 'react-router-dom'

function App() {
  return <div>
    <nav>
      <NavLink to="/">List To Children</NavLink>
      <NavLink to="presents">Presents</NavLink>
      <NavLink to="presToChild">presToChild</NavLink>
    </nav>
    <main>
      <Outlet />
    </main>
  </div>
  
}

export default App
