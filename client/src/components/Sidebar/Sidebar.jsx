import { NavLink } from "react-router";
import { useState } from 'react'
import styles from './Sidebar.module.css'
import { LayoutDashboard, BriefcaseBusiness, PlusCircle, Menu, X } from 'lucide-react'

export default function Sidebar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function expandMenuClick(){
        setIsMenuOpen((prevState) => !prevState);
    }

    function closeMenu(){
        setIsMenuOpen(false);
    }

    const openClassName = isMenuOpen 
    ? styles.menuVisible 
    : styles.menuHidden;

    return (
        <aside className={styles.sidebar}>
            <div className={styles.sideContainer}>
                <header>
                <div className={styles.brandWrap}>
                    <div className={styles.logo}>JT</div>
                    <h3 className={styles.title}>JobTrack</h3>
                </div>
                <button 
                    type="button"
                    onClick={expandMenuClick}
                >
                    {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>

            </header>
            <nav className={openClassName}>
                <NavLink
                    onClick={closeMenu}
                    to="/"
                    className={styles.sidebarLink}
                    aria-label="Dashboard"
                    end
                >
                    <LayoutDashboard size={20} aria-hidden="true" />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink
                    onClick={closeMenu}
                    to="/applications"
                    className={styles.sidebarLink}
                    end
                >
                    <BriefcaseBusiness size={20} />
                    <span>Applications</span>
                </NavLink>
                <NavLink
                    onClick={closeMenu}
                    to="/applications/new"
                    className={styles.sidebarLink}
                    end
                >
                    <PlusCircle size={20} />
                    <span>Add Application</span>
                </NavLink>
            </nav>
            </div>     
        </aside>
    )
}