import { NavLink } from "react-router";
import styles from './Sidebar.module.css'

export default function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.brandWrap}>
                <div className={styles.logo}>JT</div>
                <div>
                    <h3 className={styles.title}>JobTrack</h3>
                </div>
            </div>
            <nav>
                <NavLink to="/">Dashboard</NavLink>
                <NavLink to="/applications">Applications</NavLink>
                <NavLink to="/applications/new">Add Application</NavLink>
            </nav>
        </aside>
    )
}