import { Link, Outlet } from 'react-router'

const Layout = () => {
  return (
    <div>
      <nav className="flex gap-6 items-center p-5">
        <Link to="/"><h1>All</h1></Link>
      </nav>

      <Outlet />
    </div>
  )
}

export default Layout