const elements = {
    display: document.getElementById('time-display')
};
function format(date) {
    const hours = date.getHours().toString().padStart(2, '0');
    const mins = date.getMinutes().toString().padStart(2, '0');
    const secs = date.getSeconds().toString().padStart(2, '0');
    return `${hours}:${mins}:${secs}`;
}
;
const State = {
    current: new Date()
};
function render() {
    const formattedTime = format(State.current);
    elements.display.textContent = formattedTime;
}
function init() {
    render();
    setInterval(() => {
        State.current = new Date();
        render();
    }, 1000);
    render();
}
document.addEventListener('DOMContentLoaded', init);
export {};
//# sourceMappingURL=main.js.map