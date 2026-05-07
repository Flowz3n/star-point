const movies = [
    { title: "Звёздные войны: Эпизод IV", 
        genre: "Космо-опера", 
        year: 1977, 
        rating: "93%", 
        desc: "Люк Скайуокер объединяет силы с рыцарем-джедаем и пилотом, чтобы спасти галактику от Империи.", 
        poster: "image/star wars.jpg" },
    { title: "Стражи Галактики", 
        genre: "Приключения", 
        year: 2014, 
        rating: "92%", 
        desc: "Группа межгалактических преступников вынуждена сплотиться, чтобы остановить фанатика.", 
        poster: "image/guardian galaxy.jpg" },
    { title: "Дюна", 
        genre: "Фантастика", 
        year: 2021, rating: "83%", 
        desc: "Благородная семья отправляется на самую опасную планету во вселенной за ценным ресурсом.", 
        poster: "image/Dune_2021_Theatrical_Poster.jpg" },
    { title: "Пятый элемент", 
        genre: "Фантастика", 
        year: 1997, rating: "71%", 
        desc: "Таксист в будущем случайно становится ключом к спасению Земли от абсолютного зла.", 
        poster: "image/пятый элемент.jpg" },
    { title: "Аватар", 
        genre: "Фантастика", 
        year: 2009, 
        rating: "82%", 
        desc: "Морпех в теле аватара разрывается между выполнением приказа и защитой чужого мира.", 
        poster: "image/Avatar-2009.jpg" },
    { title: "Тор: Рагнарёк", 
        genre: "Боевик", 
        year: 2017, rating: "93%", 
        desc: "Тор должен сбежать с планеты-свалки и спасти Асгард от безжалостной Хелы.", 
        poster: "image/Тор_Рагнарёк_постер.jpg" },
    { title: "Планета сокровищ", 
        genre: "Приключения", 
        year: 2002, rating: "69%", 
        desc: "Подросток находит карту величайшего пиратского тайника во вселенной.", 
        poster: "image/планета сокровищ.jpg" },
    { title: "Валериан и город тысячи планет", 
        genre: "Космо-опера", 
        year: 2017, 
        rating: "47%", 
        desc: "Спецагенты отправляются в мегаполис Альфа, чтобы расследовать темную угрозу.", poster: "image/валериан.jpg" },
    { title: "Хроники Риддика", 
        genre: "Боевик", 
        year: 2004, 
        rating: "29%", 
        desc: "Опасный преступник Риддик оказывается втянут в войну с некромонгерами.", 
        poster: "image/riddick.jpg" },
    { title: "Флэш Гордон", 
        genre: "Космо-опера", 
        year: 1980, 
        rating: "83%", 
        desc: "Звезда американского футбола отправляется на планету Монго для борьбы с тираном.", 
        poster: "image/gordon.jpg" },
    { title: "Дюна: Часть вторая", 
        genre: "Фантастика", 
        year: 2024, 
        rating: "92%", 
        desc: "Пол Атрейдес объединяется с фременами, чтобы отомстить заговорщикам, уничтожившим его семью.", 
        poster: "image/dune.jpg" },
    { title: "Восхождение Юпитер", 
        genre: "Космо-опера", 
        year: 2015, 
        rating: "28%", 
        desc: "Обычная уборщица узнает, что ее генетический код делает ее наследницей Земли.", 
        poster: "image/jupiter.jpg" },
    { title: "Звёздные войны: Эпизод V", 
        genre: "Космо-опера", 
        year: 1980,
        rating: "95%", 
        desc: "Повстанцы вынуждены скрываться на ледяной планете Хот, пока Люк ищет великого магистра Йоду.", 
        poster: "image/star wars 2.jpg" },
    { title: "Звёздный путь", 
        genre: "Фантастика", 
        year: 2009, 
        rating: "94%", 
        desc: "Молодой Джеймс Т. Кирк и Спок объединяются на борту «Энтерпрайза», чтобы остановить мстительного ромуланца.", 
        poster: "image/star track.jpg" },
    { title: "Стражи Галактики. Часть 2", 
        genre: "Приключения", 
        year: 2017, 
        rating: "85%", 
        desc: "Команда отправляется на край вселенной, чтобы раскрыть тайну истинного происхождения Питера Квилла.", 
        poster: "image/guardian.jpg" },
    { title: "Автостопом по галактике", 
        genre: "Фантастика", 
        year: 2005, 
        rating: "60%", 
        desc: "Землянин спасается за секунду до уничтожения планеты и отправляется в абсурдное путешествие по космосу.", 
        poster: "image/stop.jpg" },
    { title: "Джон Картер", 
        genre: "Боевик", 
        year: 2012, 
        rating: "52%", 
        desc: "Ветеран Гражданской войны в США случайным образом оказывается на Марсе, где становится спасителем местных племен.", 
        poster: "image/john.jpg" },
    { title: "Звёздные врата", 
        genre: "Фантастика", 
        year: 1994, 
        rating: "54%", 
        desc: "Ученый и военный отряд проходят через древний портал и оказываются на планете, управляемой жестоким правителем.", 
        poster: "image/stargate.jpg" },
    { title: "Миссия «Серенити»", 
        genre: "Боевик", 
        year: 2005, 
        rating: "82%", 
        desc: "Экипаж корабля контрабандистов пытается защитить девушку с телепатическими способностями от вселенского правительства.", 
        poster: "image/serenity.jpg" },
    { title: "Мятежная Луна", 
        genre: "Космо-опера", 
        year: 2023, 
        rating: "21%", 
        desc: "Мирная колония на краю галактики нанимает воинов-изгоев для защиты от армии безжалостного тирана.", 
        poster: "image/Мятежная_Луна._Дитя_огня_(постер).jpg" }
];

const grid = document.getElementById('movies-grid');
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');

function renderMovies(moviesArray) {
    grid.innerHTML = '';
    moviesArray.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="card-content">
                <h2 class="card-title">${movie.title}</h2>
                <div class="card-info">${movie.year} | ${movie.genre}</div>
                <div class="card-desc">${movie.desc}</div>
                <div class="rating">RT: ${movie.rating}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterMovies() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;
    const filtered = movies.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = selectedGenre === 'Все жанры' || movie.genre === selectedGenre;
        return matchesSearch && matchesGenre;
    });
    renderMovies(filtered);
}

searchInput.addEventListener('input', filterMovies);
genreFilter.addEventListener('change', filterMovies);

renderMovies(movies); // Первичная отрисовка