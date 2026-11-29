import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [operator, setOperator] = useState(null);
    const [token, setToken] = useState("");
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const login = (newToken, operatorData) => {
        setToken(newToken);
        setOperator(operatorData);
    };

    return (
        <AppContext.Provider
            value={{ operator, setOperator, token, setToken, theme, toggleTheme, login }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}