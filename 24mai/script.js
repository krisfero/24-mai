// Премахване на лоудъра
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 1000);
});

// Данни за модалните прозорци
const infoData = {
    'main-info': {
        title: "История на 24 Май",
        content: "24 май е най-дълго честваният празник в българската история. Всичко започва през 1851 г. в Пловдив по инициатива на Найден Геров. Днес празнуваме не само буквите, но и своята свобода да се наричаме просветители.",
        img: "https://images.unsplash.com/photo-1532012197367-9b599ec32b94?auto=format&fit=crop&w=600&q=80"
    },
    'cyrillic': {
        title: "Нашата Азбука",
        content: "Кирилицата е създадена от учениците на Кирил и Методий (Климент Охридски) в Преславската школа. Тя е третата официална азбука на ЕС и се ползва от над 250 милиона души по света.",
        img: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?auto=format&fit=crop&w=600&q=80"
    },
    'brothers': {
        title: "Светите Седмочисленици",
        content: "Кирил и Методий създават глаголицата, за да преведат свещените книги на разбираем за славяните език. Тяхното дело спасява България от културно асимилиране.",
        img: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?auto=format&fit=crop&w=600&q=80"
    },
    'tradition': {
        title: "Бургас Празнува",
        content: "Бургас е град с дух и култура. Всяка година на 24 май хиляди ученици от ПГЕЕ и други училища преминават в тържествено шествие през Морската градина до паметника на Кирил и Методий.",
        img: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=600&q=80"
    },
    'fotinov': {
        title: "Константин Фотинов",
        content: "Константин Фотинов е бащата на българската журналистика и създател на първото българско списание 'Любословие' (1844 г.). Нашето училище носи неговото име с чест!",
        img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80"
    }
};

function openModal(id) {
    const modal = document.getElementById('infoModal');
    const body = document.getElementById('modal-body');
    const data = infoData[id];

    body.innerHTML = `
        <h2 style="color: #FF8C00; font-size: 2.5rem; margin-bottom: 20px;">${data.title}</h2>
        <img src="${data.img}" style="width: 100%; border-radius: 15px; margin-bottom: 20px;">
        <p style="font-size: 1.2rem; line-height: 1.6;">${data.content}</p>
    `;

    modal.style.display = "block";
}

function closeModal() {
    document.getElementById('infoModal').style.display = "none";
}

// Затваряне при клик извън модала
window.onclick = function(event) {
    const modal = document.getElementById('infoModal');
    if (event.target == modal) closeModal();
}