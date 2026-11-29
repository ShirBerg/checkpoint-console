import { useEffect, useCallback, useState } from "react";
import { fetchCheckpointStatus } from "../../services/api";
import { useApp } from "../../context/AppContext";
import styles from './StatusCard.module.css'


export default function StatusCard() {
    const { token } = useApp();
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadStatus = useCallback(async () => {
        if (!token) return;
        setLoading(true);
        setError("");
        try {
            const data = await fetchCheckpointStatus(token);
            setStatus(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        loadStatus();
    }, [loadStatus]);

    if (loading) return <section className={styles.card}><p className={styles.muted}>טוען סטטוס מחסום...</p></section>;
    if (error) return <section className={styles.card}><p className={styles.error}>{error}</p></section>;
    if (!status) return null;

    return (
        <section className={styles.card}>
            <button
                type="button"
                className={styles.refreshBtn}
                onClick={loadStatus}
                disabled={loading}
            >
                {loading ? "מרענן..." : "רענן"}
            </button>
            <h2 className={styles.title}>{status.checkpoint}</h2>
            <span className={`${status.isOpen ? styles.open : styles.closed} ${styles.row}`}>מצב: {status.isOpen ? "פתוח" : "סגור"}</span>
            <p className={styles.row}>רמת עומס: {status.trafficLevel}</p>
            <p className={`${styles.row} ${styles.muted}`}>עדכון אחרון: {new Date(status.lastUpdated).toLocaleTimeString("he-IL")}</p>
        </section>
    );
}