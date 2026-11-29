import { useApp } from "../../context/AppContext";
import styles from './TopBar.module.css'


export default function TopBar() {
    const { operator, theme, toggleTheme, setOperator, setToken } = useApp();

    const handleLogout = () => {
        setToken("");
        setOperator(null);
    };

    return (
        <header className={styles.bar}>
            <div className={styles.operatorInfo}>
                <h1 className={styles.brand}>Checkpoint Console</h1>
                {operator && (
                    <span className={styles.operatorBadge}>
                        {operator.name} — {operator.role}
                    </span>
                )}
            </div>

            <div className={styles.actions}>
                <button type="button" onClick={toggleTheme} className={styles.btn}>
                    {theme === "light" ? "מצב כהה" : "מצב בהיר"}
                </button>
                {operator && (
                    <button type="button" onClick={handleLogout} className={styles.btn}>
                        התנתקות
                    </button>
                )}
            </div>
        </header>
    );
}