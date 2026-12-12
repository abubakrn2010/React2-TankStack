import { Link, Outlet } from 'react-router'

const Layout = () => {
  return (
    <div>
      <nav className="flex gap-6 items-center p-5">
        <Link to="/"><h1>Redux</h1></Link>
        <Link to="/Zustan"><h1>Zustan</h1></Link>
        <Link to="/Jotai"><h1>Jotai</h1></Link>
      </nav>

      <Outlet />
    </div>
  )
}

export default Layout