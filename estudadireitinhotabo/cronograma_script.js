document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('schedule-form');
    const subjectInput = document.getElementById('subject-input');
    const timeInput = document.getElementById('time-input');
    const scheduleList = document.getElementById('schedule-list');

    // Carrega a lista salva do LocalStorage
    let schedule = JSON.parse(localStorage.getItem('weeklySchedule')) || [];

    function saveSchedule() {
        localStorage.setItem('weeklySchedule', JSON.stringify(schedule));
    }

    function renderSchedule() {
        scheduleList.innerHTML = ''; // Limpa a lista antes de renderizar
        schedule.forEach((item, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span><strong>${item.subject}</strong> - ${item.time}</span>
                <button class="delete-button" data-index="${index}">&times;</button>
            `;
            scheduleList.appendChild(li);
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const newEntry = {
            subject: subjectInput.value,
            time: timeInput.value
        };
        schedule.push(newEntry);
        saveSchedule();
        renderSchedule();
        form.reset(); // Limpa os campos do formulário
    });

    scheduleList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-button')) {
            const index = e.target.dataset.index;
            schedule.splice(index, 1);
            saveSchedule();
            renderSchedule();
        }
    });

    renderSchedule();
});