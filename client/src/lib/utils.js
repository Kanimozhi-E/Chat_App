export function formatMessageTime(date) {
    const messageDate = new Date(date);
    const today = new Date();

    const time = messageDate.toLocaleTimeString("en-US", {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (messageDate.toDateString() === today.toDateString()) {
        return `Today ${time}`;
    }

    if (messageDate.toDateString() === yesterday.toDateString()) {
        return `Yesterday ${time}`;
    }

    const formattedDate = messageDate.toLocaleDateString("en-GB");

    return `${formattedDate} ${time}`;
}