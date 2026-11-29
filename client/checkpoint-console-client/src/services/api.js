const API_BASE_URL = "http://localhost:3001/api";

export async function loginUser(username, password) {
    const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || "Login failed");
    }
    return data;
}

export async function fetchCheckpointStatus(token) {
    const response = await fetch(`${API_BASE_URL}/status`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch status");
    }
    return data;
}

export async function fetchMessages(token) {
    const response = await fetch(`${API_BASE_URL}/messages`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch messages");
    }
    return data;
}

export async function sendMessage(token, text) {
    const response = await fetch(`${API_BASE_URL}/messages`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text }),
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || "Failed to post new message");
    }
    return data;
}