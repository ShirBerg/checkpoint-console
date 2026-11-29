const operators = [
    {
        id: "op-1",
        username: "admin",
        password: "1234",
        name: "דנה כהן",
        role: "commander",
    },
    {
        id: "op-2",
        username: "operator1",
        password: "1111",
        name: "רון לוי",
        role: "operator",
    },
];

const checkpointStatus = {
    checkpoint: "North Gate - Sector 4",
    isOpen: true,
    trafficLevel: "medium",
    lastUpdated: new Date().toISOString(),
};

const messages = [
    {
        id: "msg-1",
        text: "יחידה 3 מדווחת על תנועה תקינה בציר הצפוני",
        sender: "דנה כהן",
        createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    },
    {
        id: "msg-2",
        text: "יש לבדוק אישורי מעבר לרכבי אספקה בשעה הקרובה",
        sender: "רון לוי",
        createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    },
];

// שמירת טוקנים פעילים בזיכרון: { [token]: operatorObject }
const activeTokens = {};

module.exports = {
    operators,
    checkpointStatus,
    messages,
    activeTokens,
};