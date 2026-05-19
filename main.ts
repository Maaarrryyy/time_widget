const elements = {
    display: document.getElementById('time-display') as HTMLDivElement
}

interface Time {
    current: Date;
}


function format (date: Date): string {
    const hours = date.getHours().toString().padStart(2, '0');
    const mins = date.getMinutes().toString().padStart(2, '0');
    const secs = date.getSeconds().toString().padStart(2, '0');

    return `${hours}:${mins}:${secs}`
};


const State: Time = {
    current: new Date()
};

function render (): void {
    const formattedTime = format(State.current);
    elements.display.textContent = formattedTime;
}

function init(): void {
    render();

    setInterval(() => {
        State.current = new Date();
        render();
    }, 1000);
    render();
}

document.addEventListener('DOMContentLoaded', init);