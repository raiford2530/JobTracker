import {Outlet, NavLink} from 'react-router'

export default function AppLayout(){
    return (
        <>
            <header className="header">
              <div className="brandWrap">
                <div className="logo">JT</div>
                <div>
                  <h1 className="title">JobTrack</h1>
                </div>
              </div>
              <nav className="nav">
                <NavLink to="/" end className="link">
                    Home
                </NavLink>
                <NavLink to="/applications" className="link">
                    Applications
                </NavLink>
              </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    );
}