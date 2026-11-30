import { useEffect, useRef, useState } from "react";
import { fetchMessages, sendMessage } from "../../services/api";
import { useApp } from "../../context/AppContext";
import styles from './CommsPanel.module.css'


export default function CommsPanel() {
    const { token } = useApp();
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const inputRef = useRef(null)

    const [filterText, setFilterText] = useState("");

    const visibleMessages = messages.filter((msg) =>
        msg.text.toLowerCase().includes(filterText.trim().toLowerCase())
    );

    useEffect(() => {
        if (!token) return;

        const loadMessages = async () => {
            setLoading(true);
            setError("");
            try {
                const data = await fetchMessages(token);
                setMessages(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadMessages();
    }, [token]);

    const handleSend = async (e) => {
        e.preventDefault();
        const trimmedText = inputRef.current?.value.trim();
        if (!trimmedText) return;

        setSending(true);
        setError("");
        try {
            const created = await sendMessage(token, trimmedText);
            setMessages((prev) => [created, ...prev]);
            inputRef.current.value = "";
        } catch (err) {
            setError(err.message);
        } finally {
            setSending(false);
        }
    };

    return (
        <section className={styles.panel}>
            <h2 className={styles.title}>הודעות קשר</h2>

            <form onSubmit={handleSend} className={styles.form}>
                <input className={styles.input}
                    type="text"
                    placeholder="כתוב הודעה חדשה..."
                    ref={inputRef}
                    disabled={sending}
                />
                <button type="submit" disabled={sending} className={styles.sendBtn}>
                    {sending ? "שולח..." : "שלח"}
                </button>
            </form>

            {error && <p className={styles.error}>{error}</p>}
            {loading && <p>טוען הודעות...</p>}

            <div className={styles.filterBar}>
                <input
                    type="text"
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                    placeholder="סינון הודעות..."
                    className={styles.filterInput}
                />

                {filterText && (
                    <button
                        type="button"
                        onClick={() => setFilterText("")}
                        className={styles.clearButton}
                        aria-label="נקה סינון"
                    >
                        נקה
                    </button>
                )}
            </div>            
            {visibleMessages.length === 0 ? (
                <p>
                    {filterText.trim()
                        ? "לא נמצאו הודעות התואמות לסינון."
                        : "אין הודעות להצגה."}
                </p>
            ) : (
                <ul className={styles.list}>
                    {visibleMessages.map((msg) => (
                        <li key={msg.id} className={styles.item}>
                            <strong>{msg.sender}:</strong> {msg.text}
                            <span className={styles.time}>{new Date(msg.createdAt).toLocaleTimeString("he-IL")}</span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}