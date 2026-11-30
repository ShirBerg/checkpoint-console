import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
    const [token, setToken] = useState(() => localStorage.getItem("token") || "");
    const [operator, setOperator] = useState(() => {
        try {
            const saved = localStorage.getItem("operator");
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        if (token) {
            localStorage.setItem("token", token);
        } else {
            localStorage.removeItem("token");
        }
    }, [token]);

    useEffect(() => {
        if (operator) {
            localStorage.setItem("operator", JSON.stringify(operator));
        } else {
            localStorage.removeItem("operator");
        }
    }, [operator]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const login = (newToken, operatorData) => {
        setToken(newToken);
        setOperator(operatorData);
    };

    const logout = () => {
        setToken("");
        setOperator(null);
    };

    return (
        <AppContext.Provider
            value={{ operator, setOperator, token, setToken, theme, toggleTheme, login, logout }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}