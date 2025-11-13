import { NavLink } from "react-router-dom";

const Navbar = () => {
  const activeClassName = "bg-gray-900 text-white";
  const inactiveClassName = "text-gray-300 hover:bg-gray-700 hover:text-white";

  return (
  <nav className="bg-gray-800 fixed w-full z-10 top-0 left-0">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex flex-shrink-0 items-center">
              {/* Você pode adicionar seu logo aqui */}
            </div>
            <div className="sm:ml-6 block">
              <div className="flex space-x-4">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `${
                      isActive ? activeClassName : inactiveClassName
                    } rounded-md px-3 py-2 text-sm font-medium`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/mapa"
                  className={({ isActive }) =>
                    `${
                      isActive ? activeClassName : inactiveClassName
                    } rounded-md px-3 py-2 text-sm font-medium`
                  }
                >
                  Mapa
                </NavLink>
                <NavLink
                  to="/eventos"
                  className={({ isActive }) =>
                    `${
                      isActive ? activeClassName : inactiveClassName
                    } rounded-md px-3 py-2 text-sm font-medium`
                  }
                >
                  Eventos
                </NavLink>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `${
                      isActive ? activeClassName : inactiveClassName
                    } rounded-md px-3 py-2 text-sm font-medium`
                  }
                >
                  Login
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
