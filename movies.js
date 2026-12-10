// Источники: публикации киноконцерна «Мосфильм» на Rutube.
// Страницы и названия проверены 11 декабря 2026 года; доступность плеера
// зависит от платформы и устройства. Здесь хранятся ссылки, а не видеофайлы.
const MOVIES = [
  { id: 'ivan-vasilevich', imdbId: 'tt0070233', title: 'Иван Васильевич меняет профессию', year: 1973, genre: 'Комедия',
    actors: 'Юрий Яковлев, Леонид Куравлёв, Александр Демьяненко',
    poster: 'https://images.metahub.space/poster/small/tt0070233/img',
    sourceLabel: 'Мосфильм · Rutube',
    link: 'https://rutube.ru/video/de108b940b59e5e9d361077328ca9201/' },
  { id: 'white-sun', imdbId: 'tt0066565', title: 'Белое солнце пустыни', year: 1969, genre: 'Боевик',
    actors: 'Анатолий Кузнецов, Павел Луспекаев, Спартак Мишулин',
    poster: 'https://images.metahub.space/poster/small/tt0066565/img',
    sourceLabel: 'Мосфильм · Rutube',
    link: 'https://rutube.ru/video/e7273eab7e8c43196ce17c80f1bd4dd5/' },
  { id: 'kin-dza-dza', imdbId: 'tt0091341', title: 'Кин-дза-дза!', year: 1986, genre: 'Фантастика',
    actors: 'Станислав Любшин, Евгений Леонов, Юрий Яковлев',
    poster: 'https://images.metahub.space/poster/small/tt0091341/img',
    sourceLabel: 'Мосфильм · Rutube',
    link: 'https://rutube.ru/video/66de52b90e55c530e43c8c62bbd8a7aa/' },
];

if (typeof module !== 'undefined' && module.exports) module.exports = MOVIES;
