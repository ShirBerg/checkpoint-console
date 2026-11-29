import { useState } from "react";
import { loginUser } from "../../services/api";
import { useApp } from "../../context/AppContext";
import styles from './LoginPanel.module.css'

export default function LoginPanel() {
    const { login } = useApp();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await loginUser(username, password);
            login(data.token, data.operator);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.panel}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <h2 className={styles.title}>כניסת מפעיל למערכת</h2>
                <input className={styles.input}
                    type="text"
                    placeholder="שם משתמש"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input className={styles.input}
                    type="password"
                    placeholder="סיסמה"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                {error && <p className={styles.error}>{error}</p>}
                <button type="submit" disabled={loading} className={styles.submitBtn}>
                    {loading ? "מתחבר..." : "התחברות"}
                </button>
            </form>
        </div>
    );
}