// Каталог полных фильмов и метаданных. Источники: CATALOG_SOURCES.md.
// Пустой link означает отсутствие подтверждённого источника просмотра.
const MOVIES = [
  {
    "id": "stv-1441dac39978f8",
    "title": "По щучьему велению",
    "year": 2023,
    "genre": "Фэнтези, Приключения, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-27/65/36/65369739ec7cc795828b1bdc444a3c87.jpg",
    "link": "https://rutube.ru/video/b66c64afdd7e400cdcf98b8e11ec9f09/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/b66c64afdd7e400cdcf98b8e11ec9f09/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/b66c64afdd7e400cdcf98b8e11ec9f09/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-4d7c89ac90c3b8",
    "title": "Поколение Вояджер",
    "year": 2021,
    "genre": "Фантастика, Драма, Триллер",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/53/22/5322aca1fdec12f63406861a737d9a82.jpg",
    "link": "https://rutube.ru/video/16181d3b73a7ad6e9eb3c847a95df8b2/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/16181d3b73a7ad6e9eb3c847a95df8b2/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/16181d3b73a7ad6e9eb3c847a95df8b2/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-31f021897adac3",
    "title": "Чекаго",
    "year": 2022,
    "genre": "Драма, Криминал",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/b2/cc/b2cccdc0d94ca45d6540423a9e247ef6.jpg",
    "link": "https://rutube.ru/video/31a4e0966d5c613cd2fc3943b8b0783d/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/31a4e0966d5c613cd2fc3943b8b0783d/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/31a4e0966d5c613cd2fc3943b8b0783d/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-43165f0d065f9d",
    "title": "Коты Эрмитажа",
    "year": 2023,
    "genre": "Мультфильм, Детский, Комедия",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/46/3a/463a20584d690a4f37baa01489fe09c3.jpg",
    "link": "https://rutube.ru/video/5cfabdc8a8af80c47435452dbbb89d37/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/5cfabdc8a8af80c47435452dbbb89d37/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5cfabdc8a8af80c47435452dbbb89d37/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-611deba74d00d9",
    "title": "Камон Камон",
    "year": 2021,
    "genre": "Драма",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/04/3a/043a032dddec68f45afcd6a779b7fb50.jpg",
    "link": "https://rutube.ru/video/70ae3fb4187d8ca623630c4987460ca4/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/70ae3fb4187d8ca623630c4987460ca4/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/70ae3fb4187d8ca623630c4987460ca4/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-a0a086f58ae5e9",
    "title": "Салют-7",
    "year": 2017,
    "genre": "Драма, Приключения, Триллер",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/a9/07/a90792437f6532ece8dd26b1488df706.jpg",
    "link": "https://rutube.ru/video/6023372daf8f309792a27f27093deabc/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/6023372daf8f309792a27f27093deabc/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/6023372daf8f309792a27f27093deabc/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-8bb9b535c73988",
    "title": "Тайна печати дракона",
    "year": 2019,
    "genre": "Приключения, Фэнтези",
    "actors": "",
    "poster": "",
    "link": "https://rutube.ru/video/556ae4e442c4d8c6d814d2dbd25b12d8/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/556ae4e442c4d8c6d814d2dbd25b12d8/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/556ae4e442c4d8c6d814d2dbd25b12d8/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-5b0374337b6e34",
    "title": "Хитровка. Знак четырёх",
    "year": 2023,
    "genre": "Детектив, Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/966/fo13jropnz7ims12v1ky4mk9ykodwe8n/kse3vw479rdxhcsfvn2jv3reo3tww94h-_1_min.jpg",
    "link": "https://rutube.ru/video/e4815c220252ceac0ea9c0460b8cf5bc/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/khitrovka-znak-chetyryekh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e4815c220252ceac0ea9c0460b8cf5bc/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240803",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=bf5P3wQZ3fc",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "stv-940a8a56388a36",
    "title": "Снежная королева: Разморозка",
    "year": 2023,
    "genre": "Мультфильм, Приключения, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/bb/eb/bbeb771509d5093a59b603c288fd6803.jpg",
    "link": "https://rutube.ru/video/58f72610ea61ac93ffb0f0cdfb59c81e/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/58f72610ea61ac93ffb0f0cdfb59c81e/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/58f72610ea61ac93ffb0f0cdfb59c81e/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-6cb69ba87c023d",
    "title": "Руслан и Людмила. Больше, чем сказка",
    "year": 2023,
    "genre": "Мультфильм, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/b7/53/b7538c869746fbec5da6f10746e3bb9d.jpg",
    "link": "https://rutube.ru/video/174a5819caf21c6dfbf918616672a097/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/174a5819caf21c6dfbf918616672a097/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/174a5819caf21c6dfbf918616672a097/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-33a903e1508bea",
    "title": "Кощей. Похититель невест",
    "year": 2022,
    "genre": "Мультфильм, Комедия, Приключения, Фэнтези, Мелодрама, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/a9/9c/a99c2aa3a6b0f882847dcbf909232084.jpg",
    "link": "https://rutube.ru/video/ca07c82d3f42791ee06e95eae914351e/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/ca07c82d3f42791ee06e95eae914351e/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/ca07c82d3f42791ee06e95eae914351e/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-4e2ddc58781f74",
    "title": "Пиноккио. Правдивая история",
    "year": 2022,
    "genre": "Мультфильм, Комедия, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/b9/e1/b9e150b13ce5cc625f1cd900a82f2092.jpg",
    "link": "https://rutube.ru/video/1f3a52aee75f89810e16267bf3b36911/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/1f3a52aee75f89810e16267bf3b36911/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/1f3a52aee75f89810e16267bf3b36911/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-978de14b3a9a01",
    "title": "Ганзель, Гретель и Агентство Магии",
    "year": 2021,
    "genre": "Мультфильм, Комедия, Фэнтези, Приключения, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/d5/95/d595a64e534e5b27ad46b8d5c11f57be.jpg",
    "link": "https://rutube.ru/video/6ca3dbc4f71f3c11e2034efdc393a943/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/6ca3dbc4f71f3c11e2034efdc393a943/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/6ca3dbc4f71f3c11e2034efdc393a943/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-bbd1305184b16f",
    "title": "Три богатыря и Конь на троне",
    "year": 2021,
    "genre": "Мультфильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/2e/37/2e37b669462cbfc437b39694e18c3c50.jpg",
    "link": "https://rutube.ru/video/bfd4aa97af79667c4037c5079782f0d8/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/bfd4aa97af79667c4037c5079782f0d8/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/bfd4aa97af79667c4037c5079782f0d8/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-4f34fb6d70a548",
    "title": "Полное погружение",
    "year": 2020,
    "genre": "Мультфильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/7b/04/7b04d6deb75f0a495a465eeacaa90ba2.jpg",
    "link": "https://rutube.ru/video/5b9e6c6d5863e236a8bc00573a8380d9/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/5b9e6c6d5863e236a8bc00573a8380d9/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5b9e6c6d5863e236a8bc00573a8380d9/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-98206908a5868f",
    "title": "Волки и Овцы: Ход свиньёй",
    "year": 2019,
    "genre": "Мультфильм, Семейный, Комедия, Приключения",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/b7/47/b7478984cd1dc5683ad134b61d58d456.jpg",
    "link": "https://rutube.ru/video/e67122c22f41cb520e33cd95b6f29747/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/e67122c22f41cb520e33cd95b6f29747/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e67122c22f41cb520e33cd95b6f29747/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-a5e24af14001a0",
    "title": "Давай разведемся",
    "year": 2019,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-10-28/26/99/2699587bc86c8bf61dd118cc7a0b711a.jpg",
    "link": "https://rutube.ru/video/c9ae6e6ee81b7d400ddcd0df8c5eae47/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/c9ae6e6ee81b7d400ddcd0df8c5eae47/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/c9ae6e6ee81b7d400ddcd0df8c5eae47/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-2982f7188adc89",
    "title": "Люби их всех",
    "year": 2019,
    "genre": "Драма, Триллер",
    "actors": "",
    "poster": "",
    "link": "https://rutube.ru/video/0dea8a9a1c6b1441210f67f47e94d5b3/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/0dea8a9a1c6b1441210f67f47e94d5b3/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/0dea8a9a1c6b1441210f67f47e94d5b3/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-99cbed3d52bcae",
    "title": "Отрыв",
    "year": 2019,
    "genre": "Триллер",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/7f/90/7f90acce38a237208647783f312c225b.jpg",
    "link": "https://rutube.ru/video/760d253b7d0c41c17df97f305450e659/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/760d253b7d0c41c17df97f305450e659/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/760d253b7d0c41c17df97f305450e659/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-f89c0094b041f2",
    "title": "Союз зверей: Спасение двуногих",
    "year": 2019,
    "genre": "Мультфильм, Комедия, Приключения, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/f0/ac/f0acc567188a2d5536664392a9647c8f.jpg",
    "link": "https://rutube.ru/video/6a4feb175ed834375251ced50e84b858/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/6a4feb175ed834375251ced50e84b858/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/6a4feb175ed834375251ced50e84b858/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-7b10e24a14d312",
    "title": "Урфин Джюс возвращается",
    "year": 2019,
    "genre": "Мультфильм, Детский, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/bf/86/bf8697ad87a0136203cb8ee4c3c4f873.jpg",
    "link": "https://rutube.ru/video/99861da9f1c954aa2c5bc87ed8c4424b/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/99861da9f1c954aa2c5bc87ed8c4424b/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/99861da9f1c954aa2c5bc87ed8c4424b/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-b16e700317f4e9",
    "title": "История одного назначения",
    "year": 2018,
    "genre": "Драма",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/df/62/df627ac0e1a9250bdd565527e50976f1.jpg",
    "link": "https://rutube.ru/video/07e8a55f607178856bbe590d0a3efd58/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/07e8a55f607178856bbe590d0a3efd58/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/07e8a55f607178856bbe590d0a3efd58/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-75cb22ab03f59b",
    "title": "Решение о ликвидации",
    "year": 2018,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ae3/19hle5uvum4n0ml9o73brj3stkbj2ea6/71bfbd5e6160dc99be359e2b622b3820-_1_min.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240822",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/reshenie-o-likvidatsii/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240822",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=-dLBhMfVi3E",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "stv-f4c727164cce7b",
    "title": "Сердце мира",
    "year": 2018,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/dc/29/dc29732a84a004d3627f879d91a37a56.jpg",
    "link": "https://rutube.ru/video/6873aea8887ca712576614f6741b2486/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/6873aea8887ca712576614f6741b2486/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/6873aea8887ca712576614f6741b2486/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-f21979362a7079",
    "title": "Скиф",
    "year": 2018,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/b0/f5/b0f5b8054fd649fa8c75a084386062c1.jpg",
    "link": "https://rutube.ru/video/1ce238be7e2a0a8ef3fa99ddd4c117b8/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/1ce238be7e2a0a8ef3fa99ddd4c117b8/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/1ce238be7e2a0a8ef3fa99ddd4c117b8/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-34e4c0e6848bf5",
    "title": "Соната",
    "year": 2018,
    "genre": "Триллер",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/4d/7b/4d7bbc0f6418097e2326f73cf06557c9.jpg",
    "link": "https://rutube.ru/video/dd0b06d64278bf0cfc1bdecdb444550e/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/dd0b06d64278bf0cfc1bdecdb444550e/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/dd0b06d64278bf0cfc1bdecdb444550e/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-66a6fdcb028f0b",
    "title": "Анна Каренина. История Вронского",
    "year": 2017,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9e4/vucs6bjjilmos7k7mjb7mdlpr7u5sk0k/9583c6c5fcbfb283d61c81ecb1d42ec9-_1_-_1_min.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240809",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/anna-karenina-istoriya-vronskogo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240809",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=ijqwV4wje_E",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "stv-1529c016bdec40",
    "title": "Урфин Джюс и его деревянные солдаты",
    "year": 2017,
    "genre": "Мультфильм, Приключения, Детский, Семейный, Фэнтези",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/54/7c/547cf3caff5503218b9531b7195d0906.jpg",
    "link": "https://rutube.ru/video/27707ce25b7c673be52454562c082ed3/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/27707ce25b7c673be52454562c082ed3/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/27707ce25b7c673be52454562c082ed3/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-1f1208c22663b7",
    "title": "Волки и овцы: бе-е-е-зумное превращение",
    "year": 2016,
    "genre": "Мультфильм, Семейный, Комедия, Приключения",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/77/41/7741996d7f81d0a647f923d6d8985151.jpg",
    "link": "https://rutube.ru/video/c1781e8af3d08c362db3f7e01803f01f/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/c1781e8af3d08c362db3f7e01803f01f/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/c1781e8af3d08c362db3f7e01803f01f/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-9a9573b9a7a9fc",
    "title": "Последний рубеж",
    "year": 2016,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/97/38/973883f4120bb11738567adba3cd07ea.jpg",
    "link": "https://rutube.ru/video/e012064fc8fe25f5256e8798e74a5615/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/e012064fc8fe25f5256e8798e74a5615/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e012064fc8fe25f5256e8798e74a5615/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-6af6267003514d",
    "title": "Сдается дом со всеми неудобствами",
    "year": 2016,
    "genre": "Трагикомедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/05e/jkcppsc6yrz7cd0lo2mjjsfay4s945nk/9bebc7fc26bd39b66f53672be03c76b9.jpg",
    "link": "https://www.youtube.com/watch?v=uy2E5CRXlnA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sdaetsya-dom-so-vsemi-neudobstvami/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=uy2E5CRXlnA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "stv-58434a25a1a55d",
    "title": "Снежная королева 3. Огонь и лед",
    "year": 2016,
    "genre": "Мультфильм, Комедия, Приключения, Семейный, Фэнтези",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/8b/a5/8ba5dd8d55f8e3dc92a766c402cb2efa.jpg",
    "link": "https://rutube.ru/video/40ed3313183eaf2f1bb4e505eb6f1ffa/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/40ed3313183eaf2f1bb4e505eb6f1ffa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/40ed3313183eaf2f1bb4e505eb6f1ffa/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-c87c30f1ab6cf8",
    "title": "Добро пожаловать в рай",
    "year": 2015,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/3f/1e/3f1efc500e646ce98c8fdb4f8898fb6a.jpg",
    "link": "https://rutube.ru/video/8ded41390e3c3097958c0fdad046b31b/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/8ded41390e3c3097958c0fdad046b31b/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/8ded41390e3c3097958c0fdad046b31b/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-a42b4210f7e5b3",
    "title": "Дорога на Берлин",
    "year": 2015,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f46/24ytb78abydp4ne01jxbkfe7kezm7u66/69f2726e47de5cb5577d162b53b89dcd.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240823",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/doroga-na-berlin/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240823",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=DjHTWMP_T1U",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "stv-13dbfa2d3fe900",
    "title": "Йоко и друзья",
    "year": 2015,
    "genre": "Мультфильм, Детский",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/5e/f1/5ef18eaefd22c4280da27d5247896acd.jpg",
    "link": "https://rutube.ru/video/cb092b47d7a6fd535dedfc33bf9a0e26/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/cb092b47d7a6fd535dedfc33bf9a0e26/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/cb092b47d7a6fd535dedfc33bf9a0e26/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-1e3c5890625ee2",
    "title": "Пионеры-герои",
    "year": 2015,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/5a/6e/5a6e54e6d6cf4ccd4393785e5c0d5813.jpg",
    "link": "https://rutube.ru/video/9fd06596a2e6188e9460111964c4e7fd/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/9fd06596a2e6188e9460111964c4e7fd/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/9fd06596a2e6188e9460111964c4e7fd/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-4bc826024a318e",
    "title": "Снежная королева 2: Перезаморозка",
    "year": 2015,
    "genre": "Мультфильм, Фэнтези, Приключения, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/1f/bf/1fbff4862766ae842eb72b9b4347bd95.jpg",
    "link": "https://rutube.ru/video/18291888b4c52dd9a867af2d4f27d39c/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/18291888b4c52dd9a867af2d4f27d39c/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/18291888b4c52dd9a867af2d4f27d39c/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-e460491a80a758",
    "title": "Неправильные копы",
    "year": 2014,
    "genre": "Комедия, Криминал",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-12/fd/f7/fdf7c81a7e5bedc0b39d3c170ce80ede.jpg",
    "link": "https://rutube.ru/video/f4d23295d84671286b0040e2659d15ab/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/f4d23295d84671286b0040e2659d15ab/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/f4d23295d84671286b0040e2659d15ab/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-da968513759b44",
    "title": "Я не вернусь",
    "year": 2014,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/58/31/58317feab7b8357867e6deaec96ae762.jpg",
    "link": "https://rutube.ru/video/249d34cc56bcc3514639cc4ba8bc25eb/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/249d34cc56bcc3514639cc4ba8bc25eb/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/249d34cc56bcc3514639cc4ba8bc25eb/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-110d59b3b537dc",
    "title": "Зип и Зап. Клуб стеклянных шариков",
    "year": 2013,
    "genre": "Комедия, Приключения, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/da/9d/da9d5f22683f644f19dadf5662f1b0ae.jpg",
    "link": "https://rutube.ru/video/e43501538c89a02ade717debdca4b48c/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/e43501538c89a02ade717debdca4b48c/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e43501538c89a02ade717debdca4b48c/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-1e13f82f73cc1f",
    "title": "Ку! Кин-дза-дза",
    "year": 2013,
    "genre": "Мультфильм, Фантастика, Комедия",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/fc/a8/fca8ec5c5b095446e602e44cefa7e300.jpg",
    "link": "https://rutube.ru/video/1173aac6c75e0458426640ba5dcbdfde/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/1173aac6c75e0458426640ba5dcbdfde/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/1173aac6c75e0458426640ba5dcbdfde/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-e0cdabd3f16231",
    "title": "Маруся",
    "year": 2013,
    "genre": "Драма",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/07/c9/07c9c3cb2b5d85491b30b46e31812371.jpg",
    "link": "https://rutube.ru/video/7e65d623a03673681c4e47f06b4ad95e/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/7e65d623a03673681c4e47f06b4ad95e/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/7e65d623a03673681c4e47f06b4ad95e/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-e240eea392cf73",
    "title": "Белый Тигр",
    "year": 2012,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/683/zpah1eyu03g44h51jjvun0a276m2fdmr/de299c797d7df6c8f56beb930a6ea95d.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240805",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/belyy-tigr/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240805",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=G-z1-uHyaus",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "stv-415f1e062fa100",
    "title": "Джунгли",
    "year": 2012,
    "genre": "Мелодрама, Комедия, Приключения",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/4d/77/4d773d5db8aa1b3b731521372d6715cc.jpg",
    "link": "https://rutube.ru/video/e171d9d10165dd07c42a8d33f4a145f7/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/e171d9d10165dd07c42a8d33f4a145f7/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e171d9d10165dd07c42a8d33f4a145f7/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-35dff66df9a90d",
    "title": "Как назло Сибирь",
    "year": 2012,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/52/e2/52e21a6d63b5b34df7932fa61fea3831.jpg",
    "link": "https://rutube.ru/video/725c540d7702763d86f3ed5f3c0abf85/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/725c540d7702763d86f3ed5f3c0abf85/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/725c540d7702763d86f3ed5f3c0abf85/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-f6c070d8c63cc9",
    "title": "Любовь в СССР",
    "year": 2012,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/491/aq90oiw7gwxibs9rali680ri2xw3bhso/8a4e1816b8e4f425c32b7ad117ccc01f_min.jpg",
    "link": "https://rutube.ru/video/84936a4a7e583599f9499267745cd3d3/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lyubov-v-sssr/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/84936a4a7e583599f9499267745cd3d3/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240808",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=ZYzLxPHv4d8",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "stv-ec6322cedb6e2c",
    "title": "Снежная королева",
    "year": 2012,
    "genre": "Мультфильм, Фэнтези, Приключения, Семейный",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/cb/e0/cbe0b539518d9e7b378672288f9cd748.jpg",
    "link": "https://rutube.ru/video/84b3e8a279ef0a9f263ed4895b809116/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/84b3e8a279ef0a9f263ed4895b809116/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/84b3e8a279ef0a9f263ed4895b809116/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-facb970d043eac",
    "title": "Экспат",
    "year": 2012,
    "genre": "Боевик, Триллер",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/ff/a3/ffa3795b70cdecab28f97f3d5adebcbc.jpg",
    "link": "https://rutube.ru/video/4e0bf0af91cdf146f82742a7c9494f98/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/4e0bf0af91cdf146f82742a7c9494f98/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/4e0bf0af91cdf146f82742a7c9494f98/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-315fc69263d5a9",
    "title": "Джок",
    "year": 2011,
    "genre": "Мультфильм, Комедия, Детский, Приключения, Семейный, Вестерн",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/c4/fa/c4fafcb76eb26ac6301ce695e321cbd1.jpg",
    "link": "https://rutube.ru/video/f764522e8235863c8034e3cd09ef3e19/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/f764522e8235863c8034e3cd09ef3e19/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/f764522e8235863c8034e3cd09ef3e19/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-5c5440f4387fd6",
    "title": "Дочь якудзы",
    "year": 2010,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/c7/5a/c75af3f4bb0b8880e3dcc07caff90683.jpg",
    "link": "https://rutube.ru/video/c66e0a0e5fc2e099fbca3d0b0e2bec03/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/c66e0a0e5fc2e099fbca3d0b0e2bec03/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/c66e0a0e5fc2e099fbca3d0b0e2bec03/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-223b5d06300685",
    "title": "Кочегар",
    "year": 2010,
    "genre": "Драма, Криминал",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-10/f1/bb/f1bb446e6a608b4dd63ac40d86c9f646.jpg",
    "link": "https://rutube.ru/video/0082da26565ddcf3558471c4c3b6a641/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/0082da26565ddcf3558471c4c3b6a641/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/0082da26565ddcf3558471c4c3b6a641/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-15b1d57d35d2bd",
    "title": "Палата №6",
    "year": 2009,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/65b/12b0qltwrnud86gyj7m39sbvk8yrgtfm/0bf1740878005919238d39089ae65f82.jpg",
    "link": "https://rutube.ru/video/48be756b83375cacdb5a9b6bb81b0e89/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/palata-6/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/48be756b83375cacdb5a9b6bb81b0e89/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240794",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=7lDz_9RW5zA",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-136259f3d30334",
    "title": "Исчезнувшая империя",
    "year": 2007,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/883/ukpxymd4hya6j1n8cednjhi8duzn6pjs/eab228615bed30c8b3bf534a10e84593.jpg",
    "link": "https://rutube.ru/video/ea0df4d7b51ab0de57c92defee411054/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ischeznuvshaya-imperiya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/ea0df4d7b51ab0de57c92defee411054/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240793",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=Rfrmzk2zrTA",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "stv-daecffc5b15bb8",
    "title": "Кремень",
    "year": 2007,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/67/5e/675ef9b33b9a8adc3ef03d8486b30f8b.jpg",
    "link": "https://rutube.ru/video/414a004f1ead2efbe44ed08ef77b54a9/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/414a004f1ead2efbe44ed08ef77b54a9/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/414a004f1ead2efbe44ed08ef77b54a9/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-735a8672b12313",
    "title": "Монгол",
    "year": 2007,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/7f/16/7f160eb3aa4207a01d9d4df84bbb9be0.jpg",
    "link": "https://rutube.ru/video/5ac4face5bb072d7a25666ec67192029/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/5ac4face5bb072d7a25666ec67192029/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5ac4face5bb072d7a25666ec67192029/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-7fe911f263b23f",
    "title": "Бумер. Фильм Второй",
    "year": 2006,
    "genre": "Драма, Криминал",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-12/fa/35/fa354234d13c06cdd39e664560f00b1d.jpg",
    "link": "https://rutube.ru/video/5aec2160c3bc99b5eff446c7d8636a33/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/5aec2160c3bc99b5eff446c7d8636a33/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5aec2160c3bc99b5eff446c7d8636a33/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-68649686d375f1",
    "title": "Жмурки",
    "year": 2005,
    "genre": "Комедия, Криминал",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-05/06/7f/067f4a0643c93c6fba124436969216c5.jpg",
    "link": "https://rutube.ru/video/ee5e91ee90377d6029163fce6d3574ea/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/ee5e91ee90377d6029163fce6d3574ea/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/ee5e91ee90377d6029163fce6d3574ea/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-3b0ec57f58370d",
    "title": "Чудная долина",
    "year": 2005,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-06/2e/fd/2efd987dee8a3a0854a59a1f0cd55551.jpg",
    "link": "https://rutube.ru/video/954e7768f328abcaffa20be9d7ea76f2/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/954e7768f328abcaffa20be9d7ea76f2/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/954e7768f328abcaffa20be9d7ea76f2/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-743264488c1c20",
    "title": "Всадник по имени Смерть",
    "year": 2004,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/92b/8ukfws9404rsa6r0vw1a821hrjovzfix/d4c2783ae1c3770ffbac0203f017b12f.jpg",
    "link": "https://rutube.ru/video/5c68e7af4a9ffb61b2dc99548fdae625/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vsadnik-po-imeni-smert/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5c68e7af4a9ffb61b2dc99548fdae625/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240792",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=v83jD-ccNTU",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "stv-ed8dd066cd2977",
    "title": "Шиzа",
    "year": 2004,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/82/ac/82ac50d987258b11cbb9e44dc0cd98ef.jpg",
    "link": "https://rutube.ru/video/ea5f84a0d969fde585416118ea0bef9e/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/ea5f84a0d969fde585416118ea0bef9e/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/ea5f84a0d969fde585416118ea0bef9e/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-6ce41e95205152",
    "title": "Бумер",
    "year": 2003,
    "genre": "Криминал, Драма",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-12/56/93/569314fb6db1773ae9b0f97570445ad8.jpg",
    "link": "https://rutube.ru/video/c40996fa0ecabf588c3db63366fc9bdf/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/c40996fa0ecabf588c3db63366fc9bdf/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/c40996fa0ecabf588c3db63366fc9bdf/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-a89c7a8e4c4452",
    "title": "Звезда",
    "year": 2002,
    "genre": "Драма, Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/dfa/3i01zv85v0rmwdjbskn6sib8msfprev3/77494984e70bf9fd34a0848e95d8cfd1.jpg",
    "link": "https://www.youtube.com/watch?v=vcGC2JDh-pc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zvezda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vcGC2JDh-pc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "stv-d7c3687b078f74",
    "title": "Медвежий поцелуй",
    "year": 2002,
    "genre": "Фильм",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-09/ae/b7/aeb7cb40e8b43633d1e587bf8c9e28ea.jpg",
    "link": "https://rutube.ru/video/e98075faf4ad0ec7daf75a596f9c2a1a/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/e98075faf4ad0ec7daf75a596f9c2a1a/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e98075faf4ad0ec7daf75a596f9c2a1a/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "stv-fe9006c3fa76fc",
    "title": "Сестры",
    "year": 2001,
    "genre": "Драма, Криминал",
    "actors": "",
    "poster": "",
    "link": "https://rutube.ru/video/08d27e7879338705eeb39b67435f2055/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/08d27e7879338705eeb39b67435f2055/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/08d27e7879338705eeb39b67435f2055/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "tt0261435",
    "imdbId": "tt0261435",
    "title": "Яды, или Всемирная история отравлений",
    "originalTitle": "Yady, ili vsemirnaya istoriya otravleniy",
    "year": 2001,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0261435/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/dfc38c56d05a6efedf8be2701c378738/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/dfc38c56d05a6efedf8be2701c378738/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240830",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=mLVwmY527TU",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-173541cd992767",
    "title": "Кадриль",
    "year": 1999,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/68d/u0n7medlqtm3ol9r689pnl3gz6ny322v/images.jpeg",
    "link": "https://www.youtube.com/watch?v=xTSppgrbhFE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kadril/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=xTSppgrbhFE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-97b5823ee3fabb",
    "title": "Китайский сервиз",
    "year": 1999,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ae2/3z1j6papl8bimwd0ujvo7zov0d81eiav/c0cb8bace2403ae63565ed746c8edd2f.jpg",
    "link": "https://www.youtube.com/watch?v=7dhXHN-Jsws",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kitayskiy-serviz/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7dhXHN-Jsws",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8b1fa518a25115",
    "title": "Цветы от победителей",
    "year": 1999,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d31/h0657kjpkjofmkt6cbmhu8vc2drochvd/2a5bfc012785a4b36f623a2b30d339c5.jpg",
    "link": "https://vkvideo.ru/video-20286388_456241115",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tsvety-ot-pobediteley/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456241115",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=V23ErtWVtyo",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0be9e7b850d0ca",
    "title": "Кто, если не мы",
    "year": 1998,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/338/rs8ox2wtiaj65s6t6uic61yr0qkth8r4/600x900.jpg",
    "link": "https://rutube.ru/video/1f97873ee1045a537ab5ca69a9f03b65/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kto-esli-ne-my/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/1f97873ee1045a537ab5ca69a9f03b65/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240814",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=1pLS_NZS4mA",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c20c9cdb5039e9",
    "title": "Любовь зла…",
    "year": 1998,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/458/aqepkfeuhfkn3fsmf4sa1wv5mmjgy2zp/e43e4532634a55afaa025a9f7943408f.jpg",
    "link": "https://www.youtube.com/watch?v=HBaB4k0L1yE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lyubov-zla/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HBaB4k0L1yE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5c394d55ff6360",
    "title": "Незримый путешественник",
    "year": 1998,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/adf/h6tqwwdra8afc0hi3wapga2x0d6zse7j/c514d4923bdb4dcc37b72c1369b807b4.jpg",
    "link": "https://www.youtube.com/watch?v=sHcgOOPyMZE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nezrimyy-puteshestvennik/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=sHcgOOPyMZE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-07db1f5132215b",
    "title": "Привет от Чарли-трубача",
    "year": 1998,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/03b/mm9opy7btohjywhklftph681anqw1y1i/bde0e1691397a97c615332b988a96b89.jpg",
    "link": "https://www.youtube.com/watch?v=tFEpr2f_WWg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/privet-ot-charli-trubacha/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=tFEpr2f_WWg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "stv-001c984f46b817",
    "title": "Брат",
    "year": 1997,
    "genre": "Драма, Криминал, Боевик",
    "actors": "",
    "poster": "https://pic.rtbcdn.ru/video/2026-11-10/ce/dd/cedda9ad2ccc78878ed88b7642373eee.jpg",
    "link": "https://rutube.ru/video/1aa033c97e2f77359c63411497a9478f/",
    "sourceLabel": "СТВ · Rutube",
    "sourcePage": "https://rutube.ru/video/1aa033c97e2f77359c63411497a9478f/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/1aa033c97e2f77359c63411497a9478f/",
        "provider": "rutube",
        "label": "СТВ · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-71126204ad5169",
    "title": "Дети понедельника",
    "year": 1997,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b6d/ofmt7xslp0gdo6gephqfszcn7rdjhug7/Deti-ponedelnika-poster.jpg",
    "link": "https://www.youtube.com/watch?v=nQwVt2ayiR8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/deti-ponedelnika/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=nQwVt2ayiR8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0aee1555268714",
    "title": "Полицейские и воры",
    "year": 1997,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/7d0/jp46vyzstkikjcq3ceibdc3lz4prybr5/60a0af2947dd428933f86d63a6d5f8bd.jpg",
    "link": "https://www.youtube.com/watch?v=MLnvSM7xplY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/politseyskie-i-vory/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=MLnvSM7xplY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-45d7913ceb4890",
    "title": "Россия, которую мы потеряли",
    "year": 1992,
    "genre": "Публицистический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9a8/scvxe281g5u1svah4pdt2domy8w8kx3i/ac0f0784fa0a730520714df10649c8ac.jpg",
    "link": "https://www.youtube.com/watch?v=5Aygl7ybmlg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/rossiya-kotoruyu-my-poteryali/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=5Aygl7ybmlg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a291aa757c7107",
    "title": "Мигранты",
    "year": 1991,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cd9/0st9ep7p80gqckvzwtzv1l3qizlm3aq4/7d1842f1ef8c00f001b7746c766b88c7.jpg",
    "link": "https://www.youtube.com/watch?v=kw-11aFdd7U",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/migranty/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kw-11aFdd7U",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-02aacb08474f7d",
    "title": "Мышеловка",
    "year": 1990,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a15/krfj85p5bs5dkknr3tuo47eo6i7ruiym/5080083ed4d276442c1cca62292a406c.jpg",
    "link": "https://www.youtube.com/watch?v=rb5X69imri8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/myshelovka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=rb5X69imri8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-11062575c26a87",
    "title": "Неизвестные страницы из жизни разведчика",
    "year": 1990,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/151/fmvew4gq72k71y4k63ee18dhwaee5399/79ea89d9d993bb0ce78307f1a7c7413a.jpg",
    "link": "https://www.youtube.com/watch?v=ocw8uK9BntY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/neizvestnye-stranitsy-iz-zhizni-razvedchika/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ocw8uK9BntY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0098958",
    "imdbId": "tt0098958",
    "title": "По прозвищу «Зверь»",
    "originalTitle": "His Nickname Is Beast",
    "year": 1990,
    "genre": "Боевик, Криминал",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0098958/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/f9fddf8e570a62c744b20459f7ba9209/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/f9fddf8e570a62c744b20459f7ba9209/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-50ad40a930c991",
    "title": "Шапка",
    "year": 1990,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1d0/2otwag11i44uhdvz9149c93e2znqyj8o/1ec79eb1d0f5a7b31b75dee2a224eba2.jpg",
    "link": "https://www.youtube.com/watch?v=zLPhm6Cd0XE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/shapka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=zLPhm6Cd0XE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1243e604693c86",
    "title": "Авария - дочь мента",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6ea/yuj6vurut9mstu5icm7ex8uyhblpuxy1/3c1c34993677f89a7ef9f8888ab2bd5f-_1_-_1_min.jpg",
    "link": "https://www.youtube.com/watch?v=M5xA3aT0Adc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/avariya-doch-menta/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=M5xA3aT0Adc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-02af4e1a49ed44",
    "title": "Беспредел",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f1a/4lu85c9v4f9axh12bpg10hz1o0gy9f79/d568ce7211bde364bbf05008417fb961.jpg",
    "link": "https://www.youtube.com/watch?v=4lqRM_daZdQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bespredel/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=4lqRM_daZdQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a73dc2c48e749f",
    "title": "Брызги шампанского",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c61/2bmjwz7lyvrr5j7gurezjzo3ro5l3whi/2dae5b9fe3391720cc87621c355dfc6f.jpg",
    "link": "https://www.youtube.com/watch?v=NGVWZhnEwqg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bryzgi-shampanskogo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=NGVWZhnEwqg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-25ca4f6555c1b0",
    "title": "Две стрелы",
    "year": 1989,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/10e/8njnl10bn5a8v4wnmehpv71ud6kpuaw5/c23084256b5e5ca31a0e4b72e5fc6939.jpg",
    "link": "https://www.youtube.com/watch?v=fr-KJOymhAQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dve-strely/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=fr-KJOymhAQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fb65331a6e5f97",
    "title": "Делай - раз!",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/92d/e87cujem5h7174c2zcoc6j4b8t7ljca4/b5e684f5b392bebb34525970ba7cb411.jpg",
    "link": "https://www.youtube.com/watch?v=vOGM8FGEMz8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/delay-raz/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vOGM8FGEMz8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4cdf6e3081b137",
    "title": "Жизнь по лимиту",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1ce/dcehm4ovfs2zpfoypvtn6zcse457yy30/97b5b131809ab88e0df402c496ad938b.jpg",
    "link": "https://www.youtube.com/watch?v=6xfeqnl4Thk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhizn-po-limitu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=6xfeqnl4Thk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ca9b84a87f3a6e",
    "title": "Загадка Эндхауза",
    "year": 1989,
    "genre": "Криминальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/105/6apg37b80jbwgg6z4q74y4quyjn5l4ug/9690f4c9c80502424733fae226b941ab.jpg",
    "link": "https://www.youtube.com/watch?v=arNuZjBpzSo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zagadka-endkhauza/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=arNuZjBpzSo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-33aebd79186426",
    "title": "Интердевочка",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d57/tv6rakxlroejfo6whave3avc5569nyqf/5fead6379f68e19ff04ab04263bfabc2.gif",
    "link": "https://www.youtube.com/watch?v=nZq8ldLLcfo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/interdevochka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=nZq8ldLLcfo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d74cf03a3d5ce2",
    "title": "Комедия о Лисистрате",
    "year": 1989,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c47/ovviyejyaool2oy5hw7nc8773g0gs9eo/dbcd19c401364b9e00a021bb32a87aea-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=zfXj6PjykJ4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/komediya-o-lisistrate/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=zfXj6PjykJ4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a6aeede97233f7",
    "title": "Криминальный квартет",
    "year": 1989,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/dd6/bml3hy3jz2zhcfaxz4i7cppydi5ljnkr/0acaa8ecb8d1b5dda8b1c30e8b2b6339.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240772",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kriminalnyy-kvartet/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240772",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=pj0ZGzZWOlo",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d43e329a209278",
    "title": "Леди Макбет Мценского уезда",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cc1/jimdfh2hn9ngbaf9dvxy6caswlfo3rdl/0b30035d992226dcdd4e0f3ef1ec69f4.jpg",
    "link": "https://www.youtube.com/watch?v=5-lqqfCZydU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ledi-makbet-mtsenskogo-uezda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=5-lqqfCZydU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2fb67412bec1b7",
    "title": "Лестница",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0cf/izfoo95drpy4rru9d2sgyo6s5a0p4kce/1920x_25_.jpg",
    "link": "https://rutube.ru/video/d3c721770f281c561e261bb3d2353ca6/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lestnitsa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/d3c721770f281c561e261bb3d2353ca6/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240773",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=cr-WmROmts8",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-41f88da53d508b",
    "title": "Процесс",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2f5/z47srkljhlvb8e3ckymrvcbh3jnl7vvy/82b9a8b06f57f3bd6f6ba8e27bd91b30.jpg",
    "link": "https://www.youtube.com/watch?v=AOhxBA8RdjQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/protsess/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=AOhxBA8RdjQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c9ebec99c99a89",
    "title": "Рок и фортуна",
    "year": 1989,
    "genre": "Документальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8df/u7xjdwsi421fhaaqsq9g2swuo7o1ntuc/98745dcf7d58c45989db9f4be1d9bab9.jpg",
    "link": "https://www.youtube.com/watch?v=FIP4ROGaRDU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/rok-i-fortuna/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=FIP4ROGaRDU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-529ebd6e6c335f",
    "title": "Утоли моя печали",
    "year": 1989,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/75f/euu801kb89y024fsy1h8bubh8iyujvsq/4ed133b3b16ee80dd0db1ff3946ba263.jpg",
    "link": "https://www.youtube.com/watch?v=22IaHJJ4p0s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/utoli-moya-pechali/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=22IaHJJ4p0s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c27463dafb960d",
    "title": "Аэлита, не приставай к мужчинам",
    "year": 1988,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3b3/o8uyx8jtbr519yztfiuxe2f4n70ebdt1/34e830b6a3c66a436299b0b8cbc25a10-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=QZNBUKzsPLE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/aelita-ne-pristavay-k-muzhchinam/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=QZNBUKzsPLE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f76e6e43382430",
    "title": "Долой коммерцию на любовном фронте",
    "year": 1988,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/fbe/9294zf1r6uu839i0ef6d7yf1zosdit0v/b34df3b58d0baba09b0615ad52551bc0.jpg",
    "link": "https://www.youtube.com/watch?v=uDvMg-kP3gA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/doloy-kommertsiyu-na-lyubovnom-fronte/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=uDvMg-kP3gA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2883292104c118",
    "title": "Дорогая Елена Сергеевна",
    "year": 1988,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/513/epf0z4g5le02wjup2shs4jhls2ad6kur/1920x_1_.jpg",
    "link": "https://www.youtube.com/watch?v=pKJJRJcRaDw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dorogaya-elena-sergeevna/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=pKJJRJcRaDw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1a7ca6068a7a46",
    "title": "Жена керосинщика",
    "year": 1988,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/fc8/4fc3ip7tsmhe5n0kbei0t2usloi7u8vh/c81cc5a45eafd0f3f3e93b846b2c8738.jpg",
    "link": "https://rutube.ru/video/8a7cfdf45c6ce53b7174528ac5d21edf/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhena-kerosinshchika/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/8a7cfdf45c6ce53b7174528ac5d21edf/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240852",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=NulxXOROKWw",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-43ee0bf23d5693",
    "title": "История одной бильярдной команды",
    "year": 1988,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9fc/92pirzpi5d3gqo6d5t7ywlx8rqc1636t/5f9a6c25eb20f768ddf989e6a3c50af0.jpg",
    "link": "https://www.youtube.com/watch?v=LJ1s8Esuyfw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/istoriya-odnoy-bilyardnoy-komandy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=LJ1s8Esuyfw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4a8b5ab3cd72df",
    "title": "Куколка",
    "year": 1988,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/205/0iqt5wqqtcilbmnw0tr9p09igwqj7aqi/5fb256db0b5c04a12c0a7091c6e69c67.jpg",
    "link": "https://www.youtube.com/watch?v=-mcLhNOgrKg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kukolka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=-mcLhNOgrKg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ea3e0e9f8e4a9b",
    "title": "Приключения Квентина Дорварда, стрелка королевской гвардии",
    "year": 1988,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0dc/7dpft2d55lmo8xxz8nopa3e1e6smc4rv/381d9e69c23db28a5c55dab4813e159a.jpg",
    "link": "https://www.youtube.com/watch?v=LWtM1fqTFNA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/priklyucheniya-kventina-dorvarda-strelka-korolevskoy-gvardii/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=LWtM1fqTFNA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d96edc433e4afa",
    "title": "Тугой узел",
    "year": 1988,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ddd/96l7k702tam00gzsgd7u2ip6hvix3g5l/67bff50f7629f272024d013655ba887e-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=taEIXfHTMJw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tugoy-uzel/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=taEIXfHTMJw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f2787a3b0f2564",
    "title": "Фантазёр",
    "year": 1988,
    "genre": "Музыка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b5b/zxl8avbgjmgn31a2yad90mug2ctphr42/3c5d49fabc89abedbcdb5de35ab88f60.jpg",
    "link": "https://www.youtube.com/watch?v=rRB9lCdBBMo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/fantazyer/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=rRB9lCdBBMo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6a0cf484e10b7a",
    "title": "Шаг",
    "year": 1988,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0d3/yurz2t1bp0hq7145r0bul5jljsiudvyf/185cdbf4a934fe293e878e21fc120fdc.jpg",
    "link": "https://www.youtube.com/watch?v=KHlBy1DJBfA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/shag/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=KHlBy1DJBfA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d8ecd8be6fc8b0",
    "title": "Акция",
    "year": 1987,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/aaf/49slixy7xqdupjier6cv3jnu3wzcyqz6/2cbd73f5f145471496d118f55cd417c8-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=1bwj6P5Bg_I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/aktsiya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=1bwj6P5Bg_I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a2b9458979ace8",
    "title": "Амуланга",
    "year": 1987,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/89c/85rvbtpz9lflj9clyzcmgzali3xjb7t8/16675a98d141004c856f2afd316e599a.jpg",
    "link": "https://www.youtube.com/watch?v=xl4a9LozJ8I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/amulanga/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=xl4a9LozJ8I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ab2d3673950be6",
    "title": "Без солнца",
    "year": 1987,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/22e/z1nxv8v297cut766lgkgl24fnp1k4kah/27a5086811587a33080157bc7f7c0538.jpg",
    "link": "https://www.youtube.com/watch?v=Q5oLN-l27jM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bez-solntsa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Q5oLN-l27jM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-28b8ca3ef5b5eb",
    "title": "Где находится Нофелет?",
    "year": 1987,
    "genre": "Комедия, Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9ab/nwkcxnui0m72e6m2s9w9g394xtpn8dfo/561b06442f50ca345192773180583480.jpg",
    "link": "https://www.youtube.com/watch?v=MS9Mq2ZfW1s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/gde-nakhoditsya-nofelet/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=MS9Mq2ZfW1s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5ed083ef7493a7",
    "title": "Друг",
    "year": 1987,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6d1/q04tp7u9ab0vtm279v0k9uc13jjkg8kd/e4f3b12f64567ddfab35a83b6d3d4faa.jpg",
    "link": "https://www.youtube.com/watch?v=GXX4y5Etxv8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/drug/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GXX4y5Etxv8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9365b806405803",
    "title": "Забытая мелодия для флейты",
    "year": 1987,
    "genre": "Фильм",
    "actors": "",
    "poster": "",
    "link": "https://rutube.ru/video/a0ca452d03459724da4073233dffe314/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/a0ca452d03459724da4073233dffe314/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-3417ea147ec9ca",
    "title": "Ночной экипаж",
    "year": 1987,
    "genre": "Драма, Криминальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/955/bjfdfr0rronkiqobavw3ixeg1dj49raf/69538f43d05099a824de56135ff31b59.jpg",
    "link": "https://www.youtube.com/watch?v=yUdHdfqIPdY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nochnoy-ekipazh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=yUdHdfqIPdY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0300365",
    "imdbId": "tt0300365",
    "title": "Причалы",
    "originalTitle": "Prichaly",
    "year": 1987,
    "genre": "Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0300365/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/46077646e8d393fac56a4a1ca64b9619/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/46077646e8d393fac56a4a1ca64b9619/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-583867b5a6ad93",
    "title": "Прощай, шпана замоскворецкая",
    "year": 1987,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2c4/ek8j4bk3aqwx0mrwnp4ngq6edwhtlgj2/SHpana_plakat.jpg",
    "link": "https://www.youtube.com/watch?v=ksJrA31bdNk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/proshchay-shpana-zamoskvoretskaya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ksJrA31bdNk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c118572c819434",
    "title": "Раз на раз не приходится",
    "year": 1987,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/84e/1ls63hq1lpmdu7yvgj6mvhbr27jh7bxz/1920x_12_.jpg",
    "link": "https://www.youtube.com/watch?v=StAibxiC6Uk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/raz-na-raz-ne-prikhoditsya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=StAibxiC6Uk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-59f418301f4f7b",
    "title": "Сад желаний",
    "year": 1987,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a81/jwpv6wty329ek0iyq2ejsz7jcvph2569/5b918eae15135b9b354d423fafd12d33.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240631",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sad-zhelaniy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240631",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=edyYzWUDT1s",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5eeeeed22487cf",
    "title": "Человек с бульвара Капуцинов",
    "year": 1987,
    "genre": "Музыка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/257/eqo7gtoxtozzez4z4btqa28rqmakmq42/0758167977b13612ef106f9c2e1e691d.jpg",
    "link": "https://www.youtube.com/watch?v=4JZzsIncaVo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chelovek-s-bulvara-kaputsinov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=4JZzsIncaVo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c9f923e01b92f9",
    "title": "Шантажист",
    "year": 1987,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f54/17c5jijin0p3029f4x0gm51urg94ze0g/061c2443ea677415fbde8d3343d491e5.jpg",
    "link": "https://www.youtube.com/watch?v=u4BgUGhSjnM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/shantazhist/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=u4BgUGhSjnM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-dd29d1cb83817f",
    "title": "Без срока давности",
    "year": 1986,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a27/u20gnxydyvmh8bfm9pq5o2uuusslr0fv/1920x-_36_.webp",
    "link": "https://www.youtube.com/watch?v=zahYGAmXrFo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bez-sroka-davnosti/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=zahYGAmXrFo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-cd9d0955e7a200",
    "title": "Борис Годунов",
    "year": 1986,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/86c/5ol82gaglscmcdevj918ey9rzl27twrj/d8326afdbdadf06957ebaf707ed7a09a.jpg",
    "link": "https://www.youtube.com/watch?v=41B6WMx8zKQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/boris-godunov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=41B6WMx8zKQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "kin-dza-dza",
    "imdbId": "tt0091341",
    "title": "Кин-дза-дза!",
    "year": 1986,
    "genre": "Фантастика",
    "actors": "Станислав Любшин, Евгений Леонов, Юрий Яковлев",
    "poster": "https://images.metahub.space/poster/small/tt0091341/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/66de52b90e55c530e43c8c62bbd8a7aa/",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kin-dza-dza/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/66de52b90e55c530e43c8c62bbd8a7aa/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://www.youtube.com/watch?v=EYHv8eJrW2Y",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-bc1a1dc8e8f4a8",
    "title": "Лермонтов",
    "year": 1986,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/538/6acdf6h24h5908cby4968zfxn2fpkw5c/Lermontov-pstr.jpg",
    "link": "https://www.youtube.com/watch?v=KicwbmKIq4I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lermontov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=KicwbmKIq4I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-38e7fd14a35b4f",
    "title": "Мы веселы, счастливы, талантливы!",
    "year": 1986,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/412/mkclnp99j1dztq08050lcj5jb5p85kz6/1f8e0b734821b7c40863f32143c14a87.jpg",
    "link": "https://www.youtube.com/watch?v=QGfphRdnF5s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/my-vesely-schastlivy-talantlivy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=QGfphRdnF5s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e68feba0659fac",
    "title": "Обида (1986)",
    "year": 1986,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ac3/vaegg6uif5p7xulzt85cwv337l795uiq/d674cdb21c60597665208d5885c43a2b.jpg",
    "link": "https://www.youtube.com/watch?v=cKabzvAB3z0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/obida-1986/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=cKabzvAB3z0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3339340cc81873",
    "title": "Перехват",
    "year": 1986,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/7c3/e133r8m08ax1a9lmia2ghkbrxpl8j1dc/8873bcece489446697724290f8592c74.jpg",
    "link": "https://www.youtube.com/watch?v=ZNBEu74iiY8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/perekhvat/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ZNBEu74iiY8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e80670a05f6e13",
    "title": "Путешествие месье Перришона",
    "year": 1986,
    "genre": "Музыка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b87/jfbewhl31hku2mzbiydswyafvx8wszk4/6072acc355f0b64748b9e0e2e6f03523.jpg",
    "link": "https://www.youtube.com/watch?v=qfvu10iGQFE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/puteshestvie-mese-perrishona/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qfvu10iGQFE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9f5e544badaa0b",
    "title": "Рысь возвращается",
    "year": 1986,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/365/18tvgp7fafuawh8uv8jrepxx78t0fx0w/01febf617f77a03b3590f20481cc3258.jpg",
    "link": "https://www.youtube.com/watch?v=uyRVDmTe18M",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/rys-vozvrashchaetsya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=uyRVDmTe18M",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-67786ab149b39d",
    "title": "Соучастие в убийстве",
    "year": 1986,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/944/uw55agtule9u1aa5tvyr2q4dr4jp4837/1920x-_33_.webp",
    "link": "https://www.youtube.com/watch?v=at62cd31GJE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/souchastie-v-ubiystve/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=at62cd31GJE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f3f6f669bdb643",
    "title": "Хорошо сидим!",
    "year": 1986,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/951/ugv0lxaojlpcb42mc3e8a15sme0twqkx/56c5a11431751a11822671755eb2d76b.jpg",
    "link": "https://www.youtube.com/watch?v=vycOc8J6avQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/khorosho-sidim/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vycOc8J6avQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c6c14c71b31dc5",
    "title": "Чегемский детектив",
    "year": 1986,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/275/a7hmu0luj7p81fmasgbkl1811nl7n0o4/174f01a145f74037cca7a9b2f2a97dcd.jpg",
    "link": "https://www.youtube.com/watch?v=TJt69rFn12I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chegemskiy-detektiv/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=TJt69rFn12I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-300792bb97cff2",
    "title": "Ягуар",
    "year": 1986,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8ac/2a4blm3q61zaznz8fdwbfl1y14oq70lu/d77d3c6009e6504e35e7ee2f1f1eb29b.jpg",
    "link": "https://www.youtube.com/watch?v=GIjLKEXMV_4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/yaguar/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GIjLKEXMV_4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e95cd70f8c4407",
    "title": "Вариант \"Зомби\"",
    "year": 1985,
    "genre": "Фантастика",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6c1/4tzk02culctatcoohyc80pmenx3cova3/972642119464821fc10e0534ffb54e46.jpg",
    "link": "https://www.youtube.com/watch?v=NRiEZynk6FI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/variant-zombi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=NRiEZynk6FI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ed1879c9dbf1a5",
    "title": "Законный брак",
    "year": 1985,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/110/j3qszywcj9bsz30qunmhw68jdqece8cs/51829d6de75875ed54ba19e495c81a0f.jpg",
    "link": "https://www.youtube.com/watch?v=B-rJpm3ecQk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zakonnyy-brak/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=B-rJpm3ecQk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f191677fdf0242",
    "title": "Змеелов",
    "year": 1985,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/33d/g22uwfvuwmhb0zeo0tsrwbbmt7wy1fop/1920x_26_.jpg",
    "link": "https://www.youtube.com/watch?v=MabRmJ2qrjM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zmeelov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=MabRmJ2qrjM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-025547ffcf327d",
    "title": "Как стать счастливым",
    "year": 1985,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/10a/dt73rddyyyie1ly5mw1akoq748e0n0u1/be1a67310d63c5c72b5c6443ffda0f13.jpg",
    "link": "https://www.youtube.com/watch?v=4TN8SFWQJok",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kak-stat-schastlivym/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=4TN8SFWQJok",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-22d6268b05db9d",
    "title": "Опасно для жизни",
    "year": 1985,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ee4/k0vigcu4azi0bvp90yvv694ihj3f7vjf/7489a3058fc8d08ec04b86b83db7c59f.jpg",
    "link": "https://www.youtube.com/watch?v=Glle7qNMxCE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/opasno-dlya-zhizni/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Glle7qNMxCE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6678d7b3bf1a09",
    "title": "Пришла и говорю",
    "year": 1985,
    "genre": "Документальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b78/kc3e4j5my8i26c6jrfgpes30dwok0f19/2f8145b85caf0afdb7ddccc8fbd6a319.jpg",
    "link": "https://www.youtube.com/watch?v=kCldib_XARI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/prishla-i-govoryu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kCldib_XARI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2dc2e093fcaee4",
    "title": "Салон красоты",
    "year": 1985,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/742/ewh2akqlr7pvsfunh44l5w1jx11lxudr/4642887ea6ffba66f3577a35d154792a.jpg",
    "link": "https://www.youtube.com/watch?v=KYGaKMUZ3IE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/salon-krasoty/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=KYGaKMUZ3IE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2dfe1b4b0161e0",
    "title": "Самая обаятельная и привлекательная",
    "year": 1985,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/054/9iesbp3x2dzn6psaqpz7vib52prn69it/1920x_14_.jpg",
    "link": "https://rutube.ru/video/99fbb912b94d7d533d53556db73aa627/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/samaya-obayatelnaya-i-privlekatelnaya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/99fbb912b94d7d533d53556db73aa627/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240799",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=v7PbeasXUbM",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2ef8a1d880f9c6",
    "title": "Страховой агент",
    "year": 1985,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/112/11mnvq300quf8q7mado9kg54ss4y7q7o/b27c149389f122e1694ed2330ca2a55c.jpg",
    "link": "https://www.youtube.com/watch?v=kIvlCsLapOw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/strakhovoy-agent/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kIvlCsLapOw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5d03c5e664852f",
    "title": "Третье поколение",
    "year": 1985,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1ad/alqdo9h83dt973nag2wwjlqsedxyj1au/9a029df5ee15647186afda82eed847cb.jpg",
    "link": "https://www.youtube.com/watch?v=VDyHkYQw2UU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/trete-pokolenie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=VDyHkYQw2UU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f7ad5c9a81f6d8",
    "title": "Черная стрела",
    "year": 1985,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c62/4716iz7p76gl8kqc019qc3g3hakew11c/8cbc4d0c1fb484f8ec32ebdbc1901956.jpg",
    "link": "https://www.youtube.com/watch?v=d_iFGW2FM6g",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chernaya-strela/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=d_iFGW2FM6g",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d6fbf1dbdcd861",
    "title": "Граждане вселенной",
    "year": 1984,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e3d/9vfkn5h9cfdu3s1l1j3senexrt5zw0dq/fe21c6c3130f159dbb7f3c61d7af101e.jpg",
    "link": "https://www.youtube.com/watch?v=Hqozyvk8jnE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/grazhdane-vselennoy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Hqozyvk8jnE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7f7b51155b363c",
    "title": "Двойной обгон",
    "year": 1984,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/de5/3by3vvcmyzvenlkyguz1b9rqhu6cl19y/f45ad426bb58aec516c943ee9ecc672f.jpg",
    "link": "https://www.youtube.com/watch?v=QcGjpkQtI44",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dvoynoy-obgon/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=QcGjpkQtI44",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-dea3a6d29043ad",
    "title": "И жизнь, и слезы, и любовь",
    "year": 1984,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f55/06jbawolp23ehj95afentqf1tm5p99wy/92328c8b122ce008d4cff4f1a51961e2.jpg",
    "link": "https://www.youtube.com/watch?v=jqp8Y86XeqQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/i-zhizn-i-slezy-i-lyubov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=jqp8Y86XeqQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0087650",
    "imdbId": "tt0087650",
    "title": "Любовь и голуби",
    "originalTitle": "Love and Doves",
    "year": 1984,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0087650/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/68781d890618ea50933ec020fd5060bf/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/68781d890618ea50933ec020fd5060bf/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-a957dec47cdaa2",
    "title": "Особое подразделение",
    "year": 1984,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c08/apv7b9ztwa2r12m90glgoyd9nlrjweiq/8f90e0864a298810b25ab72f69255608.jpg",
    "link": "https://www.youtube.com/watch?v=dMOP0nKhsdE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/osoboe-podrazdelenie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=dMOP0nKhsdE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f71c10681710b0",
    "title": "Парад планет",
    "year": 1984,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c9c/3ghckpndozvy25z2epm0izt3z3az1vd6/9894b8b3a267bd6c226d3edd78093ab7.jpg",
    "link": "https://www.youtube.com/watch?v=JW4Eez83zrQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/parad-planet/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=JW4Eez83zrQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-147b7d5b31a07b",
    "title": "Полоса препятствий",
    "year": 1984,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c1f/9xzsjp763qiyefu07b0wiqylngf1gn1g/59d0c7cfee77c0b6ecd8959acb5192f6.jpg",
    "link": "https://www.youtube.com/watch?v=SYztdge1VlY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/polosa-prepyatstviy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=SYztdge1VlY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6be9d50a8f0c74",
    "title": "Похищение",
    "year": 1984,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9db/1ep6jzkgz8rvayfeods188grtj8mtwum/9e3835c47b4dd272a699bd159b37ff56.jpg",
    "link": "https://www.youtube.com/watch?v=2B3356bRawQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pokhishchenie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=2B3356bRawQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fb9fcc562bf60b",
    "title": "Прежде, чем расстаться",
    "year": 1984,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ada/vdyx6qq32uzrqr7hax4l48lmcpcwnjuj/1920x_11_.jpg",
    "link": "https://www.youtube.com/watch?v=W_M29YNoUWs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/prezhde-chem-rasstatsya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=W_M29YNoUWs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-adf2208f64de70",
    "title": "Репортаж с линии огня",
    "year": 1984,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e24/l06lch940roopbrrtmdy351zwk4r1bmt/d8e0617204345cd1ed8bb52099440118.jpg",
    "link": "https://www.youtube.com/watch?v=cxZpxuAjzTA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/reportazh-s-linii-ognya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=cxZpxuAjzTA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ef2eb0dca1f676",
    "title": "Счастливая, Женька",
    "year": 1984,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9b0/rig8odvwaycffv9cuxbzpatva8tbbw0q/65e0849d9f3fad601aac98f4e0f20058.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240779",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/schastlivaya-zhenka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240779",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=zMAuZR-EF8M",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-37345c920066f7",
    "title": "Успех",
    "year": 1984,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/24d/o2n90b4w44nu8hhjfltd5xbw9etds8vt/3d4fdf542def1f62fb4c412f2355d476.jpg",
    "link": "https://www.youtube.com/watch?v=DJUrIbdtHu8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/uspekh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=DJUrIbdtHu8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6ed08f4f317cec",
    "title": "Шанс",
    "year": 1984,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b7e/1bf63l91n7busr8h7u9qhe2dfswn1q2o/193538.jpg",
    "link": "https://www.youtube.com/watch?v=T7Kl0yuRsY4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/shans/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=T7Kl0yuRsY4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e9642ff50cd527",
    "title": "Баллада о доблестном рыцаре Айвенго",
    "year": 1983,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/519/i9gpdfo3hfk390iwhwlo3grvw0xartti/f2b0d9a51473cbdbb2ccb80e2a426e0a.jpg",
    "link": "https://www.youtube.com/watch?v=dLFqELDuqXs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ballada-o-doblestnom-rytsare-ayvengo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=dLFqELDuqXs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e6f2462c7b0bc6",
    "title": "Без свидетелей",
    "year": 1983,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a35/cnc3qfvd994zf26m7e4u000358fy6b3l/25bc714f775a3d7413bcad01248f2389.jpg",
    "link": "https://www.youtube.com/watch?v=o8-5J74C9CI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bez-svideteley/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=o8-5J74C9CI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f3951cacfc67f7",
    "title": "Дважды рожденный",
    "year": 1983,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5da/0ftucoyqagskmi1wl7ea0jrduy2wyab8/25a2ecb5b0a97c182063274b692b9276.jpg",
    "link": "https://www.youtube.com/watch?v=wDnEieI_DKs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dvazhdy-rozhdennyy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=wDnEieI_DKs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9b36fb03e16a30",
    "title": "Клетка для канареек",
    "year": 1983,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d5a/nuszxdvie0vale38e7mtnqwyc5cz1sn0/1920x-_50_.webp",
    "link": "https://www.youtube.com/watch?v=limguza5TjU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kletka-dlya-kanareek/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=limguza5TjU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5b058a6c79210d",
    "title": "Мы из джаза",
    "year": 1983,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b0c/kraay2u4wzqp0hrxca6wz3qf3uu2r6w8/a1e7d816ae883f6a12650ad9e9650b91-_1_.jpg",
    "link": "https://rutube.ru/video/58571267d048c4490ee0bffaa9844c44/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/my-iz-dzhaza/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/58571267d048c4490ee0bffaa9844c44/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240270",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=sP_myq8HZ9c",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9185b0e48ced45",
    "title": "Нежданно-негаданно",
    "year": 1983,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ce7/vso11urj44ocf0v8i1odd23wf75nejsk/1920x-_60_.jpg",
    "link": "https://www.youtube.com/watch?v=eOSzymLayJU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nezhdanno-negadanno/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=eOSzymLayJU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-28aa3bcf0290cf",
    "title": "Одиноким предоставляется общежитие",
    "year": 1983,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/92f/wscypnh9iub2iy0mgesuf4bcysl2n3b8/924acb6d7e90934a1bc78eee6228aa1e.jpg",
    "link": "https://www.youtube.com/watch?v=faQWW7RNchI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/odinokim-predostavlyaetsya-obshchezhitie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=faQWW7RNchI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-da5012d033d6a6",
    "title": "По законам военного времени",
    "year": 1983,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1f4/i7pbzffo743u2845e0q0v4b23o19c601/e10ba730297eb2b8f3a0ff343fb97687.jpg",
    "link": "https://www.youtube.com/watch?v=jTU5_0zRfYA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/po-zakonam-voennogo-vremeni/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=jTU5_0zRfYA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-34d89c89c32434",
    "title": "Серафим Полубес и другие жители Земли",
    "year": 1983,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/183/aejlr3xszzd30gjnkiau51nzv2sm6593/0791db8b3b8702d4f6c8d90eda3d9f8a.jpg",
    "link": "https://www.youtube.com/watch?v=rRYCaVz9uHE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/serafim-polubes-i-drugie-zhiteli-zemli/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=rRYCaVz9uHE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ddeadab6b47678",
    "title": "Срок давности",
    "year": 1983,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f8e/uvqjfawnpt5lu28k8ywrkym3tktlq9qb/87e8e593f6bf70d14c2f298192f798a7.jpg",
    "link": "https://www.youtube.com/watch?v=Ar_fElWQuBM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/srok-davnosti/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Ar_fElWQuBM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-07fa91291c1ceb",
    "title": "Тайна виллы \"Грета\"",
    "year": 1983,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/550/anlrwyoa1tjw1bnpwe4wxnvp41wee6o0/e5a7c6d14f76427c95efa74ab5833722.jpg",
    "link": "https://www.youtube.com/watch?v=Eut6ygvmwzI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tayna-villy-greta/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Eut6ygvmwzI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f843d0b1d134e5",
    "title": "Тайна \"Черных дроздов\"",
    "year": 1983,
    "genre": "Криминальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cf6/ik8wi46hskkzb5cw4vblaivrwpi29n8p/d981eff72e666d2ff5670373dd672136.jpg",
    "link": "https://www.youtube.com/watch?v=VyUwathNE_g",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tayna-chernykh-drozdov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=VyUwathNE_g",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2285eb5ad268f3",
    "title": "Тревожный вылет",
    "year": 1983,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5fe/2229rta34vzffd0qaaw5tl0ct8kgusnz/2e303bb97122a650073264421320f1bc.jpg",
    "link": "https://www.youtube.com/watch?v=dTwOhzBTC8A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/trevozhnyy-vylet/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=dTwOhzBTC8A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c21ed63328c06d",
    "title": "У опасной черты",
    "year": 1983,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/81f/ws693k2v940l9f139mpq72ju2admg22n/ba2135bdb218d245b992d1fa57132a92.jpg",
    "link": "https://www.youtube.com/watch?v=9xWXQLgCktY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/u-opasnoy-cherty/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=9xWXQLgCktY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2e67543a9721e9",
    "title": "Берегите мужчин!",
    "year": 1982,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/439/3p5c4k3d00xaurvlbnv3bn8jdo3173be/f99c0e28943ba3a7fc02c2713e5f6258.jpg",
    "link": "https://www.youtube.com/watch?v=yUqXnQpbS1A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/beregite-muzhchin/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=yUqXnQpbS1A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b8a71ad58f9fb5",
    "title": "В последнюю очередь",
    "year": 1982,
    "genre": "Криминальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4ce/5an3ssl4ok6614ijl11ap9pfsef078i6/6a5ad4b81ce0e57d94cca8fc283afe44-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=_oy1GXNIG6I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/v-poslednyuyu-ochered/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=_oy1GXNIG6I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-623338d78ee20c",
    "title": "Две главы из семейной хроники",
    "year": 1982,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/96a/7pnyllduoumpieezd2jgtke7j7j9oxg2/0a99e22ee59630c5b479a16f5fe42dd3.jpg",
    "link": "https://www.youtube.com/watch?v=2fuY2N1r6z4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dve-glavy-iz-semeynoy-khroniki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=2fuY2N1r6z4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2f964259e4dca0",
    "title": "Детский мир",
    "year": 1982,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6c4/ul2y2g1b47nm8oeafyiz65pm1hs7y67b/dd7468b28beaba1abb823d61c03e7b57.jpg",
    "link": "https://www.youtube.com/watch?v=zMqaFNv_ao4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/detskiy-mir/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=zMqaFNv_ao4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-84add02ead883b",
    "title": "Красные колокола. Я видел рождение нового мира.",
    "year": 1982,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b7b/yv7kgx06z0qyun3340itau2aorn9jwzx/600x900.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240972",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/krasnye-kolokola-ya-videl-rozhdenie-novogo-mira/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240972",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=Kq0bKcDKfAo",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e44fe60ed249cf",
    "title": "Наследница по прямой",
    "year": 1982,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ba5/h6vw00skvinjc1ux8qmr1c3dm2oqfdwj/034bb4e58ef546e686f0fd99a18780d9.jpg",
    "link": "https://www.youtube.com/watch?v=xtVH3PSklic",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/naslednitsa-po-pryamoy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=xtVH3PSklic",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f88d78db309250",
    "title": "Не хочу быть взрослым!",
    "year": 1982,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/fa9/n8o54zettd69ss5zjf5fssgu4zjcgujb/3e40018ee1f7b86e638b0e9cab97c563.jpg",
    "link": "https://www.youtube.com/watch?v=vGJPWk7H-b0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ne-khochu-byt-vzroslym/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vGJPWk7H-b0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-dc441cd4cd3598",
    "title": "Остановился поезд",
    "year": 1982,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/848/zz00durrnzdd7zxjybvjdzy62edbgs63/1920x-_34_.webp",
    "link": "https://www.youtube.com/watch?v=icYxO5veGQs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ostanovilsya-poezd/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=icYxO5veGQs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c3cf4717194c5b",
    "title": "Полынь - трава горькая",
    "year": 1982,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b31/e6e8vqbhq0w9d5kmppox1nz2nv55ufzf/eed62738f27441a4d87485146c60a650.jpg",
    "link": "https://www.youtube.com/watch?v=r6mks82KtEM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/polyn-trava-gorkaya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=r6mks82KtEM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fd9609125e4b76",
    "title": "Похождения графа Невзорова",
    "year": 1982,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d9c/p81br649jkmud150hmccemlta5uk1jxf/1920x-_67_.jpg",
    "link": "https://www.youtube.com/watch?v=pWBl8Uuzd0Q",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pokhozhdeniya-grafa-nevzorova/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=pWBl8Uuzd0Q",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-195eb7dc553805",
    "title": "Предчувствие любви",
    "year": 1982,
    "genre": "Музыка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c64/cje30z0vt0zi4c0lgqc9ty0id2ge4m1z/ff03aa5cadb3968b8c9deb6e1f4aee9d.jpg",
    "link": "https://www.youtube.com/watch?v=oodNlPgEqtw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/predchuvstvie-lyubvi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=oodNlPgEqtw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-632106612bd78a",
    "title": "Свидание с молодостью",
    "year": 1982,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/126/4nihlh2b1diltnp8gtd122hrfxmme3yn/1920x-_30_.webp",
    "link": "https://www.youtube.com/watch?v=4vmJ8NA8Jd8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/svidanie-s-molodostyu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=4vmJ8NA8Jd8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-449e808afedb92",
    "title": "Сказка странствий",
    "year": 1982,
    "genre": "Фильм-сказка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ec7/lyfgteg0yrt4znnerweiiwjpdnzslwll/5abde59f13b2d1676269bd354a2dcd26.jpg",
    "link": "https://www.youtube.com/watch?v=7LNrQ4bt-Qc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/skazka-stranstviy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7LNrQ4bt-Qc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-658ea31b09a8f3",
    "title": "Случай в квадрате 36-80",
    "year": 1982,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/864/ordj660u02xi6o3rnl05iu3gcr6opplk/8718c9af6e1370fa9e120cd2ee79fc75.jpg",
    "link": "https://www.youtube.com/watch?v=A13A_78zkQY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sluchay-v-kvadrate-36-80/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=A13A_78zkQY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4b1d3965e5e9bd",
    "title": "Смерть на взлете",
    "year": 1982,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5d2/y9lpyi6b05njeknhv8cl3pq3ecgjyfni/90e4c85107a60982b07a915aef156461.jpg",
    "link": "https://www.youtube.com/watch?v=MskvgAEV6qo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/smert-na-vzlete/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=MskvgAEV6qo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-624cc9f8cf03c3",
    "title": "Срочно... секретно... Губчека",
    "year": 1982,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b0c/ma12efslz3rm0r88pgmgchl63emmcmhr/dbf1d8905d3162a3a4e48ecf6ef2613a.jpg",
    "link": "https://www.youtube.com/watch?v=FJv4GYvnY_A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/srochno-sekretno-gubcheka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=FJv4GYvnY_A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-168c03cf5499e0",
    "title": "Частная жизнь",
    "year": 1982,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8c7/xnn6jey7odmcr6kv5ru2530wgtb36tmk/4c72b152a9ce0b0ac12225c2200f70e6.jpg",
    "link": "https://www.youtube.com/watch?v=G1MP5OytKUM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chastnaya-zhizn/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=G1MP5OytKUM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c5ebf51e61102f",
    "title": "Бешеные деньги",
    "year": 1981,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/116/i4pkxyptzrdtb3r62z4v4q9tvfdcfuv6/6d75855e283301dd5301d56855c14095.jpg",
    "link": "https://www.youtube.com/watch?v=7zJhNoX-Cs0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/beshenye-dengi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7zJhNoX-Cs0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-062b03311290fa",
    "title": "Будьте моим мужем",
    "year": 1981,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5f1/k6owswwirh6tvvae5i8tbtf84ylkby5e/0f0b48965f726a9250c893ddcefec3ba.jpg",
    "link": "https://www.youtube.com/watch?v=CBMEfNBaxLo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/budte-moim-muzhem/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=CBMEfNBaxLo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-78c3f7ee86be29",
    "title": "Валентина",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b53/wi9vvh9376slltoc50qk17lgqrm63um6/5014ee8047f714f1826c5ef0407b83ea-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=Sisso7zDS5g",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/valentina/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Sisso7zDS5g",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3cd3eadcd773f1",
    "title": "Василий и Василиса",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4be/cldeg2zov9s23e9ayvhufksjvicpi1je/44e8fb49ad6ab1af4f53c7631add2a70.jpg",
    "link": "https://www.youtube.com/watch?v=lKhDCvTriic",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vasiliy-i-vasilisa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=lKhDCvTriic",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3b707abe529732",
    "title": "Душа",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9ad/l38sdn641uj8g91bse4es7szegtp1xj2/fbc0c3de5386899a143bce950f8a8022.jpg",
    "link": "https://www.youtube.com/watch?v=R77PkE9CasI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dusha/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=R77PkE9CasI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f06e5b1222ba67",
    "title": "Звездопад",
    "year": 1981,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/940/2he8utd9kdboyhavgpewhz9l0h97j229/0de1c874bf67d9e10c7bbb8944bc7458.jpg",
    "link": "https://www.youtube.com/watch?v=eplWIxApIU4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zvezdopad/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=eplWIxApIU4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b8a7d85de3e4cc",
    "title": "Крик тишины",
    "year": 1981,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/025/fxc80yfg9n22b1n2m4i4cbk13k40dkbj/0e09462a033491d965eef695fedaa0a0.jpg",
    "link": "https://www.youtube.com/watch?v=XE0GIwrLLhM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/krik-tishiny/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=XE0GIwrLLhM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-58dda2a9bd8355",
    "title": "Ленин в Париже",
    "year": 1981,
    "genre": "Биография",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b6d/0xt8fayzf53b5vkaxou2uf2e2vdihvbv/b35177d36ffb9a0060ffcb2958230d62.jpg",
    "link": "https://rutube.ru/video/4a7aa7a24e9e5cd79dd828364e3b604e/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lenin-v-parizhe/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/4a7aa7a24e9e5cd79dd828364e3b604e/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-f83586018bfc27",
    "title": "Любимая женщина механика Гаврилова",
    "year": 1981,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/400/w9piofra4brivzhq9i0tnjjqjdgfbar4/f8b66de032d591630a409e968531b8ad.jpg",
    "link": "https://www.youtube.com/watch?v=_HII9IO5M4g",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lyubimaya-zhenshchina-mekhanika-gavrilova/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=_HII9IO5M4g",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3c89bfad09322a",
    "title": "Мужики!..",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6aa/yge2rnskj21aqdnbikxrsqe0oyxy7ewh/4d8b7a1365bd554387e53d3624255386.jpg",
    "link": "https://www.youtube.com/watch?v=N2T0QwhmO70",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/muzhiki-/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=N2T0QwhmO70",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f8e1b46aa86cdd",
    "title": "Они были актерами",
    "year": 1981,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/878/0jvslmjp34xd833i4xdavtl9c0jy0uv3/28622059bae1b72adf98877d39dee1b5.jpg",
    "link": "https://rutube.ru/video/629162d9c4cb28a53450e19e9016aa32/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/oni-byli-akterami/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/629162d9c4cb28a53450e19e9016aa32/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240851",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=milHZV5JBx4",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8f815a0847c3dc",
    "title": "Ответный ход",
    "year": 1981,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/7e9/mzclg9jru7mv8mkaamxmfp3hbakr6c9j/10046eb70a393effbf76339ec700578c.jpg",
    "link": "https://www.youtube.com/watch?v=HsGsMVVhb5A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/otvetnyy-khod/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HsGsMVVhb5A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9d4cc5366372c2",
    "title": "Отставной козы барабанщик",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/048/gequng3pyr97c7v2lz3ss7nyw63l9v12/98f61cfdc317b43412868e98c7bd5c12.jpg",
    "link": "https://www.youtube.com/watch?v=cdAfXzCLxXc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/otstavnoy-kozy-barabanshchik/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=cdAfXzCLxXc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-08c1f057d85c7d",
    "title": "Портрет жены художника",
    "year": 1981,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/faa/5qyh9wn0rl4wos5k4un7kfot2yeb3nln/ee873b914bb0f733a1f9d265548613da.jpg",
    "link": "https://www.youtube.com/watch?v=XmJcfqoJ2hg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/portret-zheny-khudozhnika/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=XmJcfqoJ2hg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-01aad73c5d2bc5",
    "title": "Прощание",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1ed/4axi0klovpwr60fb1su7jemvqz9fjhdu/15bf92e62d4da15434a0aa953479a86a.jpg",
    "link": "https://www.youtube.com/watch?v=dAcYGqEKB4o",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/proshchanie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=dAcYGqEKB4o",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1efa1d3a5edd0c",
    "title": "Родня",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c7c/lylhy6p40fn3orzxay2tz0z70rc7yz8o/e7e0d92ea097152c4bb52da0890b66b3.jpg",
    "link": "https://www.youtube.com/watch?v=du-1H8aLtj8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/rodnya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=du-1H8aLtj8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8ccf06cc6ba655",
    "title": "Сашка",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e5d/douwyzvx4g2cn0mv7kneq0ie6cvrlpgf/sashka-poster-2.jpg",
    "link": "https://www.youtube.com/watch?v=W1k4Rm90p5o",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sashka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=W1k4Rm90p5o",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-03646583704e47",
    "title": "Тайна записной книжки",
    "year": 1981,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/699/5zei2tkmuk4goh9lyaaji65ebkau0t6o/bfa90ae3902d88fa73e319151954ad0a.jpg",
    "link": "https://www.youtube.com/watch?v=3-RE0z_HD9E",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tayna-zapisnoy-knizhki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=3-RE0z_HD9E",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c99c1002c0b341",
    "title": "Тридцать четвёртый скорый (34-ый скорый)",
    "year": 1981,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f42/jnvrm2d92430rm8y3r3firtfwf2m0qda/4d14d56db8afae4acfb91601b71b560c.jpg",
    "link": "https://www.youtube.com/watch?v=RjLx7YC4RDI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tridtsat-chetvyertyy-skoryy-34-yy-skoryy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=RjLx7YC4RDI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d403a52b11ff2e",
    "title": "Честный, умный, неженатый…",
    "year": 1981,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/041/nawhj1xkt5e4gj8w3wy1uu4ouitq3zot/7d05ca5074efff8d6e668a76c182b8c4.jpg",
    "link": "https://www.youtube.com/watch?v=x6X5jdlacwI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chestnyy-umnyy-nezhenatyy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=x6X5jdlacwI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f7233589ae2c42",
    "title": "Вечерний лабиринт",
    "year": 1980,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/fe0/8wyomvj23aomeqxzeljw7bp0v3vng1fv/06215a538f71ec5163f25b0a71bed810.jpg",
    "link": "https://www.youtube.com/watch?v=5WrTr2fLTnU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vecherniy-labirint/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=5WrTr2fLTnU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3c331234a5648a",
    "title": "Всадник на золотом коне",
    "year": 1980,
    "genre": "Фэнтези",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/09f/dedkngq85qadl2blhsi5pcwpr3gqrpj4/22be7a30c1b5340bb1bc99a1e0b0172f.jpg",
    "link": "https://www.youtube.com/watch?v=w0AL9cKriik",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vsadnik-na-zolotom-kone/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=w0AL9cKriik",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ed7d711f77c269",
    "title": "Гражданин Лешка",
    "year": 1980,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/182/9ghdc9i5r88qm0bmlptletnrwgjv3xev/6e28600811914bcc5bda88414d49bc81.jpg",
    "link": "https://www.youtube.com/watch?v=SvAczKhE0cY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/grazhdanin-leshka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=SvAczKhE0cY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0ba015fa9d5268",
    "title": "Дамы приглашают кавалеров",
    "year": 1980,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c55/faf3jwla7y3p2l0a7vvoli6xvmeq80ik/1920x_27_.jpg",
    "link": "https://www.youtube.com/watch?v=VypmP_Wq1dU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/damy-priglashayut-kavalerov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=VypmP_Wq1dU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-37fbb25cd62234",
    "title": "Двадцать шесть дней из жизни Достоевского",
    "year": 1980,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f45/voqkyxty1v9mulny789ap7xg64zn6bdb/cc027649f79548ea5acc3e5897335bce.jpg",
    "link": "https://www.youtube.com/watch?v=XtThL_zMpYE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dvadtsat-shest-dney-iz-zhizni-dostoevskogo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=XtThL_zMpYE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f5c4e13f4777fe",
    "title": "За спичками",
    "year": 1980,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2af/xhemoghoe361zjbs489753j1fs2o4516/1920x_3_.jpg",
    "link": "https://www.youtube.com/watch?v=12-mEzG8TUo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/za-spichkami/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=12-mEzG8TUo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9ba0808508a116",
    "title": "Идеальный муж",
    "year": 1980,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/31c/fhwqt1e0l5ilndc3sfckvacjtrr874tn/642f5795ab76cd0ee3f42b2fbc5d0305.jpg",
    "link": "https://www.youtube.com/watch?v=hCayZ7mCwfQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/idealnyy-muzh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=hCayZ7mCwfQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-422e5615279852",
    "title": "Комедия давно минувших дней",
    "year": 1980,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d23/9cb4tfc2an0yjlh9w4ko9ssk3381k5ei/857409351671373650.jpg",
    "link": "https://www.youtube.com/watch?v=ehYajR5Qleg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/komediya-davno-minuvshikh-dney/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ehYajR5Qleg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7e3f389d3eb7b7",
    "title": "Корпус генерала Шубникова",
    "year": 1980,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f5b/t84b31sq0019dsq9no1ac6068ck9xx2x/0c562974c83e241c5acbb08a168b4566.jpg",
    "link": "https://www.youtube.com/watch?v=x_L6oQHaywA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/korpus-generala-shubnikova/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=x_L6oQHaywA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-12e09518a47ba0",
    "title": "Кто заплатит за удачу",
    "year": 1980,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/862/a3z4cyju2a09u0sj9a2hbr4iairbbo7c/1920x-_53_.jpg",
    "link": "https://www.youtube.com/watch?v=SdoZTbD94U0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kto-zaplatit-za-udachu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=SdoZTbD94U0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-54eaa1a500bf2d",
    "title": "Назначение",
    "year": 1980,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/218/ldvj4lc5xysxb36ogun4i4fyp07r429g/ec2fd3b615ebd416022afcb8ffb0a18d.jpg",
    "link": "https://www.youtube.com/watch?v=X1YenrIvz0c",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/naznachenie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=X1YenrIvz0c",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-61d591b8634710",
    "title": "Незваный друг",
    "year": 1980,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/517/snqazg4kvcrzxqap54a7gufx47rs273a/7d7a35c876b2e49fb34703ffff4ff062.jpg",
    "link": "https://www.youtube.com/watch?v=I1YfpP0uem4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nezvanyy-drug/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=I1YfpP0uem4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-70e48afa59cf74",
    "title": "Охота на лис",
    "year": 1980,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/337/ss2ff5qgq0dgrv5on4eqg8xku6mdjryg/ee5e712d4b491a6d22376d1f633d15a9.jpg",
    "link": "https://www.youtube.com/watch?v=8rIhH9keWt8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/okhota-na-lis/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=8rIhH9keWt8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-59badab353808d",
    "title": "Рассказ неизвестного человека",
    "year": 1980,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f2f/rhdaghj9mg4x06b1zf9spl4d5guxtgy6/d2ddde276ec5cd84c9a7880f8e566f2c.jpg",
    "link": "https://www.youtube.com/watch?v=QXa0rRW4TQc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/rasskaz-neizvestnogo-cheloveka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=QXa0rRW4TQc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-35fa091d0c8cd7",
    "title": "Расследование",
    "year": 1980,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5f8/by07zryjxravtuizx3onvm6muyptec6i/1920x-_32_.webp",
    "link": "https://www.youtube.com/watch?v=9yrjV1Cdl9s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/rassledovanie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=9yrjV1Cdl9s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-98ef2bb9a6bf09",
    "title": "Тегеран-43",
    "year": 1980,
    "genre": "Фильм",
    "actors": "",
    "poster": "",
    "link": "https://rutube.ru/video/5f83bbd91f807570c0894fd30e2fe0b6/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5f83bbd91f807570c0894fd30e2fe0b6/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-38f07fa3f8b5ba",
    "title": "Ах, водевиль, водевиль",
    "year": 1979,
    "genre": "Музыка, Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b08/sxsxct3n0lfh3pczhnkdxw8dy2oqolvy/69f6cce25e7a69602a926d93854a2ffd.jpg",
    "link": "https://www.youtube.com/watch?v=k67DxEYCQ7o",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/akh-vodevil-vodevil/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=k67DxEYCQ7o",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-aa159cc3d8232c",
    "title": "Безответная любовь",
    "year": 1979,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/85d/g6tvab77ursytaefi7jlxgs7qweug795/bba857d420a542b9b75c88490d151040-_1_-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=-lkyvDXJVPs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bezotvetnaya-lyubov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=-lkyvDXJVPs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0173432",
    "imdbId": "tt0173432",
    "title": "Взлёт",
    "originalTitle": "Vzlyot",
    "year": 1979,
    "genre": "Биография, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0173432/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/22949ecd4e36c4abe450c4309529d927/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/22949ecd4e36c4abe450c4309529d927/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-090c9f486f9845",
    "title": "Гараж",
    "year": 1979,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a6e/wh3fo00hbb3ox921ec0wabn12112as5t/57cd1e54ee6c4bc79e53f25c1f434243.jpg",
    "link": "https://www.youtube.com/watch?v=Xqsa4u00GXM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/garazh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Xqsa4u00GXM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0047413c9215ef",
    "title": "Город принял",
    "year": 1979,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4ae/co0s1tqor88ip0t9dz7jhd4wvf2jrr5j/14ec0a568a31431014b2c05a66b00b68.jpg",
    "link": "https://www.youtube.com/watch?v=ZgvJwx8c-xw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/gorod-prinyal/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ZgvJwx8c-xw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-72e4f95c02ae17",
    "title": "Добряки",
    "year": 1979,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b2b/yl6m17wolaaf8smzihobzm8wj6sdr10h/1920x_4_.jpg",
    "link": "https://rutube.ru/video/c075e93fa35900ab99b0e07877d4f47e/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dobryaki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/c075e93fa35900ab99b0e07877d4f47e/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240784",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=OgEvZh3cMsg",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c678ff33dcca90",
    "title": "Жизнь прекрасна",
    "year": 1979,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a98/ei234d9c6jd2f4kc5mxk7kff1wurtr3y/d0c9ef1cea46e123fd24bcf1a79129de.jpg",
    "link": "https://rutube.ru/video/5e4eb41dc56647c92b6a50111c4b413c/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5e4eb41dc56647c92b6a50111c4b413c/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456239975",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=Zp18bOVTmUo",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4743db41b953db",
    "title": "Опасные друзья",
    "year": 1979,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c8e/tu6hyjbcqnr2k80p3du5biebrycaivgz/ee6e267ac8c1b67f97132113c953b587.jpg",
    "link": "https://www.youtube.com/watch?v=0m30EtJLi48",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/opasnye-druzya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=0m30EtJLi48",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0079679",
    "imdbId": "tt0079679",
    "title": "Осенний марафон",
    "originalTitle": "Autumn Marathon",
    "year": 1979,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0079679/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/9d2810e546dae6ca9109ce4485ee40f2/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/9d2810e546dae6ca9109ce4485ee40f2/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-1002e2c613c3d2",
    "title": "Пена",
    "year": 1979,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2c5/5pyzwva7zszznxjrhcymh05x6sah5pxz/84a844f48578ed036633d2b8382e2cee.jpg",
    "link": "https://www.youtube.com/watch?v=TER9_JMLMv4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pena/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=TER9_JMLMv4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e4b35cd8f0d905",
    "title": "Прощальная гастроль \"Артиста\"",
    "year": 1979,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/25f/zkxgm0ub3ndp3xycymeoccgtz7zh71f9/3191a74a30acb6de1b0718be35ae7c0f.jpg",
    "link": "https://www.youtube.com/watch?v=8tHqUzPr8lU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/proshchalnaya-gastrol-artista/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=8tHqUzPr8lU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b66e16bb7a0b94",
    "title": "С любовью пополам",
    "year": 1979,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/24d/bkhr624jub2syvd3apktoyt31f5rzpr4/7b1dc7cd6b933c5844e103dd32dd9485.jpg",
    "link": "https://www.youtube.com/watch?v=j1BEsecLYwg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/s-lyubovyu-popolam/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=j1BEsecLYwg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-defbc1de668c89",
    "title": "Суета сует",
    "year": 1979,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/45b/huzt63bi936h03abjz7rxjt6z1es7krz/93c3647c3ca33affed7c317ad84ee063.jpg",
    "link": "https://rutube.ru/video/60b3de16497f812364819363fac5ed2b/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sueta-suet/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/60b3de16497f812364819363fac5ed2b/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://www.youtube.com/watch?v=qZ-UglMUxN8",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-940512322c73e2",
    "title": "Экипаж",
    "year": 1979,
    "genre": "Боевик, Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/62a/k0myii847n41x09jjv6vw3e33blua9lq/b32e7f748724ee9890661fbec04faefe.jpg",
    "link": "https://www.youtube.com/watch?v=lgSl7D_vtEE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ekipazh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=lgSl7D_vtEE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ce7a37e48842e4",
    "title": "Бархатный сезон",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6ee/4b3491bacn0fo9m2bz5tghma5r3j7j9t/574b0bc02a7d101edc2940962a8a1f58.jpg",
    "link": "https://www.youtube.com/watch?v=II-fjjXs1Xc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/barkhatnyy-sezon/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=II-fjjXs1Xc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b29437dddf936b",
    "title": "Вас ожидает гражданка Никанорова",
    "year": 1978,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/502/sxghz8hc6o3fy6xpmgrd6dd9ktaizb27/f369e7b9633d79c54a85679b85331f53.jpg",
    "link": "https://www.youtube.com/watch?v=2OTDmrkN9uU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vas-ozhidaet-grazhdanka-nikanorova/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=2OTDmrkN9uU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-70865f4739af6b",
    "title": "Версия полковника Зорина",
    "year": 1978,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8cb/deq6bknieymop8ckzq8v9ncheq5j8jq8/bcf8696aa600c1078e99c6b8861dedac.jpg",
    "link": "https://www.youtube.com/watch?v=Suu04WUYoA8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/versiya-polkovnika-zorina/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Suu04WUYoA8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a9cc0f897dab7f",
    "title": "Да здравствует Мексика!",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5c3/9l2wbgewzhyky80h7gg8a6c02ew2mzm4/043ef4651850f41fed08dfe2913d8945.jpg",
    "link": "https://www.youtube.com/watch?v=Pzki50KzRN0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/da-zdravstvuet-meksika/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Pzki50KzRN0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a3cc4af58811fa",
    "title": "Женщина, которая поет",
    "year": 1978,
    "genre": "Музыка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/069/ypoz7d3rxzt9n5d3fvdogqf9zc8upfcp/a51348377df7b060b2102e2cf900e347.jpg",
    "link": "https://www.youtube.com/watch?v=_zxifDC92yc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhenshchina-kotoraya-poet/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=_zxifDC92yc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f9378a0349fde0",
    "title": "Живите в радости",
    "year": 1978,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8da/87f3izek9vu2x4bzcqtublvv2lump68s/1920x_16_.jpg",
    "link": "https://www.youtube.com/watch?v=hPSwuMKG2Yk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhivite-v-radosti/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=hPSwuMKG2Yk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5bfa30802f6cbe",
    "title": "Иванцов, Петров, Сидоров",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/877/41ur83liaayl9t2xbt0q7vhhalt2fh75/6ab5c1d66451509c0d2f7fd4f472dcc1.jpg",
    "link": "https://www.youtube.com/watch?v=FT57SL9Rz80",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ivantsov-petrov-sidorov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=FT57SL9Rz80",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e5794ec790b61a",
    "title": "Любовь моя, печаль моя",
    "year": 1978,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cc1/40pmn3t2yo1q2sepli7crlcfcgq263kc/32844ce925a10baa592674f6c4bae3d5.jpg",
    "link": "https://www.youtube.com/watch?v=sftHVocjd9o",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lyubov-moya-pechal-moya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=sftHVocjd9o",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-804ebb0819d326",
    "title": "Отец Сергий",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8bb/rv79jhd06kyq7spjlcc1ggtldvmml3do/11ca3b7c5002b90ba78867b5438cbc19.jpg",
    "link": "https://www.youtube.com/watch?v=-NjVL0hEheU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/otets-sergiy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=-NjVL0hEheU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8f63637233be80",
    "title": "Поворот",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/462/n4p4myueaj5iaq135ujeowxrsw8ospj4/f4c18aa9fb1b9047d10ac229fea88625.jpg",
    "link": "https://www.youtube.com/watch?v=8FH28tuV9x8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/povorot/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=8FH28tuV9x8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4619f6d508be0c",
    "title": "Поздняя ягода",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a8e/3ik2fb5p4n89hjqq3fu554nlrw1d6wts/592399e015bbcf29a7da419c0b93d613.jpg",
    "link": "https://www.youtube.com/watch?v=Gr0n3d2BiEQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pozdnyaya-yagoda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Gr0n3d2BiEQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2b70c1e8ac120c",
    "title": "Право первой подписи",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/bbd/srwjkvy1on94nms0rdr2g92kyp2nroq9/f9789968a271c540aee54c3e08745170.jpg",
    "link": "https://www.youtube.com/watch?v=GBQX4CBX8x0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pravo-pervoy-podpisi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GBQX4CBX8x0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3c27666d9b11b5",
    "title": "Предварительное расследование",
    "year": 1978,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/421/1rtejey06xo3havh3liw14z7rkdb27d0/3300a2175bfdeaa9f51d26ee7ffe6dc3.jpg",
    "link": "https://www.youtube.com/watch?v=MWciprOqegw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/predvaritelnoe-rassledovanie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=MWciprOqegw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1b2e7486c8af4d",
    "title": "Пять вечеров",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/aed/287fes28qcjzebjuas8crsz0260b76bl/ad3e23cc3c9be8d808e1912f63318aec.jpg",
    "link": "https://www.youtube.com/watch?v=p9mC85IOkDc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pyat-vecherov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=p9mC85IOkDc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f4bf820313b872",
    "title": "Сдается квартира с ребенком",
    "year": 1978,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/45a/73l4y9t3e8n4b3tod1jnreevbwy7il65/f53de7cec6572cbe41ec0dab5a70b760.jpg",
    "link": "https://www.youtube.com/watch?v=Do1rpZnXibg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sdaetsya-kvartira-s-rebenkom/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Do1rpZnXibg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a72b1b4ce12c9a",
    "title": "Старомодная комедия",
    "year": 1978,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/137/3131ssoqtecypo1bu9bx0juiwdyysoku/51bcbd74c3d7b634edd062e933719fa6.jpg",
    "link": "https://www.youtube.com/watch?v=WgPmih-9C-Q",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/staromodnaya-komediya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=WgPmih-9C-Q",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f8ba032c5deb09",
    "title": "Тактика бега на длинную дистанцию",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/641/cxxonlir08gl3w3y2j9feg70x3zvw0qk/9c50b9967e1e05e4f36225a8ca936d7d.jpg",
    "link": "https://www.youtube.com/watch?v=T4LO1498Cxo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/taktika-bega-na-dlinnuyu-distantsiyu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=T4LO1498Cxo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f976c1f2b4f223",
    "title": "Территория",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0e4/lwou0qab8da2a35nd73uted0hdc1gvkf/e3a1c3c7fa82936631b32380b2b55612.jpg",
    "link": "https://www.youtube.com/watch?v=NbqJt-1-4cU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/territoriya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=NbqJt-1-4cU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f0221c0f0208cf",
    "title": "Уроки французского",
    "year": 1978,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1cf/qk0bkkky13lrsj4ehedm0m09gaals8hj/4e824d5b8cfef2464a2384184db56930.jpg",
    "link": "https://www.youtube.com/watch?v=GMlQpHDfp-Y",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/uroki-frantsuzskogo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GMlQpHDfp-Y",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-273e1d2c69bdb0",
    "title": "Целуются зори",
    "year": 1978,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4b7/17qhniql9nrn0ubqud3eqk79cgbgi055/f5d27309e878434b3036e018e9769e0b.jpg",
    "link": "https://www.youtube.com/watch?v=zIgfXYiJHuI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tseluyutsya-zori/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=zIgfXYiJHuI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c99a3496d531f8",
    "title": "В зоне особого внимания",
    "year": 1977,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a1b/307nr1oiyxbjqunhviydbxvklc4vv7y1/2342afe594c43e7dd7186571e561264b-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=0xqSmIBZHMM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/v-zone-osobogo-vnimaniya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=0xqSmIBZHMM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e1f75cdffe057e",
    "title": "В четверг и больше никогда",
    "year": 1977,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f03/h8j24t9gienppyjsb7t0i9r9whopaxvs/a7f54352a61bb64f03635e02048c7859.jpg",
    "link": "https://www.youtube.com/watch?v=H9mfgEcORLU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/v-chetverg-i-bolshe-nikogda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=H9mfgEcORLU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1addc23e3fc42b",
    "title": "Голубой портрет",
    "year": 1977,
    "genre": "Детский, Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b61/ajgqhjj9ryzgin7dsaz2yzyelvg23tli/168917.jpg",
    "link": "https://www.youtube.com/watch?v=10oGM30Jx_Y",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/goluboy-portret/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=10oGM30Jx_Y",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9058b73661a364",
    "title": "Журавль в небе",
    "year": 1977,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/664/khrebo0zu0241aw3xwluww8ya9xq811o/119b4723290c0f97fdbe6862d8128c41.jpg",
    "link": "https://www.youtube.com/watch?v=FLm2Aok4VM0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhuravl-v-nebe/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=FLm2Aok4VM0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-65fda084c4ffef",
    "title": "Инкогнито из Петербурга",
    "year": 1977,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e4d/6ex1c56i9hbwjor00ubrlyv0woc5r5zl/e32a8577ba9baccf657e632d34894694.jpg",
    "link": "https://www.youtube.com/watch?v=UIM9wSOzJV0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/inkognito-iz-peterburga/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=UIM9wSOzJV0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2c7de8fdbcc945",
    "title": "Мимино",
    "year": 1977,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/342/iyx5z35f78xl4e1r8fmk76teqhwvq8rm/adca22562b0ab6ae499b4bdb37d7b116.jpg",
    "link": "https://www.youtube.com/watch?v=P4k2LNPRV-0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/mimino/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=P4k2LNPRV-0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-747f0893afc23a",
    "title": "Ночь над Чили",
    "year": 1977,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/880/bdm3sj6svo49bgdrhf0v61lz58pvs15m/5a05ab333c5cfd6fc5d221689d238ff9.jpg",
    "link": "https://www.youtube.com/watch?v=_CcGGBPFh1I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/noch-nad-chili/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=_CcGGBPFh1I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7f1031dae84839",
    "title": "Позови меня в даль светлую",
    "year": 1977,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/817/kaxtescg5vqed10grxd19petwz5p8z9g/9d2a89799c2d4532a20e3a9e56d3f5aa.jpg",
    "link": "https://www.youtube.com/watch?v=RTWMltXur3Y",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pozovi-menya-v-dal-svetluyu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=RTWMltXur3Y",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-38458823cac1ac",
    "title": "Рудин",
    "year": 1977,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d62/5108fln09csenv10ix67sqiguqnczhjj/50a4571011974672a23a857c52724cd2.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240777",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/rudin/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240777",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=m51WtHXWHRA",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6052c10ee5eccc",
    "title": "Смешные люди",
    "year": 1977,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c89/mn4julcd8r0xo02os69xoxji0gg72tm0/1cbf603ac5b573b14434d6473d204590.jpg",
    "link": "https://www.youtube.com/watch?v=nKzTV2YPHkI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/smeshnye-lyudi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=nKzTV2YPHkI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-27652decb81e67",
    "title": "Степь",
    "year": 1977,
    "genre": "Фильм",
    "actors": "",
    "poster": "",
    "link": "https://rutube.ru/video/70861fbae89e4d29f2dc35dad1f29f56/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/70861fbae89e4d29f2dc35dad1f29f56/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-2a0bc02a906985",
    "title": "Странная женщина",
    "year": 1977,
    "genre": "Фильм",
    "actors": "",
    "poster": "",
    "link": "https://rutube.ru/video/69c10c5669858266bfdc0bd9c938666a/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://rutube.ru/plst/520336/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/69c10c5669858266bfdc0bd9c938666a/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-3188104526fc47",
    "title": "Судьба",
    "year": 1977,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/12f/d3l3o10t2p61tsrhvi8eqcccgo7rujdw/Sudba-4.jpg",
    "link": "https://www.youtube.com/watch?v=S8WCv3qz4DM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sudba/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=S8WCv3qz4DM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3d5b74aa833190",
    "title": "Схватка в пурге",
    "year": 1977,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f7d/n0fneresxn4v078mh6q2l1bjt36ado58/f210497a454565eb61a4d3fca5ff4ad4.jpg",
    "link": "https://www.youtube.com/watch?v=ElwHTyrgIt8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/skhvatka-v-purge/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ElwHTyrgIt8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-932b89222d7591",
    "title": "Трактир на Пятницкой",
    "year": 1977,
    "genre": "Криминальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/aab/bgmihhfcsskkop0w4g1v6bopl6wimol0/3e5e9a6edf31b6c558995579e7a98bc0.jpg",
    "link": "https://www.youtube.com/watch?v=P1XM8A-YdRU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/traktir-na-pyatnitskoy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=P1XM8A-YdRU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ae0a68ee1afeea",
    "title": "Безотцовщина",
    "year": 1976,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/091/cvaqcnqzoin6avg8dzkhjcd6ixxj4g0u/d5a6438ff1678ddcfa7b4f6b81658621.jpg",
    "link": "https://www.youtube.com/watch?v=XNlmEz7fYzo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bezottsovshchina/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=XNlmEz7fYzo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6da3f4639843b8",
    "title": "Бешеное золото",
    "year": 1976,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0b2/w0oo4x33l008mppfr33rcot43sdakiay/5729e7bfe6ddfbe415e1c04b962d042f.jpg",
    "link": "https://www.youtube.com/watch?v=kdPkRi95ZtI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/beshenoe-zoloto/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kdPkRi95ZtI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-09c6df76854857",
    "title": "Восхождение",
    "year": 1976,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/98a/3igdvgaoahv4uagfr7wx2tb2bjotbdo9/Voskhozhdenie-poster-3.jpg",
    "link": "https://www.youtube.com/watch?v=VteY61FDhc8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/voskhozhdenie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=VteY61FDhc8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-27df3bf435c4b1",
    "title": "Додумался, поздравляю!",
    "year": 1976,
    "genre": "Детский",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e58/cdpr7icfzl5lml09i5p50p0s53hji6se/17afc75f3772ac0d8a8932ff901b21ce.jpg",
    "link": "https://www.youtube.com/watch?v=QuRQLP54Qfc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dodumalsya-pozdravlyayu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=QuRQLP54Qfc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7ff42877ec3b64",
    "title": "Киноальманах \"Сто грамм\" для храбрости\". Какая наглость",
    "year": 1976,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/18e/3nmllu7yqrjczdisn0t6da2rf81d21od/f07ee158802a6942b8bb16c5c841a03b.jpg",
    "link": "https://www.youtube.com/watch?v=G0wDk9riqTE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kinoalmanakh-sto-gramm-dlya-khrabrosti-kakaya-naglost/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=G0wDk9riqTE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5632d176355c5e",
    "title": "Мама",
    "year": 1976,
    "genre": "Музыка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/26f/6yicvry129deyqiz9ceqiojhn075j2i3/cef35d3a4af61f26de0ab9c1ea4ab5d0.jpg",
    "link": "https://www.youtube.com/watch?v=7_3XBQTNsdc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/mama/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7_3XBQTNsdc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1917a35536df24",
    "title": "Повесть о неизвестном актере",
    "year": 1976,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b2c/8beohsk6gd0od2pc1ay0x5pfcbl20i50/0489b887b6fc9842ec5ce5abad80387e.jpg",
    "link": "https://www.youtube.com/watch?v=mwaAkl6dAXM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/povest-o-neizvestnom-aktere/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=mwaAkl6dAXM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-bd35fc7580a3cc",
    "title": "Подранки",
    "year": 1976,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/24f/8d0yfd1pdhifbywhh33249mzjmym0bi9/75abb27545ff577cf76a1fb22155132d.jpg",
    "link": "https://www.youtube.com/watch?v=PJqpJ0XA_cM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/podranki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=PJqpJ0XA_cM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4bb700f663c011",
    "title": "Сказ про то, как царь Петр арапа женил",
    "year": 1976,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4e5/ydqy40861i106lsrylh17y8muclxg5z2/7bb7a051272ff859d6efbf1e1683c5ec.jpg",
    "link": "https://www.youtube.com/watch?v=aePYhB1VHfY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/skaz-pro-to-kak-tsar-petr-arapa-zhenil/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=aePYhB1VHfY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e52307b4eca1ea",
    "title": "Слово для защиты",
    "year": 1976,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ba6/od6fi3lpzcxav5cmdrn3cc39ewcda9db/615171158eb15e636e49d98c1d1586f5.jpg",
    "link": "https://www.youtube.com/watch?v=QkQe8nC9SvI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/slovo-dlya-zashchity/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=QkQe8nC9SvI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-081aa828d28c9a",
    "title": "Ты - мне, я - тебе",
    "year": 1976,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/252/flzq4gvhg5s8gowzrh7sm93opxovw187/4364e406c185a9a882f5ee2d886fc2c8.jpg",
    "link": "https://www.youtube.com/watch?v=GpRwjWEvizQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ty-mne-ya-tebe/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GpRwjWEvizQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0072613",
    "imdbId": "tt0072613",
    "title": "Афоня",
    "originalTitle": "Afonya",
    "year": 1975,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0072613/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/97251d193ac780c0138596f3aea972c0/",
    "sourcePage": "https://rutube.ru/video/97251d193ac780c0138596f3aea972c0/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/97251d193ac780c0138596f3aea972c0/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-ddc9a36dba8a35",
    "title": "Когда дрожит земля",
    "year": 1975,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ead/q1b01h8t46frzm9pb1x2hdyfsbw7mwcx/5bb2199ac69c5d643858fcecacb0ef13.jpg",
    "link": "https://www.youtube.com/watch?v=YUI_yTaPHcs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kogda-drozhit-zemlya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=YUI_yTaPHcs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-028141f5a19cd4",
    "title": "Когда наступает сентябрь…",
    "year": 1975,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2da/d13lhiydr8clnedgf07j2x5l7yyz99x2/84c31193ad181efef6caa3281caae32b.jpg",
    "link": "https://www.youtube.com/watch?v=aro62hcoiYE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kogda-nastupaet-sentyabr/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=aro62hcoiYE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ce14c1d133c91d",
    "title": "На ясный огонь",
    "year": 1975,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b2e/qx2derudysfn4lhg7vmhrsry27gx9eww/8b4066ec8872b681971f5e28c5baad0d.jpg",
    "link": "https://www.youtube.com/watch?v=b1h3e3mdMnM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/na-yasnyy-ogon/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=b1h3e3mdMnM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-bcc0d3ac06f4f3",
    "title": "Не может быть!",
    "year": 1975,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/536/tjwzpcq74q9ouuljvv6aap11h46q74qf/1920x_6_.jpg",
    "link": "https://www.youtube.com/watch?v=DZHXRy-FTuM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ne-mozhet-byt/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=DZHXRy-FTuM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-51fbcff6cf71be",
    "title": "Они сражались за Родину",
    "year": 1975,
    "genre": "Драма, Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f82/30sxzxqyc3jd2uc8tuu6eogfmmpc5qtt/ddc39837191049c79c351784c0868216.jpg",
    "link": "https://www.youtube.com/watch?v=xfUlR_nuBb4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/oni-srazhalis-za-rodinu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=xfUlR_nuBb4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f34b4cfd2a1732",
    "title": "Последняя жертва",
    "year": 1975,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/286/jvj378j5xpazy14pgfl9p5by53qgh09e/1549e115582b256543caea09a04ef5e8.jpg",
    "link": "https://www.youtube.com/watch?v=H5PdjPF4l6A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poslednyaya-zhertva/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=H5PdjPF4l6A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c24970aa0425ba",
    "title": "Раба любви",
    "year": 1975,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b16/52rflr6ztyebt1otoqqtiex648z2y424/b3694e14a2a4c4c92afee8d0cc3a7565.jpg",
    "link": "https://www.youtube.com/watch?v=majTxmCiw5k",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/raba-lyubvi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=majTxmCiw5k",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-74d1fe61646a65",
    "title": "Семья Ивановых",
    "year": 1975,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/812/kaqpa32lm3441595if5l2lr66fwshalx/6ad33d041a034414602e5cdcf353a8e0-_1_-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=boZieslwLAk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/semya-ivanovykh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=boZieslwLAk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d0a9949af4f490",
    "title": "Спартак",
    "year": 1975,
    "genre": "Балет",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d3d/fpn196eukxhw5s55m8dmblw8t9qdixht/bec1232cdf949b20e57269b5e334e326.jpg",
    "link": "https://www.youtube.com/watch?v=SAKMCfUZ8Fk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/spartak/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=SAKMCfUZ8Fk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2f423e1322fdab",
    "title": "Сто дней после детства",
    "year": 1975,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/74c/5uhm2xy1v5yi8bb8ej1u16r2y99q819e/b925394e3cf26c8306eb7b738905e8b8.jpg",
    "link": "https://www.youtube.com/watch?v=0PGARFpoSuQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sto-dney-posle-detstva/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=0PGARFpoSuQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-11a2f3577b563f",
    "title": "Автомобиль, скрипка и собака Клякса",
    "year": 1974,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/77b/vis3nc5wyx4vv09ppluiqa3naw0sm0e5/ad9128802667f96175e759918c7aa89c.jpg",
    "link": "https://www.youtube.com/watch?v=_Uf0uSOyULE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/avtomobil-skripka-i-sobaka-klyaksa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=_Uf0uSOyULE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-46f3727b836e68",
    "title": "Большой аттракцион",
    "year": 1974,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1ba/djsp6ehqakdesnhi9a91nq5b9ard6ivw/935f716d8ac6e294fdcd9ad0408bc6fd.jpg",
    "link": "https://rutube.ru/video/93a932c7d55ae7404e6d8d19cf1c5f32/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bolshoy-attraktsion/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/93a932c7d55ae7404e6d8d19cf1c5f32/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240770",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=cwCflkT13IU",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1ac696d0881475",
    "title": "Вылет задерживается",
    "year": 1974,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6da/npjp6g5rjc49ypidofefe72fgr1slie7/efcc28f5a02b5f371ddc2f81932e71fa-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=RqJDq6e1l8w",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vylet-zaderzhivaetsya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=RqJDq6e1l8w",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d9bfabfb518afe",
    "title": "Зеркало",
    "year": 1974,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c11/u1jcfdngs7tx8pmgn81ms24mi7ozjm09/96e246c96f54949f0fd2ae26e01e0d4c.jpg",
    "link": "https://www.youtube.com/watch?v=2ieiLy_HrHA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zerkalo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=2ieiLy_HrHA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0cd73681b86131",
    "title": "Кыш и Двапортфеля",
    "year": 1974,
    "genre": "Детский",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8c4/rm2cvwbbq5f47iy2k4r8amyr9v0myfac/1920x_17_.jpg",
    "link": "https://www.youtube.com/watch?v=7yU6u_tYdYg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kysh-i-dvaportfelya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7yU6u_tYdYg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-bf781f6688d561",
    "title": "Любовь земная",
    "year": 1974,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d94/l3zgs4q87hc9bm7dhdwlg3vxgscuerpu/e89966f447a3a81139ed83349a8e1226.jpg",
    "link": "https://rutube.ru/video/11433ae6d9912310ae069cea0649fdcd/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/11433ae6d9912310ae069cea0649fdcd/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://www.youtube.com/watch?v=Q4QZ11iuq1c",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b629181b6541f1",
    "title": "Москва, любовь моя",
    "year": 1974,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/164/vdtuduqfgzuia6anx5civc8171861kha/6c391b37b2349759df269dfe644ccb82.jpg",
    "link": "https://www.youtube.com/watch?v=SMkjDijxwq4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/moskva-lyubov-moya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=SMkjDijxwq4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-58dadac6047004",
    "title": "Осень",
    "year": 1974,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/968/f22kl8y112hctu20n5g1v7ecrc3v03oa/5d6ba8b07291293aaa8547bdf9f477c3.jpg",
    "link": "https://www.youtube.com/watch?v=hwYIg2l71Nc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/osen/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=hwYIg2l71Nc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-829d4bd83dc713",
    "title": "Помни имя своё",
    "year": 1974,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/689/glq33qz90kpls9r0jmwdb19z7up32eqx/pomni-imya-svoe-poster.jpg",
    "link": "https://www.youtube.com/watch?v=R4B-qMqV7cA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pomni-imya-svoye/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=R4B-qMqV7cA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e6d09dc8c4c075",
    "title": "Три дня в Москве",
    "year": 1974,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ba8/fp2e58qjhxdbxxzuhjs423804qlg0cqm/4f82baf0cb1dd82906f1b0331b82d588-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=mmN7XnCw4mM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tri-dnya-v-moskve/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=mmN7XnCw4mM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4e5f37c6e98149",
    "title": "Дача",
    "year": 1973,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6da/dbxs1c3dboeat2h1gbzvyh2v4shf35v4/4bf9726df0944a2d96afbc1f61e671fb.jpg",
    "link": "https://www.youtube.com/watch?v=B_vT_zqVrMk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dacha/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=B_vT_zqVrMk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f6713934167a19",
    "title": "Дела сердечные",
    "year": 1973,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b3d/w3vqvue7gfgxq5y1g21u29cac8f5htnc/e0b99b16d2f0cea5b9321bb0a7639361.jpg",
    "link": "https://www.youtube.com/watch?v=7vMUnFt3OzE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dela-serdechnye/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7vMUnFt3OzE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1df782ffa77402",
    "title": "Дети Ванюшина",
    "year": 1973,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c3d/4qszdibpic9gq9kbzuyl5is2tgdqyrmd/e46b8d5f232acb984e109de59ceee125.jpg",
    "link": "https://www.youtube.com/watch?v=IsKKZA3eXCM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/deti-vanyushina/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=IsKKZA3eXCM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0136624",
    "imdbId": "tt0136624",
    "title": "Земля Санникова",
    "originalTitle": "Zemlya Sannikova",
    "year": 1973,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0136624/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/517a03c96cb712b66c3490e8c5460271/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/517a03c96cb712b66c3490e8c5460271/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "ivan-vasilevich",
    "imdbId": "tt0070233",
    "title": "Иван Васильевич меняет профессию",
    "year": 1973,
    "genre": "Комедия",
    "actors": "Юрий Яковлев, Леонид Куравлёв, Александр Демьяненко",
    "poster": "https://images.metahub.space/poster/small/tt0070233/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/de108b940b59e5e9d361077328ca9201/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/de108b940b59e5e9d361077328ca9201/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456239940",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=TQ8onQu5QKY",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-72beb2200580aa",
    "title": "Исполнение желаний",
    "year": 1973,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c13/xe97bleu424v95f3ctb4nkcm1tk8bw4l/c3a71845d19ec542f0f053ce7a832a7c.jpg",
    "link": "https://rutube.ru/video/5adc00a0b6791af215a7cdbc39144ec5/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ispolnenie-zhelaniy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5adc00a0b6791af215a7cdbc39144ec5/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240771",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=daPRLS3d2CQ",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a300cfe3148d8f",
    "title": "Каждый день доктора Калинниковой",
    "year": 1973,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2aa/x1art5amj0zu0p9apu5nd01w0d4x4kvn/a831251f5622cd4827acceb5d87cf5ce.jpg",
    "link": "https://www.youtube.com/watch?v=weGUbmwC-r0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kazhdyy-den-doktora-kalinnikovoy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=weGUbmwC-r0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-000c1df91ec673",
    "title": "Мачеха",
    "year": 1973,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/55c/3w79z08ir5gnhp056uf90rr3zdzsru3h/2f3b1b93db3c349082d5ec5448b6e8cc.jpg",
    "link": "https://www.youtube.com/watch?v=M2v970u8TCI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/machekha/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=M2v970u8TCI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-cf22864c55a9c5",
    "title": "Много шума из ничего",
    "year": 1973,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/73f/7kk50ubnnqmc7mvku98n7c0sirut7byr/87369890d6d36aabc1ea7d301de819d4.jpg",
    "link": "https://www.youtube.com/watch?v=SPAl2nRU0z0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/mnogo-shuma-iz-nichego/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=SPAl2nRU0z0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-588bc22110a608",
    "title": "Молчание доктора Ивенса",
    "year": 1973,
    "genre": "Фантастика",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/235/84zbx16woujzmvpx32x7m6miltnrtbwm/59f4deeb08c42c1e65cee0b57b705093.jpg",
    "link": "https://www.youtube.com/watch?v=VFaAIKr0HQ4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/molchanie-doktora-ivensa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=VFaAIKr0HQ4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2cbe2ad55acefb",
    "title": "Невероятные приключения итальянцев в России",
    "year": 1973,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3bb/2foyutcf8kvq52cr4utb03u3dv42wd73/e256a5f93eedc781152d76b14245ba01.jpg",
    "link": "https://www.youtube.com/watch?v=0B3nK-k0KzQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/neveroyatnye-priklyucheniya-italyantsev-v-rossii/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=0B3nK-k0KzQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c0eb1c79bbe2c9",
    "title": "Неисправимый лгун",
    "year": 1973,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c54/g9ys0mr352b2vudkcl99hqrpb1cttm1g/45e62d3e0fc27f19cda4e601625baa9f.jpg",
    "link": "https://www.youtube.com/watch?v=IsbjcE8w0ps",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/neispravimyy-lgun/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=IsbjcE8w0ps",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1c8207ab63fd11",
    "title": "Нейлон - 100%",
    "year": 1973,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/788/pnav9tpt1k07p2gihugrtcauo87xoa2l/6cc379f53e4bc12b4c38e9a9ee53f0b4.jpg",
    "link": "https://www.youtube.com/watch?v=9GoZ-EO1hvQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/neylon-100/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=9GoZ-EO1hvQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b2a3922873dabb",
    "title": "С тобой и без тебя",
    "year": 1973,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/679/575q8kp3okhws0ppnumgcol24oozriqv/194ad7563b039c8e9d3084681160c61f.jpg",
    "link": "https://www.youtube.com/watch?v=i_BfsEy-oNk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/s-toboy-i-bez-tebya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=i_BfsEy-oNk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e4bb6be8110738",
    "title": "Совсем пропащий",
    "year": 1973,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8c9/fw4kg90tygbkz78gbst2r4l5fkh7kzm6/f18d37f14edf20d4dca012a01841a73a.jpg",
    "link": "https://www.youtube.com/watch?v=wlzUJVMvnuQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sovsem-propashchiy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=wlzUJVMvnuQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3517ce1b521ded",
    "title": "Черный принц",
    "year": 1973,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cb0/mri793b6l7q9yy9h8w441zaqv32d84kc/9135b6ffd84baa01f92f5848a5b8de9c.jpg",
    "link": "https://www.youtube.com/watch?v=aF_JGW8moxc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chernyy-prints/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=aF_JGW8moxc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-79c5b09667471f",
    "title": "Эта веселая планета",
    "year": 1973,
    "genre": "Фантастика",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d2e/34kxbb541unyxu7mttku1hbkupk9q4wh/35ae58c3c689a32ad7da1ff2ad449bd2-_1_.jpeg",
    "link": "https://www.youtube.com/watch?v=xeQYVvKr5Mo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/eta-veselaya-planeta/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=xeQYVvKr5Mo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3353ac2530a36f",
    "title": "Горячий снег",
    "year": 1972,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cc5/qp3lg2142894et5aq1bsftefskrcso3u/576x.jpg",
    "link": "https://www.youtube.com/watch?v=Ay-vJ4OUDjM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/goryachiy-sneg/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Ay-vJ4OUDjM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-246c4c44c88975",
    "title": "И все-таки я верю",
    "year": 1972,
    "genre": "Документальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ad8/9mt31dwkmycdwmfavr8c5zgc03yer2ge/de6e34fb28c16918ff8ec8a26e0a9471.jpg",
    "link": "https://www.youtube.com/watch?v=dHIGtB13vYQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/i-vse-taki-ya-veryu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=dHIGtB13vYQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-247390db168948",
    "title": "Командир счастливой \"Щуки\"",
    "year": 1972,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/53b/mzawlh9js7oedcuxe8t2fhxz6l3t8o14/d6f83fbaeeeaff84454469deb470d448.jpg",
    "link": "https://www.youtube.com/watch?v=XlX1IjPhmVU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/komandir-schastlivoy-shchuki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=XlX1IjPhmVU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-45ff9db23bd556",
    "title": "Самый последний день",
    "year": 1972,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/17d/1h15i3f8ndt96b34iyz4e9n3vg1zhwrm/33d192ee621764b8108518884ac09838.jpg",
    "link": "https://www.youtube.com/watch?v=jusB8x0ywrI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/samyy-posledniy-den/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=jusB8x0ywrI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9d53c636514ad3",
    "title": "Точка, точка, запятая",
    "year": 1972,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ce8/9128gyc29su23atvfkt4gc3h7304qjar/be5a69f1a1d681ad3aeeedc5a1531d0d.jpg",
    "link": "https://www.youtube.com/watch?v=9or1F07gh6Q",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tochka-tochka-zapyataya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=9or1F07gh6Q",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-02b4dfec710dc8",
    "title": "Укрощение огня",
    "year": 1972,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/972/9uen12f1ph1sk4g6frnp893tx7xo1sfy/36049b449a2a742c48154d0c7ceb3dde.jpg",
    "link": "https://rutube.ru/video/5f546d43a8f15ef49a5aec53098c8a7a/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ukroshchenie-ognya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/5f546d43a8f15ef49a5aec53098c8a7a/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240999",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=k4h_ebC8KyY",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d372819ae74710",
    "title": "Четвертый",
    "year": 1972,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f3f/wj6xw0inzsf2qkdi3dvamr7r7li6iyax/a1bb1d5cb07e369615ec800b17b844cd.jpg",
    "link": "https://www.youtube.com/watch?v=_PxNkb5-YII",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chetvertyy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=_PxNkb5-YII",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1dee5b11cec7e4",
    "title": "Двенадцать стульев",
    "year": 1971,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9ea/rdv8yhmo68u6d13qqx41dk25mf7m3hxf/2af7041f77ebfc6307067c6e5c00f1d2.jpg",
    "link": "https://www.youtube.com/watch?v=P8t2dbJ7YXY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dvenadtsat-stulev/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=P8t2dbJ7YXY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0068519",
    "imdbId": "tt0068519",
    "title": "Джентльмены удачи",
    "originalTitle": "Gentlemen of Fortune",
    "year": 1971,
    "genre": "Комедия, Драма, Криминал, Детектив",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0068519/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/8f50ed5a7841ff1418671a3c6b7440d4/",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dzhentlmeny-udachi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/8f50ed5a7841ff1418671a3c6b7440d4/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456239960",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=8tJPKSz6Gaw",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e5d676c5b999f4",
    "title": "Егор Булычов и другие",
    "year": 1971,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c79/kpk4gwyrfuvlh4reeamo9852sv70xvyq/c1dd1f38c9b854f26c21034f18bcb5dc.jpg",
    "link": "https://www.youtube.com/watch?v=ecZZ9XkyK6w",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/egor-bulychov-i-drugie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ecZZ9XkyK6w",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-93684d10b208b6",
    "title": "Ехали в трамвае Ильф и Петров",
    "year": 1971,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/497/ug76kv0zackqv7so4aq6mebjci8elck2/519440c845f073eb27d4294856799578.jpg",
    "link": "https://www.youtube.com/watch?v=ZqX3XXGH0hU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ekhali-v-tramvae-ilf-i-petrov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ZqX3XXGH0hU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-27dd941fe77f02",
    "title": "Комитет 19-ти",
    "year": 1971,
    "genre": "Приключения, Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/25f/7fbehaf4ssf67svxth7p8c2ub7s31a17/94123-_1_min.jpg",
    "link": "https://www.youtube.com/watch?v=KRWVZh6gsWU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/komitet-19-ti/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=KRWVZh6gsWU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7c6be22a288a6e",
    "title": "Мальчики",
    "year": 1971,
    "genre": "Детский",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/45a/as831jayngl86yiiclew9mzqewocu5n4/ba20b816ab6e080782ee33056cbd1a39-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=HkrP2H_t6QE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/malchiki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HkrP2H_t6QE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d901d11f119641",
    "title": "Молодые",
    "year": 1971,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/48e/0niog8gvuxp9up4f8460y7gqhg1u0ok2/7f689358bbdd52e89de18f589871c1a9.jpg",
    "link": "https://www.youtube.com/watch?v=1Ig00Nj-sUs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/molodye/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=1Ig00Nj-sUs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b1202caad37f24",
    "title": "Пой песню, поэт",
    "year": 1971,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/77d/dse2bvx0xzpqvhocm3xml51eqsjy20ku/ff672c2b31d4089addef961ee6113d4b.jpg",
    "link": "https://www.youtube.com/watch?v=1Nm1fawwV4s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poy-pesnyu-poet/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=1Nm1fawwV4s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e62cbe9bcea68a",
    "title": "Преждевременный человек",
    "year": 1971,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5f5/ykjus011i2qrsfkbe7zverox81ckm3go/448e03802130f345034c49421d1758c5.jpg",
    "link": "https://www.youtube.com/watch?v=ihhZavHcX18",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/prezhdevremennyy-chelovek/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ihhZavHcX18",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-de278df83b7388",
    "title": "Пришел солдат с фронта",
    "year": 1971,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f01/zmsnr6kg5kmohine3x1rgedizsbr4f9t/prishel-soldat.jpg",
    "link": "https://www.youtube.com/watch?v=1OxY3kYVd6A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/prishel-soldat-s-fronta/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=1OxY3kYVd6A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-79ac2b4ab9e5c3",
    "title": "Пропажа свидетеля",
    "year": 1971,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ac0/1y5lv34z55xor1pz21ap3w3mn51q2vmi/3fda8f2ac6b185e87a0ca5309fcef0d2.jpg",
    "link": "https://www.youtube.com/watch?v=GH8aNso6oVU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/propazha-svidetelya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GH8aNso6oVU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6c478b0849641e",
    "title": "Седьмое небо",
    "year": 1971,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e0c/r7o1m1fw0llclcoa3u13p6xoaqday1yp/5dcd49bfb60ba9af95d93af415741aa1.jpg",
    "link": "https://www.youtube.com/watch?v=HDwTiUluWbs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sedmoe-nebo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HDwTiUluWbs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-969fcfe6da74ac",
    "title": "Старики-разбойники",
    "year": 1971,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/083/amfop58ob5m6s2ps7s4m9v4w9v9jh530/6ee28b15febfd32b6f05ef1d28e8862f.jpg",
    "link": "https://www.youtube.com/watch?v=Sl692kOCc6Q",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/stariki-razboyniki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Sl692kOCc6Q",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5a51b69d4db71c",
    "title": "Телеграмма (1971)",
    "year": 1971,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f7a/a86ca44vboe6wnfvxa8fxndm08196pcw/316f23cc9c18ca1eac901b35248e3f49.jpg",
    "link": "https://www.youtube.com/watch?v=aMWbDj1lNNM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/telegramma-1971/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=aMWbDj1lNNM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0067894",
    "imdbId": "tt0067894",
    "title": "Ты и я",
    "originalTitle": "You and Me",
    "year": 1971,
    "genre": "Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0067894/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/ad91b379330d7ec30cad032ca7128312/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/ad91b379330d7ec30cad032ca7128312/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-a5dcca46025aa7",
    "title": "Белорусский вокзал",
    "year": 1970,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/33b/9ekfm1hhu1y0azumn0seb8fhhjgpto6o/ea2ad6bca8b9623f9402c7b6368e4090.jpg",
    "link": "https://www.youtube.com/watch?v=AafJinhS1fc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/belorusskiy-vokzal/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=AafJinhS1fc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f5bd4d1129233d",
    "title": "Вас вызывает Таймыр",
    "year": 1970,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/252/m3bdud1k3lb22yhsa0hy9w9pb3czs2lx/h45rqkegj0ads25m19swkkmb2atc79b8.jpg",
    "link": "https://www.youtube.com/watch?v=-ZD1PsD8Owc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vas-vyzyvaet-taymyr/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=-ZD1PsD8Owc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-aa0d885f7e3f6b",
    "title": "Возвращение \"Святого Луки\"",
    "year": 1970,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8c7/h9gqoy208gfqf328w77x807w3pljcbuw/6231588c165e77bda050996ae925ddb8.jpg",
    "link": "https://www.youtube.com/watch?v=BEexS6oTdhQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vozvrashchenie-svyatogo-luki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=BEexS6oTdhQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0065671",
    "imdbId": "tt0065671",
    "title": "Дядя Ваня",
    "originalTitle": "Uncle Vanya",
    "year": 1970,
    "genre": "Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0065671/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/e965b253d09f6359d71ea3e328740503/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e965b253d09f6359d71ea3e328740503/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-69d67afef554d0",
    "title": "Карусель",
    "year": 1970,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b85/tasg3ptbr9cg3fkibgntxyv3wy1g31lc/9bfaea0edf297cd3f773eafe1a122ab4.jpg",
    "link": "https://www.youtube.com/watch?v=t_rmuj4n1Gg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/karusel/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=t_rmuj4n1Gg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-240103e0259d4a",
    "title": "Один из нас",
    "year": 1970,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a9f/nk1o3t3r4hgoh30ckmkun5mlixb5imxx/4d136b2a950a08c1b8ee9c8d8dcc0639.jpg",
    "link": "https://www.youtube.com/watch?v=tLTGO4n4kco",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/odin-iz-nas/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=tLTGO4n4kco",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6351095dbae55d",
    "title": "Опекун",
    "year": 1970,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/437/cu9b89qv7fua4a0quhbqpboee40usz5z/04471df6b55b00598794d9ccecbdf061.jpg",
    "link": "https://www.youtube.com/watch?v=KxJeEctWvxc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/opekun/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=KxJeEctWvxc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a71a643237e7eb",
    "title": "Песни моря",
    "year": 1970,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/092/ou3xtfc4ahwcnp6sahb4nowy8snflg8l/accca7b9b85788330f98fce7d60bb89c.jpg",
    "link": "https://www.youtube.com/watch?v=rjqVBGWgeTk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pesni-morya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=rjqVBGWgeTk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6a26871dc256f5",
    "title": "Случай с Полыниным",
    "year": 1970,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/49e/g7qrfuff0u5ct82l2dpj5zcf3q2oov5e/3a26d875ad2fe1618290a39059331974.jpg",
    "link": "https://www.youtube.com/watch?v=Ooxkt_qTgdk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sluchay-s-polyninym/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Ooxkt_qTgdk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-796eb25ee89b48",
    "title": "Спорт, спорт, спорт",
    "year": 1970,
    "genre": "Документальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0b9/v94k7fmoyeeldsjv0vp3g3gap0h8zxjo/2a69129614a3423b2339f207061edaea.jpg",
    "link": "https://www.youtube.com/watch?v=FUTA12nJ7pY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sport-sport-sport/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=FUTA12nJ7pY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-98ae1760d3a7ab",
    "title": "Адам и Хева",
    "year": 1969,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f16/ro8iebiitll4x69g8lnt4f65hni7vnw7/29707840b2b99fc45d8fb872cc1a07e4.jpg",
    "link": "https://www.youtube.com/watch?v=k8yp_tIrMCo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/adam-i-kheva/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=k8yp_tIrMCo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "white-sun",
    "imdbId": "tt0066565",
    "title": "Белое солнце пустыни",
    "year": 1969,
    "genre": "Боевик",
    "actors": "Анатолий Кузнецов, Павел Луспекаев, Спартак Мишулин",
    "poster": "https://images.metahub.space/poster/small/tt0066565/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/e7273eab7e8c43196ce17c80f1bd4dd5/",
    "sourcePage": "https://rutube.ru/video/e7273eab7e8c43196ce17c80f1bd4dd5/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e7273eab7e8c43196ce17c80f1bd4dd5/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "tt0066533",
    "imdbId": "tt0066533",
    "title": "Внимание, черепаха!",
    "originalTitle": "Attention, Turtle!",
    "year": 1969,
    "genre": "Семейный, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0066533/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/591b87fe05726931c18aeb7d55bcd109/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/591b87fe05726931c18aeb7d55bcd109/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "tt0064385",
    "imdbId": "tt0064385",
    "title": "Гори, гори, моя звезда",
    "originalTitle": "Shine, Shine, My Star",
    "year": 1969,
    "genre": "Комедия, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0064385/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/90bd6d6e5386629a5acb4ee79ae5a5e9/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/90bd6d6e5386629a5acb4ee79ae5a5e9/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456241099",
        "provider": "vk",
        "label": "VK Video"
      }
    ]
  },
  {
    "id": "mosfilm-6e5f41743316f5",
    "title": "Дворянское гнездо",
    "year": 1969,
    "genre": "Фильм",
    "actors": "",
    "poster": "",
    "link": "https://rutube.ru/video/ecad671afb3724bb66615d69ed3a9af6/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/ecad671afb3724bb66615d69ed3a9af6/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-cfcb4e38f375b0",
    "title": "Золото",
    "year": 1969,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5c5/ldtl53pw0v4gcy1m938bbm59cg6y2bc4/f89b794ee8c274d658ca2b393212a2f4.jpg",
    "link": "https://www.youtube.com/watch?v=JxKJvZYwQaE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zoloto/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=JxKJvZYwQaE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4d3097ad2d4c2d",
    "title": "Каждый вечер в одиннадцать",
    "year": 1969,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1a1/34p43npgmizjs63tctezq2c377oe3tjq/145752-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=gomSzypXTFc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kazhdyy-vecher-v-odinnadtsat/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=gomSzypXTFc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0067315",
    "imdbId": "tt0067315",
    "title": "Красная палатка",
    "originalTitle": "The Red Tent",
    "year": 1969,
    "genre": "Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0067315/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/dcd9dcbf08d177d51656c01dd7bd75b4/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/dcd9dcbf08d177d51656c01dd7bd75b4/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-d7a8ea263c390c",
    "title": "Неподсуден",
    "year": 1969,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/820/7a1y3fjeo374nipyj7sf9c9o1xxyyr4r/343af4a133bda922f28776412de3955f.jpg",
    "link": "https://www.youtube.com/watch?v=uMWb57a56c8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nepodsuden/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=uMWb57a56c8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9b3bd75d8b2688",
    "title": "Последние каникулы",
    "year": 1969,
    "genre": "Семейный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/bc4/nfaeak5as2o8iwf84r7uqw886j8s70ja/ba9b3e66ebdb20a780c8e580c758060e.jpg",
    "link": "https://www.youtube.com/watch?v=7MmI8l4VIQQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poslednie-kanikuly/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7MmI8l4VIQQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0f3bb169faaf1a",
    "title": "Свой",
    "year": 1969,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a25/8pa790p0ftykr9lrry3rw1x502zpgtqs/f3a9c2e738ff1b7d5681bf40bd590ace.jpg",
    "link": "https://www.youtube.com/watch?v=7jUMFX_hIo8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/svoy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7jUMFX_hIo8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-815a2f693e01d0",
    "title": "Старый знакомый",
    "year": 1969,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c03/m67rcf9fbclyw54islptnnwpsmmur23p/b820e1754a8abfda0a3a6879a4b9b6b7.jpg",
    "link": "https://www.youtube.com/watch?v=8kouooIt83I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/staryy-znakomyy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=8kouooIt83I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-497c87f049a155",
    "title": "Только три ночи",
    "year": 1969,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/031/cd7fk7k0cnl8vgsdua5dipsa7voq819x/15dfd70b90c216ed3f9505a2631470d6.jpg",
    "link": "https://www.youtube.com/watch?v=Em4cuXhpyqw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tolko-tri-nochi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Em4cuXhpyqw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-65b293198b83b9",
    "title": "Цветы запоздалые",
    "year": 1969,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5d9/45yhstl7gyn6ca1k4pbisggo7aeb85fj/9086d5ed8005a968acaa145bb9941eb7-_1_.jpeg",
    "link": "https://www.youtube.com/watch?v=Z1CFhPzO6K4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tsvety-zapozdalye/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Z1CFhPzO6K4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-da2e4d3187f847",
    "title": "Бег иноходца",
    "year": 1968,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ef5/av4pn1aighwfeaktxsyx508u23cji4ac/3dcce529fe67f786253fccfa7da60f97.jpg",
    "link": "https://www.youtube.com/watch?v=XVfArrDM6eY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/beg-inokhodtsa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=XVfArrDM6eY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0062759",
    "imdbId": "tt0062759",
    "title": "Бриллиантовая рука",
    "originalTitle": "The Diamond Arm",
    "year": 1968,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0062759/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/1a7baf7b3eb80925774b0174b1e2c0f9/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/1a7baf7b3eb80925774b0174b1e2c0f9/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-976886d9fbef81",
    "title": "Джамиля",
    "year": 1968,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/feb/lm9p623gzcyny3rr7kcrbo267uh07l21/7e7bb146e9fbb0f8d3a6ad3a0d37d565.jpg",
    "link": "https://www.youtube.com/watch?v=uDk_TOzgAg4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dzhamilya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=uDk_TOzgAg4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0063824",
    "imdbId": "tt0063824",
    "title": "Еще раз про любовь",
    "originalTitle": "Once Again for Love",
    "year": 1968,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0063824/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/0648fd5f7438d672b72c5d50c0b8cf2b/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/0648fd5f7438d672b72c5d50c0b8cf2b/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456241049",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=voGfZ7T8jQg",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6473cc9bb8e6fb",
    "title": "Зигзаг удачи",
    "year": 1968,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/be3/uk6v6ijt5bxfedpm78su2z3ybavi30id/1920x_42_.jpg",
    "link": "https://www.youtube.com/watch?v=rjeWVIBUbuE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zigzag-udachi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=rjeWVIBUbuE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a46bf806c49457",
    "title": "Новые приключения неуловимых",
    "year": 1968,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/92a/mgva87y5ua7j4x32bprvc2stk22gm7it/1920x-_64_.jpg",
    "link": "https://www.youtube.com/watch?v=Lm6VVVkPm2s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/novye-priklyucheniya-neulovimykh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Lm6VVVkPm2s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-711f52bd62381e",
    "title": "Первая любовь",
    "year": 1968,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9d7/g3d0bk251zx3iz1isgon0vnx524c5nuy/fa53e54e9e80e398d4ca16e057d0f796.jpg",
    "link": "https://www.youtube.com/watch?v=uV9htJOBTgM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pervaya-lyubov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=uV9htJOBTgM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-192ab3443fc115",
    "title": "Служили два товарища",
    "year": 1968,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8fc/2mmtqhbr5wtk6lt7m0kyz4ayfgk8lbor/9c11164f75bc80c57a4873a4e082a8e9.jpg",
    "link": "https://www.youtube.com/watch?v=e7P3QbcI91U",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sluzhili-dva-tovarishcha/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=e7P3QbcI91U",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fcdf9caf433195",
    "title": "Хозяин тайги",
    "year": 1968,
    "genre": "Криминальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/746/sogd7uqpidsvxoti607ijfmcz3mesqof/457885c2d34ef6741177dee4221fa7d5.jpg",
    "link": "https://www.youtube.com/watch?v=lQdfSGj6PQY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/khozyain-taygi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=lQdfSGj6PQY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-68e81a9093bb7f",
    "title": "Шестое июля",
    "year": 1968,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b12/p7h2iw3zluwal1zbaqn7q39qmz9p81m6/229dc3ae5a74223bf44ce3036e85fbce.jpg",
    "link": "https://www.youtube.com/watch?v=LgB_xnOFUNo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/shestoe-iyulya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=LgB_xnOFUNo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ec7d986ca708dc",
    "title": "Бабье царство",
    "year": 1967,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cfb/611izvgoix133i0qty1rrq8g66unqb1x/9b1c5dcc0c3047ac5f9d3305a81f5b0f.jpg",
    "link": "https://www.youtube.com/watch?v=CRza8hY7Oe8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/babe-tsarstvo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=CRza8hY7Oe8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b71f54392a02f8",
    "title": "Весна на Одере",
    "year": 1967,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8b5/ojvlkv6akti5luuvqhrhnwa00nysjtdu/611cb3020cf53b58a75ab49296767946.jpg",
    "link": "https://www.youtube.com/watch?v=XhVqOebrF-Y",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vesna-na-odere/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=XhVqOebrF-Y",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-dba9e169f82c8e",
    "title": "Звезды и солдаты",
    "year": 1967,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a87/30c0ckuopf66kj0085twdhl4k9vp3v4f/4edd7111d0961b11b47e6879b4f89e27.jpg",
    "link": "https://www.youtube.com/watch?v=wAi9yOWJbcw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zvezdy-i-soldaty/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=wAi9yOWJbcw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7e9d27e9102b0a",
    "title": "Исход",
    "year": 1967,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8bd/9a8b9uhpi7fnhoo1329qvhhna5sqkj8z/748e261184b745c6f3f38725b5705dea.jpg",
    "link": "https://www.youtube.com/watch?v=NPaNs2OTkso",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/iskhod/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=NPaNs2OTkso",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a77ce1ce39266a",
    "title": "Места тут тихие",
    "year": 1967,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/83e/bobqs44l0j5hsajprwixubjqlr9g2krf/Snimok-ekrana-2025_03_14-v-15.40.37.jpg",
    "link": "https://www.youtube.com/watch?v=yjhbrGCexgQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/mesta-tut-tikhie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=yjhbrGCexgQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-22e0984e7c550d",
    "title": "Осенние свадьбы",
    "year": 1967,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/91f/vw15w5og2jn3bpfe9wdactv811q5z3ag/084ef093565f4d9f12c83c8096a827c7-_1_.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240775",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/osennie-svadby/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240775",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=Re4ovfuiQpU",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-39e16ac2fc4f0c",
    "title": "Софья Перовская",
    "year": 1967,
    "genre": "Биография",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d11/pk8zo222rx36jas1rauiqdw23n5kst3u/1d32d5a8a2db09c38dbd8aacb3420561.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240781",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sofya-perovskaya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240781",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=bZMg64wGOkY",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-efd50de1192fc8",
    "title": "Фокусник",
    "year": 1967,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/7e7/it8o76kfopnlp7rnn8bpey3uv9in8v92/5a423dc9160824774d31e4de754daa84.jpg",
    "link": "https://www.youtube.com/watch?v=6LN5sn8ktqE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/fokusnik/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=6LN5sn8ktqE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0060161",
    "imdbId": "tt0060161",
    "title": "Берегись автомобиля",
    "originalTitle": "Watch Out for the Automobile",
    "year": 1966,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0060161/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/e6bb01652353356ca0333f34a957353c/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e6bb01652353356ca0333f34a957353c/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-a794b945e9e6f7",
    "title": "Выстрел",
    "year": 1966,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/355/deskvwvc8li3ab2io3k3jzsuz4xjik7g/44357e960f09a755a37aed5c5f8af008-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=B17W30IR4kg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vystrel/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=B17W30IR4kg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d3a54e3c2f8996",
    "title": "Девочка на шаре",
    "year": 1966,
    "genre": "Детский",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/32c/nvt7yg4au46v8j42gt0zc9v8b4q0oflm/3b023126e765bd71d9dec42a8ebb0260.jpg",
    "link": "https://www.youtube.com/watch?v=twsdRAcsar8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/devochka-na-share/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=twsdRAcsar8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-84cda32a868e09",
    "title": "Дневные звезды",
    "year": 1966,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2ba/2zaz5q65yjmo2yu3o77vaj9nszqwo9kc/f7382bced434a3460d818956fb41b1c7.jpg",
    "link": "https://www.youtube.com/watch?v=8UBTiiSAiLE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dnevnye-zvezdy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=8UBTiiSAiLE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1f4fb796824886",
    "title": "Дядюшкин сон",
    "year": 1966,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/850/fui7jej6wn292m1zby2jto8t0sumfyc3/42c92c1ac9da7f76eb7dc0a63cb65eb5.jpg",
    "link": "https://www.youtube.com/watch?v=L0nBvAwcjYU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dyadyushkin-son/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=L0nBvAwcjYU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0060584",
    "imdbId": "tt0060584",
    "title": "Кавказская пленница, или Новые приключения Шурика",
    "originalTitle": "Kidnapping, Caucasian Style",
    "year": 1966,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0060584/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/2959f7a99504290930cc68951bd2f5ce/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/2959f7a99504290930cc68951bd2f5ce/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-ed5850e6e2dd9e",
    "title": "Каменный гость",
    "year": 1966,
    "genre": "Фильм-опера",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ad1/0bq6blnq09ngfieabis137cyu7thgtvh/dd25de175151994ee50752c4c6bceaa4.jpg",
    "link": "https://www.youtube.com/watch?v=iQ6q1gN0APo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kamennyy-gost/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=iQ6q1gN0APo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3ec41e7f452ac3",
    "title": "Красное, синее, зеленое",
    "year": 1966,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cf2/aqry2s24a6l9s0hew0az924kol44jf6d/de4a9c54850e48565a2aa97ac193d35a.jpg",
    "link": "https://www.youtube.com/watch?v=y2V7dC-pz7o",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/krasnoe-sinee-zelenoe/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=y2V7dC-pz7o",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-19a887ae39960a",
    "title": "Крылья",
    "year": 1966,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/38b/lhfjvhtjcpkc014ny8d7pbqx0io86r6v/cec6b75db9e9381f50065397d9de231e.jpg",
    "link": "https://www.youtube.com/watch?v=lO6f6nO5HB4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/krylya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=lO6f6nO5HB4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ce4f54ef8744f3",
    "title": "Неуловимые мстители",
    "year": 1966,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/099/feg101h30ruhdwaz9v1j2gwg0srepub3/e61ba3e7eb99595b61a3edacf833c3be.jpg",
    "link": "https://www.youtube.com/watch?v=3V0g1gM2P6o",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/neulovimye-mstiteli/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=3V0g1gM2P6o",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6457b249f78219",
    "title": "Сказка о царе Салтане",
    "year": 1966,
    "genre": "Фильм-сказка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2ec/vx8qf0giuitwch9p2olngbjgamubi1de/0b129047e91a1c4961db21fcc9539079.jpg",
    "link": "https://www.youtube.com/watch?v=f0Sfwa9VqT8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/skazka-o-tsare-saltane/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=f0Sfwa9VqT8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-20e980a7ee93ae",
    "title": "Старшая сестра",
    "year": 1966,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/016/dwqbfn75skvj9yphfxim8fuo5guxcj0h/2f4104abf4089f4610f401cb3fc5980d.jpg",
    "link": "https://www.youtube.com/watch?v=VoQEUYAJwbc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/starshaya-sestra/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=VoQEUYAJwbc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-19ad8e3852a51b",
    "title": "Туннель",
    "year": 1966,
    "genre": "Киноповесть",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b73/ct24tspmzcrbmcaz8nxyu8b5o44nvuu6/0689fc0170d6763fee31054ae7b4f272-_1_min.jpg",
    "link": "https://www.youtube.com/watch?v=xB_QZIQJ8nY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tunnel/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=xB_QZIQJ8nY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6c52535067a763",
    "title": "Черт с портфелем",
    "year": 1966,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/caa/bnogr6f7ene4cxkp04ynxmhcxrwoam4a/fb72f7b77da5a6616e402dc17f880da6.jpg",
    "link": "https://www.youtube.com/watch?v=mUitg5TBzS0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chert-s-portfelem/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=mUitg5TBzS0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0fd57f94492cfa",
    "title": "Дорога к морю",
    "year": 1965,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2a3/d157u92uuovhsqeksetfdi6cn8ccraky/73a0e4d05587446783241a983957e696.jpg",
    "link": "https://www.youtube.com/watch?v=eVeATgpIaxQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/doroga-k-moryu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=eVeATgpIaxQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6b98162532aafb",
    "title": "Звонят, откройте дверь",
    "year": 1965,
    "genre": "Детский",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cda/bdeykeuh28ec3dk6nqyd23nwh2stqnwu/64b53b212b4997b41c316ba4a378bb2f.jpg",
    "link": "https://www.youtube.com/watch?v=A_qBi8GjeOY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zvonyat-otkroyte-dver/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=A_qBi8GjeOY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-982e99f7eccb85",
    "title": "Как вас теперь называть?..",
    "year": 1965,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b7f/m9l9rmidtq06cdw76ocax7d6rdj8kb30/df655d476e8f9f61b3935919a4aa7fab.jpg",
    "link": "https://www.youtube.com/watch?v=kGthhwfuq7U",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kak-vas-teper-nazyvat-/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kGthhwfuq7U",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6be87c7ff65d7b",
    "title": "Лебедев против Лебедева",
    "year": 1965,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/80f/dfpiz813583ks627ua40cfo92645pqum/8ce88571c1fffa2d30e2653575589e58.jpg",
    "link": "https://www.youtube.com/watch?v=Jx8p8RlM9V0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lebedev-protiv-lebedeva/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Jx8p8RlM9V0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-deb1c40ab95d8f",
    "title": "Обыкновенный фашизм",
    "year": 1965,
    "genre": "Документальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e46/ifwhfwenue01134owakzxv0rpw32orrx/bbb7fd22e20ea6f4220d67c13e5ebed1.jpg",
    "link": "https://www.youtube.com/watch?v=vIAFJ7QIU7k",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/obyknovennyy-fashizm/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vIAFJ7QIU7k",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0059550",
    "imdbId": "tt0059550",
    "title": "Операция «Ы» и другие приключения Шурика",
    "originalTitle": "Operation 'Y' & Other Shurik's Adventures",
    "year": 1965,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0059550/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/fcb693c38528938caa3b70101b7c58bf/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/fcb693c38528938caa3b70101b7c58bf/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240819",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=7ICl3sPny94",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "tt0059585",
    "imdbId": "tt0059585",
    "title": "Первый учитель",
    "originalTitle": "The First Teacher",
    "year": 1965,
    "genre": "Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0059585/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/2b20fbd25503fc60231ec9577ebc2748/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/2b20fbd25503fc60231ec9577ebc2748/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-70df3b2c22cb36",
    "title": "Таежный десант",
    "year": 1965,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/686/pu7qqk3wlmnguhwb03ors17gmd0x3m4d/94283020c61ca21915153131824e22eb.jpg",
    "link": "https://www.youtube.com/watch?v=ZZsBHN-KCsA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/taezhnyy-desant/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ZZsBHN-KCsA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d2926da7fba889",
    "title": "Тридцать три",
    "year": 1965,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ce9/1cpr3q226g3akol5sss8avyg9m6kjysy/474cf894964fcbd160761a534898de94.jpg",
    "link": "https://www.youtube.com/watch?v=Qzm6JXJw-sc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tridtsat-tri/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Qzm6JXJw-sc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-29f0ab3086bae9",
    "title": "Большая руда",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/90a/w2t83dzaiztatj7kvla03tjbgu9rl5gr/d6c9502e158db93cb4d6689bc1ee2fcf.jpg",
    "link": "https://www.youtube.com/watch?v=lj88xSsxNF4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bolshaya-ruda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=lj88xSsxNF4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0060471",
    "imdbId": "tt0060471",
    "title": "Гранатовый браслет",
    "originalTitle": "Granatovyy braslet",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0060471/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/01a787842a4825f7d1ad5b32ef884949/",
    "sourcePage": "https://rutube.ru/plst/145460/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/01a787842a4825f7d1ad5b32ef884949/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "tt0057991",
    "imdbId": "tt0057991",
    "title": "Дайте жалобную книгу",
    "originalTitle": "Give Me a Complaints Book",
    "year": 1964,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0057991/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/7ac9df1b7bc81d726262bc363bece056/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/7ac9df1b7bc81d726262bc363bece056/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "tt0058022",
    "imdbId": "tt0058022",
    "title": "Добро пожаловать, или Посторонним вход воспрещен",
    "originalTitle": "Welcome, or No Trespassing",
    "year": 1964,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0058022/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/d48ddcddbdaf700c513b7b44bf006d82/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/d48ddcddbdaf700c513b7b44bf006d82/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-3b7f5da06ced3e",
    "title": "Жили-были старик со старухой",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/15d/oza1rxmzn5wfdvjqus3d1sji3ffhy4a1/0631cb66470b746ca3ae88f7df8071a5.jpg",
    "link": "https://www.youtube.com/watch?v=-piUI-aReRc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhili-byli-starik-so-starukhoy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=-piUI-aReRc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-66d55aaddb3d0e",
    "title": "Ко мне, Мухтар!",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/547/toxx3s0qdkurp1f958siwmxssiumcfid/mukhtar.jpg",
    "link": "https://www.youtube.com/watch?v=5FJvRsh2pv4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ko-mne-mukhtar/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=5FJvRsh2pv4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1ea003d650dfd1",
    "title": "Метель",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/7f3/clm7e75hhphmr7or3yzrufwef0p58smq/4dfe4425693bdb10754024aebac920ff.jpg",
    "link": "https://www.youtube.com/watch?v=GtlRLyRSoOE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/metel/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GtlRLyRSoOE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-31a47998abd127",
    "title": "Остров Колдун",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1d0/zozigu049xp3ozy69dbwf91l36qoorn3/443ae0a6170a7b19c7cd366cecc4ac9f.jpg",
    "link": "https://www.youtube.com/watch?v=5KeuPbAcXpU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ostrov-koldun/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=5KeuPbAcXpU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8eea8ec8256f04",
    "title": "Пядь земли",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a0d/equjq3g54fe47vntdxjmj8ntnmmp241p/090b6dc3ffcb60e51c2c5560a8a82b33.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240703",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pyad-zemli/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240703",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=2Abp6AQhF4E",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c0349821211b57",
    "title": "Сказка о потерянном времени",
    "year": 1964,
    "genre": "Фильм-сказка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3a2/xh8zylsu1tt6gg9kf394tp1y0zcz0b39/1920x_10_.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240061",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/skazka-o-poteryannom-vremeni/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240061",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=rmyF-XTrHeU",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1661074cdded3c",
    "title": "Хоккеисты",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/35c/wp48uf8iiubnkxl0joo9o373td80sxe1/531edc2ec0b25ad09ce0f82bfd3c8db4.jpg",
    "link": "https://www.youtube.com/watch?v=vanUIc0DJS0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/khokkeisty/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vanUIc0DJS0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-31511ef7e6225e",
    "title": "Я - Куба",
    "year": 1964,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3d7/x7uxzkd4rux071169dt3062n91lsitgl/1920x-_68_-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=lt-RbV8KiC0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ya-kuba/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=lt-RbV8KiC0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c8d6d72fae84b5",
    "title": "Выстрел в тумане",
    "year": 1963,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d25/fqp04nxmo81gdrw8w38o5mcqn5fevncb/ce75cdb0a6e22c4069d7ccb5e4730783.jpg",
    "link": "https://www.youtube.com/watch?v=Nt227ingq8g",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vystrel-v-tumane/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Nt227ingq8g",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c7f8ad07a4183c",
    "title": "Оптимистическая трагедия",
    "year": 1963,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8e6/x3rp1f0vxjdkdgmiz7cugfqd44bx5xdy/884a2164d25ed2a433987c506c009ff4.jpg",
    "link": "https://www.youtube.com/watch?v=i82jKH2Dlps",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/optimisticheskaya-tragediya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=i82jKH2Dlps",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6556dc5d9c8b27",
    "title": "Полустанок",
    "year": 1963,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c63/5xtex1vuk49cnd3a9vb73g9fkkolmeum/9d96190472b5d250a39d079416bffbe7.jpg",
    "link": "https://www.youtube.com/watch?v=LjLZccNxmsk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/polustanok/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=LjLZccNxmsk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8e53cf69384a97",
    "title": "Пропало лето",
    "year": 1963,
    "genre": "Семейный, Детский",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/015/eqd1om8fn3lafi1lmaugl6xu2zuea4us/73485b0be5e77aa6f4c7b4193a908e1e.jpg",
    "link": "https://www.youtube.com/watch?v=31Xvyc9GD_I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/propalo-leto/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=31Xvyc9GD_I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c85e12e11fdeaa",
    "title": "Сотрудник ЧК",
    "year": 1963,
    "genre": "Боевик",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e17/wtiaxloscpinujrm58010us6p6ho7c3p/8e880831e3290721ec5a09893bd086ca.jpg",
    "link": "https://www.youtube.com/watch?v=W82nI2u3bh4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sotrudnik-chk/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=W82nI2u3bh4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5b47f022f7f027",
    "title": "Утренние поезда",
    "year": 1963,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4fe/qktnc7i28380btuh5y531npmws93t5k0/17ec985d310382c7b1bc27aa057dcd07.jpg",
    "link": "https://www.youtube.com/watch?v=xR8aCpBbAjI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/utrennie-poezda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=xR8aCpBbAjI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7d89abad4772c0",
    "title": "Человек, который сомневается",
    "year": 1963,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/bb3/c7rtbb5top92jzrl42cfe25xrljh610q/c93dad3c4bca00b12ea2b6ceec8df2c7.jpg",
    "link": "https://www.youtube.com/watch?v=LEFs07mYHFM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chelovek-kotoryy-somnevaetsya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=LEFs07mYHFM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-17b1900f1b7ccf",
    "title": "Я шагаю по Москве",
    "year": 1963,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1e7/jkckjh7xyji617ohq2o8rl7obszkc35m/213eb4d6569810e118f6e82fe82fb891.jpg",
    "link": "https://www.youtube.com/watch?v=vbjs5zfxDMs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ya-shagayu-po-moskve/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vbjs5zfxDMs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-bd6604ca6ad73f",
    "title": "Без страха и упрека",
    "year": 1962,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9aa/x7orrzh8rwrisgyhrvjb0b30v9tx5hhg/7a7c6548f6cd73d6fdf42156bee1317d-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=oKxPNdrVwM8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bez-strakha-i-upreka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=oKxPNdrVwM8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2720a111c47467",
    "title": "Гусарская баллада",
    "year": 1962,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/233/2afuan73k0fyyer3uqbathcterz4m4zq/1920x_43_1_.jpg",
    "link": "https://www.youtube.com/watch?v=nr4HpCERmsE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/gusarskaya-ballada/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=nr4HpCERmsE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0056982",
    "imdbId": "tt0056982",
    "title": "Деловые люди",
    "originalTitle": "Business People",
    "year": 1962,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0056982/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/b13ef664275a06c4dc6e46337cc52719/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/b13ef664275a06c4dc6e46337cc52719/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "tt0056111",
    "imdbId": "tt0056111",
    "title": "Иваново детство",
    "originalTitle": "Ivan's Childhood",
    "year": 1962,
    "genre": "Драма, Военный, Исторический",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0056111/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/e76bfe1f071d9a938e284cb359523a24/",
    "sourcePage": "https://rutube.ru/video/e76bfe1f071d9a938e284cb359523a24/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/e76bfe1f071d9a938e284cb359523a24/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-dc87e3a40eb69a",
    "title": "Коллеги",
    "year": 1962,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2bd/cw90pzw924o9au259tes4lzp33jhcnae/508569b8616ca4e59c0323ad7a2f8e85.jpg",
    "link": "https://www.youtube.com/watch?v=mncZ5A4aZBk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kollegi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=mncZ5A4aZBk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6af9b21442bd5f",
    "title": "Путь к причалу",
    "year": 1962,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8a5/0t8m3a0x4nycgd5ebbvbbzzjmhahsiao/7b8ed02b9921aeb3ca3391ec7fc14f52.jpg",
    "link": "https://www.youtube.com/watch?v=HhIco19wK4g",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/put-k-prichalu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HhIco19wK4g",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4a1371d440f65e",
    "title": "Сорок девять дней (49 дней)",
    "year": 1962,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/90f/aap590ucwbstjt3ugey9kowgtn8hop57/6addfef5ed7c2e2c877ca9d826589353-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=FTQvPceTO5A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sorok-devyat-dney-49-dney/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=FTQvPceTO5A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e13dbe575307db",
    "title": "Третий тайм",
    "year": 1962,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/667/bj0jsiw6312znjc9alsafjcmfteqnp7p/9d39a48a66aa95492244aa810928f2a5.jpg",
    "link": "https://www.youtube.com/watch?v=X1awfyw9vIU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tretiy-taym/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=X1awfyw9vIU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fb25c5ec1de5d5",
    "title": "У твоего порога",
    "year": 1962,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a53/k0aizfqg71r2wab3jprwgu87c38xnzuw/8ea0cec841a7b384b5d2c47a152dc9e2.jpg",
    "link": "https://www.youtube.com/watch?v=4qOu4a5ySc0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/u-tvoego-poroga/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=4qOu4a5ySc0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7011bfeab1ccfe",
    "title": "Ход конем",
    "year": 1962,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/520/5m9wqi7hwmr2pl15a0jq34nlh2muhig7/0174e15bb99fd8802fe7bbeb729499fb.jpg",
    "link": "https://www.youtube.com/watch?v=emR30_T-TN0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/khod-konem/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=emR30_T-TN0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5ba1fd219ffb30",
    "title": "Взрослые дети",
    "year": 1961,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/610/sp65k10lxfg4qa3b077t7g7r5n7jrifs/dc142e68c2130ed3dfd4b2f11f9d93df.jpg",
    "link": "https://www.youtube.com/watch?v=Z2UmK_juvkM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vzroslye-deti/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Z2UmK_juvkM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0134614",
    "imdbId": "tt0134614",
    "title": "Девчата",
    "originalTitle": "The Girls",
    "year": 1961,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0134614/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/7358ddc35dd78d6f136be8e99f8be457/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/7358ddc35dd78d6f136be8e99f8be457/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456239941",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=8CYY8EM5xYE",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3b636b5b60f44a",
    "title": "Девять дней одного года",
    "year": 1961,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/263/erqh2zfx5t7g3prh23wb4ec1jluapw4w/a29f9f9757ca8e6da22cc499cc893006.jpg",
    "link": "https://www.youtube.com/watch?v=hekubUPUdy4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/devyat-dney-odnogo-goda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=hekubUPUdy4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4928b9202656d8",
    "title": "Жизнь сначала",
    "year": 1961,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/656/thoo92fetwg9rtfgpe1o41bxypak2gw1/52920ea840ca6d1209deeee3a3fa828c.jpg",
    "link": "https://www.youtube.com/watch?v=QlhhcmHwF4s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhizn-snachala/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=QlhhcmHwF4s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-68be0166492acb",
    "title": "Казаки",
    "year": 1961,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3fa/zya8kx2avkua5f68y4f3ojh1dtlptfm0/dcb032f79302752c99b48e83b4860764.jpg",
    "link": "https://www.youtube.com/watch?v=wBa0sn1LJEM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kazaki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=wBa0sn1LJEM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0ee1cb5d0f3068",
    "title": "Киноальманах \"Совершенно серьезно\"",
    "year": 1961,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1b1/falkaevnlongcdoob3qp0zb05wf4lfvi/842b172324bd400c3d7534a37808ca4a.jpg",
    "link": "https://www.youtube.com/watch?v=SUe5icgNSFk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kinoalmanakh-sovershenno-serezno/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=SUe5icgNSFk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4d68a9270760fe",
    "title": "Мир входящему",
    "year": 1961,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/bd0/4a8soxobrvq9rug8l0wasla1ugorfugs/98584c1f928d981240c28be5bf825f83.jpg",
    "link": "https://rutube.ru/video/8d7135b0568c61d62bd7e61b7022f590/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/mir-vkhodyashchemu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/8d7135b0568c61d62bd7e61b7022f590/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240882",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=pGtg5u9G53o",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7cfc541ff3495d",
    "title": "Укрощение строптивой",
    "year": 1961,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d8e/awfbk0yipc1wiwbz860g9a5ock36pxzj/7c405742712eea2f12d72b0929e9d904.jpg",
    "link": "https://www.youtube.com/watch?v=f8_e7T9IplI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ukroshchenie-stroptivoy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=f8_e7T9IplI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4a141a4e9196eb",
    "title": "Человек ниоткуда",
    "year": 1961,
    "genre": "Фантастика",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/505/v3vhf8h0lmhvakrvmbphi3ee6emqpt4f/d569e0d788329e1c17c555a118f721c7.jpg",
    "link": "https://rutube.ru/video/15a6bab2c303276cd17b5b971ad0a980/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chelovek-niotkuda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/15a6bab2c303276cd17b5b971ad0a980/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      },
      {
        "url": "https://vkvideo.ru/video-20286388_456240861",
        "provider": "vk",
        "label": "VK Video"
      },
      {
        "url": "https://www.youtube.com/watch?v=oRjh4wu_U_w",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c58e381fcea6bd",
    "title": "Евгения Гранде",
    "year": 1960,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8aa/9vn329tz162knhat7cufqv5xydaseth3/bab150e5256df9d2bfcf9e7a928c88ec.jpg",
    "link": "https://www.youtube.com/watch?v=VBGcKYSm9Xk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/evgeniya-grande/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=VBGcKYSm9Xk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d2df46bd59f847",
    "title": "Испытательный срок",
    "year": 1960,
    "genre": "Криминальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/745/v24bh8m92ns8tdfhzxudz1vibl5yyyf6/1492c2d4424eef02b29a0da790cf86e6-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=6XcpWcZKxJQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ispytatelnyy-srok/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=6XcpWcZKxJQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e735fade514182",
    "title": "Каток и скрипка",
    "year": 1960,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/cca/mf2zfwdvwaaqa583iykqjuzxplecwokb/fe477e1e44e32a1db0934f687dca4c17.jpg",
    "link": "https://www.youtube.com/watch?v=_7jiwaPYslA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/katok-i-skripka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=_7jiwaPYslA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9ad30249919669",
    "title": "Нормандия-Неман",
    "year": 1960,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/db3/ysrtsodw2isfrns8ob6s0b2k9fn004w6/935e9a51407b08cddc5825bfce923ce4.jpg",
    "link": "https://www.youtube.com/watch?v=1-txQ84l1c0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/normandiya-neman/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=1-txQ84l1c0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-95cd2fb1fefe01",
    "title": "Первое свидание",
    "year": 1960,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0ea/ex6mvh70l47leqbp22rgv3sz70bzon18/8a7dc16317ad7e5f74b182b8a9f17b9f.jpg",
    "link": "https://www.youtube.com/watch?v=qENexAdKtm4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pervoe-svidanie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qENexAdKtm4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-cf802d6ad6c790",
    "title": "Последние залпы",
    "year": 1960,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ecd/k92otdffg122r76hlikl9slp36giwzzz/2e62335a22412c7c0efb12fb018f2d05.jpg",
    "link": "https://www.youtube.com/watch?v=SP4WYW5zRVQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poslednie-zalpy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=SP4WYW5zRVQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5c901920b356a4",
    "title": "Пять дней, пять ночей",
    "year": 1960,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2cc/0kk03c4idt11a5dix1uzx1bmjakl33xq/pyat-dnei_-pyat-nochei_-3.jpg",
    "link": "https://www.youtube.com/watch?v=cxfCGhUxMIE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pyat-dney-pyat-nochey/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=cxfCGhUxMIE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5d62a7a9ce41f5",
    "title": "Русский сувенир",
    "year": 1960,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/300/o0qev1a13ac2kkjgxkdofp2zxzry61rr/1920x-_41_.webp",
    "link": "https://www.youtube.com/watch?v=nfUp9AdxlIA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/russkiy-suvenir/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=nfUp9AdxlIA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e9b5597741914e",
    "title": "Северная повесть",
    "year": 1960,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3d4/t1o9ep0inzjmn90e01quxr9wb0uy9xgf/ad8fd2fe4e86cf074b403eeef19962f2.jpg",
    "link": "https://www.youtube.com/watch?v=Wh5COINha80",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/severnaya-povest/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Wh5COINha80",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0bbb3e1316ecd1",
    "title": "Слепой музыкант",
    "year": 1960,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/517/z3uwxu9dym42mbmv4jagr6uexh3meyj2/bda1cada11bee1c9ca83f9ae85cf84ec.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240778",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/slepoy-muzykant/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240778",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=ezwwZijjdTM",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9644114388a638",
    "title": "Трижды воскресший",
    "year": 1960,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/03f/lzqcjd6p4bbwn6agm43csjfk9mxgblo3/f7fd24d03ba7ef026ae4b3f951223e09.jpg",
    "link": "https://www.youtube.com/watch?v=snXuJa5y768",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/trizhdy-voskresshiy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=snXuJa5y768",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-593b8d3a428e8b",
    "title": "Шумный день",
    "year": 1960,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2e0/w6crhcdxmesnsh3h1hoibdbidq4chvtb/dc4708204f4fc7f4ebe4b1b8e0ca20c3.jpg",
    "link": "https://www.youtube.com/watch?v=LfH1yHqugNI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/shumnyy-den/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=LfH1yHqugNI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e24d8f8fd1a7f8",
    "title": "Баллада о солдате",
    "year": 1959,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a09/tyyu78havszibkf8psxrryxj9n04td83/d9cd2e5b7ed6dd6c10b2f45e66d48b4f.jpg",
    "link": "https://www.youtube.com/watch?v=H2ZFe7XGwt8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ballada-o-soldate/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=H2ZFe7XGwt8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-52fc1561521a27",
    "title": "Белые ночи",
    "year": 1959,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/48b/zcu633902zcl5sb7r4qyjmbjyapjwz5s/4fbc9009f9276c3c7f60730cf7102c61.jpg",
    "link": "https://www.youtube.com/watch?v=HcAbVpneLnc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/belye-nochi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HcAbVpneLnc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fc177f41c53627",
    "title": "Все начинается с дороги",
    "year": 1959,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4be/vuw0w1an88ktwlq74hufl0dlmggz8zef/6ee93cd6fbfb5ec72ca090a9a082495c.jpg",
    "link": "https://www.youtube.com/watch?v=ch1TB7LIkqU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vse-nachinaetsya-s-dorogi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ch1TB7LIkqU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-833044efc85cd4",
    "title": "Жестокость",
    "year": 1959,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/20a/bpzfl90bdt22e7gpyql40xoyb1h3rsxa/ab07ad793e4cb367e79e9e298c3aa76c.jpg",
    "link": "https://www.youtube.com/watch?v=8FPTdxWHO20",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhestokost/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=8FPTdxWHO20",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-67ded519378868",
    "title": "Люди на мосту",
    "year": 1959,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/735/6sc66uci5ecqqttbklymtjhzbrmsvftf/b48d2a5bd6beb6074116daab34b20663.jpg",
    "link": "https://www.youtube.com/watch?v=NDRvjaRod6U",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lyudi-na-mostu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=NDRvjaRod6U",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-20f9d649c182a3",
    "title": "Накануне",
    "year": 1959,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/315/7cia9msl1k99tel89138uvgum86z7njo/12bf1cddf63e0b6bfb4b14aa44a8bbeb.jpg",
    "link": "https://www.youtube.com/watch?v=OF0jv9Lfy8I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nakanune/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=OF0jv9Lfy8I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-027abb71458297",
    "title": "Неотправленное письмо",
    "year": 1959,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ada/zcj167yc60k6fexn93os27b1u80k7v3p/0856093babbb3d9b6fd4a1eca15a8e87.jpg",
    "link": "https://www.youtube.com/watch?v=CVU_Xu_AXNQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/neotpravlennoe-pismo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=CVU_Xu_AXNQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-43ec2fd4d77e37",
    "title": "Сверстницы",
    "year": 1959,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f58/7cmp3fx792ip1oa410e2bx2ozz5787mu/6adc1f460569190f5d36be444748579b.jpg",
    "link": "https://www.youtube.com/watch?v=jqbaCD-Gv88",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sverstnitsy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=jqbaCD-Gv88",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1dec811eb3e714",
    "title": "Снежная сказка",
    "year": 1959,
    "genre": "Фэнтези",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/89f/m1detu6b7nqh2bvh1lmo9iw9c30rg5ij/35847b45dab11c5e3f281dfcc998cd14.jpg",
    "link": "https://www.youtube.com/watch?v=_jI1EqdLzIo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/snezhnaya-skazka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=_jI1EqdLzIo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1f99212ce0e724",
    "title": "Судьба человека",
    "year": 1959,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ee2/sl2pj2w11slo4nagyhf9s3if86qw2cfn/sudba-cheloveka-4.jpg",
    "link": "https://www.youtube.com/watch?v=ov7bKyahGL4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sudba-cheloveka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ov7bKyahGL4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3c1db09e16e11a",
    "title": "Девушка с гитарой",
    "year": 1958,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d7d/mzcgktginlxbk84dedj3ievswopkoi5z/7c42513601df75dd6e870e295391fc3f.jpg",
    "link": "https://www.youtube.com/watch?v=Ohqhf5MCPbg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/devushka-s-gitaroy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Ohqhf5MCPbg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-852c9aa3d0299f",
    "title": "Дело \"пестрых\"",
    "year": 1958,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/026/jaohl1vjjyd6kytrsbp716vbqy26yk4g/1eda8849c1c4a92a9a9f156bcc584b9f.jpg",
    "link": "https://www.youtube.com/watch?v=wehtolhs7eE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/delo-pestrykh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=wehtolhs7eE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b93a51043ac071",
    "title": "Жених с того света",
    "year": 1958,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/304/0sky01tzrv39ttqfu09vy1khpm3vhqyd/75584f3c50c03e303907e787ac1c1856_min-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=gKoaB1Hy-X8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhenikh-s-togo-sveta/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=gKoaB1Hy-X8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-13e885862953ec",
    "title": "Идиот (Настасья Филипповна)",
    "year": 1958,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/271/92de5ydlxzxvsbbufncn0izfh5ugxz5l/ca0c43124e29b35c8ba8429915704d69.jpg",
    "link": "https://www.youtube.com/watch?v=qn8G-RYyfrM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/idiot-nastasya-filippovna/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qn8G-RYyfrM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0415c7816c7f2b",
    "title": "Матрос с \"Кометы\"",
    "year": 1958,
    "genre": "Музыка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5d5/0vsacqtldhwiqqk7ltz1vgu8il5bntj3/40acdffd87f78289ae5b08ae7fe427ac.jpg",
    "link": "https://www.youtube.com/watch?v=UQtCCFyTEmk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/matros-s-komety/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=UQtCCFyTEmk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ae272147ab9fbc",
    "title": "На дорогах войны",
    "year": 1958,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2ca/kmyw7dv7cee139upnpczyeabynrwfiml/4164.jpg",
    "link": "https://www.youtube.com/watch?v=VDTWlG5oNpw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/na-dorogakh-voyny/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=VDTWlG5oNpw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8925f57c7563fc",
    "title": "Над Тиссой",
    "year": 1958,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0ed/rrly2c5pscpjxou7q7hz7lvae9pwactj/e4343a53901f56be645aa73c6a374b56.jpg",
    "link": "https://www.youtube.com/watch?v=6nS0H-uBI-8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nad-tissoy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=6nS0H-uBI-8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-af183c268a0ea7",
    "title": "Поэма о море",
    "year": 1958,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c31/ygkv2rlg0uyc464729xv13zq77rvskfu/de90fb38664c0b817fa8df0569fde0c0.jpg",
    "link": "https://www.youtube.com/watch?v=CJN0riQ35kI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poema-o-more/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=CJN0riQ35kI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a32f46ff24f9c9",
    "title": "Сампо",
    "year": 1958,
    "genre": "Фэнтези, Фильм-сказка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f8c/oo3e2ukikj8umtpfmq4wtykc1q21vjt8/b568df6764da18e7b33536ad31d9d8a3.jpg",
    "link": "https://www.youtube.com/watch?v=8G7Y8JSG53Y",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sampo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=8G7Y8JSG53Y",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1d28e11904b861",
    "title": "Солдатское сердце",
    "year": 1958,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3a7/mmu4rzewrhz0s3vdxkrnvpif0elsst5y/Soldatskoe-serdtse.jpg",
    "link": "https://www.youtube.com/watch?v=Wil1Avp2Gmo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/soldatskoe-serdtse/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Wil1Avp2Gmo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-91f0adc16d27bf",
    "title": "Сорока-воровка",
    "year": 1958,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/227/92eco55eoxvb41knrmjcz240mvimc4qv/9c65a0ca8ccb1255dbc18297b64f3ea7.jpg",
    "link": "https://www.youtube.com/watch?v=AGFTgiXp9_U",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/soroka-vorovka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=AGFTgiXp9_U",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-96af39dc4ce854",
    "title": "Трое вышли из леса",
    "year": 1958,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/dcb/nm07bfypjciy31pyc0xkfpj418cwe1zb/627b35a55a38492aab917e0acf45a702.jpg",
    "link": "https://www.youtube.com/watch?v=6B2s5oEQgVo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/troe-vyshli-iz-lesa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=6B2s5oEQgVo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-14ff93be642337",
    "title": "У тихой пристани",
    "year": 1958,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/78b/247ivx47419mskar7rzeq24zc2fh1rvj/8f7939b705433b1053ddfb7748570361.jpg",
    "link": "https://www.youtube.com/watch?v=J6OspDsMUKU",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/u-tikhoy-pristani/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=J6OspDsMUKU",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ca3db0fa49308f",
    "title": "Борец и клоун",
    "year": 1957,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1f1/7xdiet1evfyj8mo6ky42goi52v3wirb5/5a186e3672b4c0076af4e839923c7abf-_1_.jpeg",
    "link": "https://www.youtube.com/watch?v=QrmpWVWLOt0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/borets-i-kloun/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=QrmpWVWLOt0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d36dcde4e8be1a",
    "title": "Высота",
    "year": 1957,
    "genre": "Приключения, Комедия, Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2b7/9trmfmubdp9c62vslqe2tzhgtz1nmyls/poster_AI.jpg",
    "link": "https://rutube.ru/video/06894a8814d076463471e7fc8b822edd/",
    "sourceLabel": "Мосфильм · Rutube",
    "sourcePage": "https://rutube.ru/plst/520336/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/06894a8814d076463471e7fc8b822edd/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-46cfd1f3a73daa",
    "title": "Гуттаперчевый мальчик",
    "year": 1957,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1ac/2wsal1noawyyqcoxkteiqchz04mnf5sr/a80a5add0c72aa34e65df6cfd33c1e14.jpg",
    "link": "https://www.youtube.com/watch?v=u46lItVyPSY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/guttaperchevyy-malchik/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=u46lItVyPSY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0863dbd6fe3f67",
    "title": "Девушка без адреса",
    "year": 1957,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/93c/c80ik6b9129mvvw4ghy59gmgv2xs5l5n/devushka-beshch-adresa.jpg",
    "link": "https://www.youtube.com/watch?v=cEeMGnlihLY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/devushka-bez-adresa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=cEeMGnlihLY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-cf068427e02d58",
    "title": "Звездный мальчик",
    "year": 1957,
    "genre": "Детский",
    "actors": "",
    "poster": "",
    "link": "https://www.youtube.com/watch?v=c_qEVeEcCHg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zvezdnyy-malchik/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=c_qEVeEcCHg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ad0edbcbca18be",
    "title": "К Черному морю",
    "year": 1957,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/23c/ptbwpj0ik84fawpgyf8bbxl6b2zes041/84bb36a2a7bab54f349be5899713e5ff.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240705",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/k-chernomu-moryu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240705",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=DltZHRwCD7E",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-de4a37bbb51ac2",
    "title": "Ленинградская симфония",
    "year": 1957,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/01c/nlb17eiatsrf46lsebkexhlna17ayi6s/c4946ea55dc4b0ec7c9a782d58de2590.jpg",
    "link": "https://www.youtube.com/watch?v=O0xUCyaPR5w",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/leningradskaya-simfoniya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=O0xUCyaPR5w",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3c99d719f02bb6",
    "title": "Поединок",
    "year": 1957,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e69/px6r78n7tlbvzy6536joce9byb7x2ibp/c7ab6059ef67174ea6ea8c57bd0e9979.jpg",
    "link": "https://www.youtube.com/watch?v=WYPkvtQmffo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poedinok/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=WYPkvtQmffo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-53bd7d01ebd709",
    "title": "Рассказы о Ленине",
    "year": 1957,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ad9/2buz5gidskdgqbkslsekjuhm5k2ir9gx/85cd4b26a090369229642c09d458bf72.jpg",
    "link": "https://www.youtube.com/watch?v=6TJpGYiNiKQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/rasskazy-o-lenine/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=6TJpGYiNiKQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fffcfb2b67cdfc",
    "title": "Семья Ульяновых",
    "year": 1957,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f8d/2ew804x4u2t9pmein0v0ycy7n0cu46it/9c7df0f8e86be9039b16a749ac3e8af8.jpg",
    "link": "https://www.youtube.com/watch?v=aNqx5o5-EAw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/semya-ulyanovykh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=aNqx5o5-EAw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a93e7e6a056f09",
    "title": "Случай на шахте восемь",
    "year": 1957,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/db3/xh100kchx4vq10x61keq32obivbv8157/c8db990b292bdda9298cf896ec6b2a9b.jpg",
    "link": "https://www.youtube.com/watch?v=GCmxSYepuhY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sluchay-na-shakhte-vosem/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GCmxSYepuhY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-09f890b1056736",
    "title": "Четверо",
    "year": 1957,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/51a/n6ykvv9zeg0ggbjpcnoe8npz4775g4wu/63ee74ecd1c3fda09d889947ffd61633.jpg",
    "link": "https://www.youtube.com/watch?v=Sb17oTXQ3nE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chetvero/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Sb17oTXQ3nE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d9bfe7638f0e94",
    "title": "Безумный день",
    "year": 1956,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/429/khzw8u7381dkzwmevltitr04palcs4ye/9d3730553057c51d70222a362e4c435d.jpg",
    "link": "https://www.youtube.com/watch?v=wbbfqpIgItY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bezumnyy-den/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=wbbfqpIgItY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8db51ff53ae489",
    "title": "Бессмертный гарнизон",
    "year": 1956,
    "genre": "Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/89f/dj024zr334j9uvjxpbet1nw1medtzspk/a9966fde4e2107dd45dff13e407a3a94.jpg",
    "link": "https://www.youtube.com/watch?v=5w1t9eKJpKc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bessmertnyy-garnizon/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=5w1t9eKJpKc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-165a4a59f362d8",
    "title": "Дело № 306",
    "year": 1956,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4ea/46x3we0t60mt3ts9trvkbs39rz41vgfw/1637a58c304affe27f15279bc25a3de4.jpg",
    "link": "https://www.youtube.com/watch?v=YgF-6-7NwEM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/delo-306/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=YgF-6-7NwEM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7cbeea6f0c9fbb",
    "title": "Илья Муромец",
    "year": 1956,
    "genre": "Фэнтези",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b98/texwp2h7baj88hwremqr8wcldoxgdoth/17458759a18e2fae353169d2aefb429a.jpg",
    "link": "https://www.youtube.com/watch?v=uopfqauEz64",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ilya-muromets/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=uopfqauEz64",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt0049397",
    "imdbId": "tt0049397",
    "title": "Карнавальная ночь",
    "originalTitle": "Carnival Night",
    "year": 1956,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0049397/img",
    "sourceLabel": "Мосфильм · Rutube",
    "link": "https://rutube.ru/video/2489d73325e7135837a6663027535d61/",
    "sourcePage": "https://rutube.ru/plst/145465/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://rutube.ru/video/2489d73325e7135837a6663027535d61/",
        "provider": "rutube",
        "label": "Мосфильм · Rutube"
      }
    ]
  },
  {
    "id": "mosfilm-3c3eb292f9d163",
    "title": "На подмостках сцены",
    "year": 1956,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/37a/evg39d416fg32tvrxm2dns7i6lres9oz/e6379b9e4509f7e7bf1a85f530dfea54.jpg",
    "link": "https://www.youtube.com/watch?v=1GgZ2Io-w2M",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/na-podmostkakh-stseny/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=1GgZ2Io-w2M",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e2ea6e093f29ec",
    "title": "Обыкновенный человек",
    "year": 1956,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0fb/8h8jq08kob7wr49pfeg11tmvh7zaahlg/4f692f451c9d85d72b7070fbb66c30b2.jpg",
    "link": "https://www.youtube.com/watch?v=9zwZFRe6OIs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/obyknovennyy-chelovek/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=9zwZFRe6OIs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-71a63b294f08e0",
    "title": "Песня табунщика",
    "year": 1956,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e72/lgaow66qsbg7c5x31xa4kqqwlkrbftra/23c14856d14e257eecb58277808161e1.jpg",
    "link": "https://www.youtube.com/watch?v=NzDOUxM2n7A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pesnya-tabunshchika/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=NzDOUxM2n7A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ae61a96f508950",
    "title": "Поэт",
    "year": 1956,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6f9/vwyzf2y2own9qrruvbk6kqn1trxsd91a/fd2f8a4cfcd616890ac0dae2afbe37cc.jpg",
    "link": "https://www.youtube.com/watch?v=k7bPUSWUrno",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poet/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=k7bPUSWUrno",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c6046ba2239531",
    "title": "Сердце бьется вновь",
    "year": 1956,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/32c/r01345v7q44x5cqmrn0mxvk97df8nktf/4919444eb04c8ccc87a1bb523b4ef1ab-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=Dj_2w_lpDEI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/serdtse-betsya-vnov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Dj_2w_lpDEI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-0054db8c84f760",
    "title": "Убийство на улице Данте",
    "year": 1956,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9f7/3a0klfxjnj7z26bki0lv598n8hk6nc20/eae078411bd0822b883569b6704cd9a3.jpg",
    "link": "https://www.youtube.com/watch?v=OHug8mK1zlo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ubiystvo-na-ulitse-dante/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=OHug8mK1zlo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a4effd2dd3e8c1",
    "title": "Хозяйка гостиницы",
    "year": 1956,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1b7/bkd12hjlqdi9yltfzavqzvoyi0p4r9zo/0f49cf97e8dfd0939be8378db64c2465.jpg",
    "link": "https://www.youtube.com/watch?v=NYaJjLZLZBI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/khozyayka-gostinitsy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=NYaJjLZLZBI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-2ad03fedc859be",
    "title": "Человек родился",
    "year": 1956,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f86/xymjv1ku32yry3xxzkevfsqarw1847qz/dc7bfbbff156d1136b1e829e95dbcf8e.jpg",
    "link": "https://www.youtube.com/watch?v=YtlmWtXqcWs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chelovek-rodilsya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=YtlmWtXqcWs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-403a7a7c7185b0",
    "title": "В квадрате 45",
    "year": 1955,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/df4/36jhkg0qphtmf2peh8on1xepe8qh0xdz/8e878ea075c5dfcc854caf0943fec538-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=pJqketnLMTo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/v-kvadrate-45/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=pJqketnLMTo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-27d794a9bade20",
    "title": "Вольница",
    "year": 1955,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/398/6rrvau8lojv3dqribvjnvp1puzaqx8kq/0e240a6fe2697694ac0ace11288f24dc.jpg",
    "link": "https://www.youtube.com/watch?v=kee43mIWcXo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/volnitsa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kee43mIWcXo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4cb93156b25b10",
    "title": "Гость с Кубани",
    "year": 1955,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/db4/fge7ajwm1u891tpcguxuem6hc8gvfsas/a981c64c8f22f64f13913998bfe49b36.jpg",
    "link": "https://www.youtube.com/watch?v=W1PI4cj4A00",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/gost-s-kubani/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=W1PI4cj4A00",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-90cf5584193a95",
    "title": "Доброе утро",
    "year": 1955,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2e5/30yvr7hdced9shg18oueokqn5nje0tkf/7271beba75bf69636c2309738a51d300.jpg",
    "link": "https://www.youtube.com/watch?v=4XqN2nOjNVM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dobroe-utro/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=4XqN2nOjNVM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fa89e62eb28408",
    "title": "Дорога",
    "year": 1955,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1ec/ugsll6z08og5uc655trv8i92p1aiam4b/9fd8e0cfeefeeb33aa5c3e4d3fe4ad6b.jpg",
    "link": "https://www.youtube.com/watch?v=YbOlJNUfSb0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/doroga/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=YbOlJNUfSb0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c924b3cd9d9a8e",
    "title": "За витриной универмага",
    "year": 1955,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/593/spcckv22yjpt2qofazbuqs74g8mk1v68/f13ad860441f68687945827cc145010a.jpg",
    "link": "https://www.youtube.com/watch?v=NYth4HYpDDY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/za-vitrinoy-univermaga/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=NYth4HYpDDY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fd58bbf56a50e2",
    "title": "Мексиканец",
    "year": 1955,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/943/3u5i0bcvaucualak9scdu04okvy8rapl/990baefe5232e88091029f62b1499eb6.jpg",
    "link": "https://www.youtube.com/watch?v=JQgr02iVn2I",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/meksikanets/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=JQgr02iVn2I",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-155711401744fb",
    "title": "На бойком месте",
    "year": 1955,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/161/e8ta3ibc7vcv43ybr1n4330tpk0f2uvy/14956.jpg",
    "link": "https://www.youtube.com/watch?v=Y4zspRKdf4g",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/na-boykom-meste/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Y4zspRKdf4g",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-245c48c46cb6c4",
    "title": "Отелло",
    "year": 1955,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/d3f/gnej9qolmrjm03mb0wonzxnngcct0wow/4d996f1ae8a6aec4b8f7dac25f4d2489.jpg",
    "link": "https://www.youtube.com/watch?v=CKOqk-iTcbs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/otello/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=CKOqk-iTcbs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f5a53cec7f76f7",
    "title": "Первый эшелон",
    "year": 1955,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/70c/mx2nq7l39s0coiavufqprtn868tan2z3/PAQ08uLMMDDfLJrqDqJ7dtMkBVH9GE52Amm6qsqTuXq3WWe6EkLh8lkX0X9ZDiwvnyKr_wagB2GFlNISfv7LkOjAEabnucSRKunvDrpHS7P2IKTUfQx_wocN_3v_RgyIRFvkmIVgggDbFRdrvQrdimrHH_uTZcYBZAXTVVh_rONM5lQjkr4ARg_M_71t0Hn38tShEV1YqZVg2LzLCwGoK1SI99q1g3NzOjaF_D4LiCnqJ0_.jpg",
    "link": "https://www.youtube.com/watch?v=tF3V0Uiof5s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pervyy-eshelon/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=tF3V0Uiof5s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fdb9a95f524b71",
    "title": "Попрыгунья",
    "year": 1955,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/fe2/hbw49zit4mnau2mse8cvgxucdhm6chgm/b0669b8f79df5d81eac89ad30c72c350.jpg",
    "link": "https://www.youtube.com/watch?v=Z3K4bz3JXeI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poprygunya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Z3K4bz3JXeI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-291f17d1916491",
    "title": "Урок жизни",
    "year": 1955,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4a7/s6ahpgfxqyef1d33dy38qgphxxs4srvz/8772abbd8247c51bd47fbaac406a67c3.jpg",
    "link": "https://www.youtube.com/watch?v=u2S4ooB6ppg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/urok-zhizni/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=u2S4ooB6ppg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-af3646c19d2a78",
    "title": "Аттестат зрелости",
    "year": 1954,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/199/3v1vlywa6whvy3txv3918d9ob242wvwm/ef587ba1a54e75656ba470c46d438cde.jpg",
    "link": "https://www.youtube.com/watch?v=jYDIBQ46m6Y",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/attestat-zrelosti/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=jYDIBQ46m6Y",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d8ab7dc12cd0cd",
    "title": "Борис Годунов",
    "year": 1954,
    "genre": "Фильм-опера",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/73b/mqzed9vk76jjougpitkxf1kxrxv5qki5/ccfac1e64d8c66a70ed16eb73a16e41e.jpg",
    "link": "https://www.youtube.com/watch?v=51Q5ctUr8_E",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/boris-godunov-1/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=51Q5ctUr8_E",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1f0e7412d2d8a7",
    "title": "Верные друзья",
    "year": 1954,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1f9/kbng4a99flazrrghbz4nd0h75t7ifjs0/a95473eda17bfedd576ad8949e65fb43-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=qGXoycbxSnA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vernye-druzya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qGXoycbxSnA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4e02f2165af38b",
    "title": "Испытание верности",
    "year": 1954,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5fd/opxwziaf5uioiqya58bxce8qyof5y0u7/6b44ee975c2a453d1ea7da230a0fc79e.jpg",
    "link": "https://www.youtube.com/watch?v=hKCfrByqVKs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ispytanie-vernosti/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=hKCfrByqVKs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8c80d9478de4a9",
    "title": "Морской охотник",
    "year": 1954,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/743/ephjashp9ad5hyze1afpofpfil6sx5ne/81e7487872620105cd7c6adcef12d162.jpg",
    "link": "https://www.youtube.com/watch?v=qs8mg5Fc_YI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/morskoy-okhotnik/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qs8mg5Fc_YI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6673569ee39af1",
    "title": "Мы с вами где-то встречались",
    "year": 1954,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/dd5/cgkg93u8cr6lrla73mt25c010zgeecze/fdd7741ca636db2e913c333eeb9e4e25-_1_min.jpg",
    "link": "https://www.youtube.com/watch?v=vdAm_sPaTEY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/my-s-vami-gde-to-vstrechalis/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vdAm_sPaTEY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a3bfb267103720",
    "title": "Опасные тропы",
    "year": 1954,
    "genre": "Криминальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/73c/bq16by3yvk8u5zjiryvv2mny8yjypbr4/4762.jpg",
    "link": "https://www.youtube.com/watch?v=zSexsH2ECsA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/opasnye-tropy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=zSexsH2ECsA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-be97d8a2f4bd1a",
    "title": "Ромео и Джульетта",
    "year": 1954,
    "genre": "Балет",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/56d/r7wpz5wj2cu60q5w6wjxs00xgsxz2ar7/5fcca0eb2b05514a68605755f65fbb1a.jpg",
    "link": "https://www.youtube.com/watch?v=hbc41CB1r5Y",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/romeo-i-dzhuletta/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=hbc41CB1r5Y",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7791995ddd74e2",
    "title": "Шведская спичка",
    "year": 1954,
    "genre": "Детектив",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/db7/y27vqt8yf2sqpqf4xh62ach2ktour4xi/445a14ca5ce83b0eca2744cd41f7eab9.jpg",
    "link": "https://www.youtube.com/watch?v=lsdV6WgcVQc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/shvedskaya-spichka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=lsdV6WgcVQc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d1174cc70089e1",
    "title": "Школа мужества",
    "year": 1954,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/750/x240o0vlaxk65r15qpeo4iragcy0wzao/56af452092742bb65904f7a01f824b7b.jpg",
    "link": "https://www.youtube.com/watch?v=ioNlt9KhsAY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/shkola-muzhestva/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ioNlt9KhsAY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-95c76bffa67ffe",
    "title": "Адмирал Ушаков",
    "year": 1953,
    "genre": "Биография",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/97d/u6l3j4asv2q5jnohhccd4dh29ajkb49j/cb1bb0b8a5e1fb049b43a1a5afbe9bc8.jpg",
    "link": "https://www.youtube.com/watch?v=XkkTEhSd21U",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/admiral-ushakov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=XkkTEhSd21U",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6c2aa3c2a5411c",
    "title": "Арена смелых",
    "year": 1953,
    "genre": "Цирковая фантазия",
    "actors": "",
    "poster": "",
    "link": "https://www.youtube.com/watch?v=HDAIApVj1c4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/arena-smelykh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HDAIApVj1c4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-fcbfeded4d4c6d",
    "title": "Вихри враждебные",
    "year": 1953,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/43e/szu5u43rs0z0mkx11d1sijfv4is3l478/14eec89e9783c5738b22d08438396078-_2_.jpg",
    "link": "https://www.youtube.com/watch?v=23oaJ8IgE_w",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vikhri-vrazhdebnye/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=23oaJ8IgE_w",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-46764b4b98a50c",
    "title": "Возвращение Василия Бортникова",
    "year": 1953,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6d8/x28usqqncdnfv2hq55pp0amfn7pul5ow/5a6c92a24b67fa78a1951ed3ad86e4aa-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=nl7Vbzl_fwc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vozvrashchenie-vasiliya-bortnikova/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=nl7Vbzl_fwc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d0e61d588b7c25",
    "title": "Застава в горах",
    "year": 1953,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2b8/3yisuyc0q6yuqcyct8xk544r3gk65l91/1440492274_zastava_v_gorah_1953_kino_ussr.ru.jpg",
    "link": "https://www.youtube.com/watch?v=0oI1l4vv63g",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zastava-v-gorakh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=0oI1l4vv63g",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e29d8d9a63c60b",
    "title": "Корабли штурмуют бастионы (продолжение фильма \"Адмирал Ушаков\")",
    "year": 1953,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1db/j6vs5mbj2o4ahfs3e9li4ofzt3t0sref/bae653cc0c05c5bacfd37e6a00da62a7.jpg",
    "link": "https://www.youtube.com/watch?v=Z3p58Z2zqZo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/korabli-shturmuyut-bastiony-prodolzhenie-filma-admiral-ushakov-/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Z3p58Z2zqZo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-322e43c9fe7321",
    "title": "Свадьба с приданым",
    "year": 1953,
    "genre": "Комедия, Мелодрама, Музыка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/54e/xsrikj437oxm8xmtcyjsj3hpa6372l3v/526c9983c73e8b05949e0b442c2fdb8a-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=v753xwO3wg0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/svadba-s-pridanym/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=v753xwO3wg0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7e1c72892e2507",
    "title": "Ревизор",
    "year": 1952,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/328/fmljnbqub19zu77t8xb145n4gi8b6vtx/f9216734864f91a69b2601f2ace56c16-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=HykkSSdeyk0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/revizor/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HykkSSdeyk0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a66aa0910e613e",
    "title": "Пржевальский",
    "year": 1951,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/698/gsk5y0qn0npimjur5bajjsavelq8rmp2/83e593ad4ee9f87a3e8c84039ab6b53a.jpg",
    "link": "https://www.youtube.com/watch?v=Z5UlxMUVJpQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/przhevalskiy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Z5UlxMUVJpQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-267de729805ec4",
    "title": "Жуковский",
    "year": 1950,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/986/jl8br3kgod192uhm1y8gjdy6il515sjv/8572.jpg",
    "link": "https://www.youtube.com/watch?v=qHU6WrAPEJA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhukovskiy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qHU6WrAPEJA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f955266cec26a5",
    "title": "Кавалер Золотой звезды",
    "year": 1950,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/9c0/v3o16nrjvu2gb1wsvz2gykgk5a892umt/ba5e0b6e6ba01482652f3f1a0b6a1c3b.jpg",
    "link": "https://www.youtube.com/watch?v=uPro3_GnOfM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kavaler-zolotoy-zvezdy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=uPro3_GnOfM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-157782c180f939",
    "title": "Секретная миссия",
    "year": 1950,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/81d/ttgg7r53xmyuaunn786wc5zwvl2e9q05/sekretnaya-missiya-poster-2.jpg",
    "link": "https://www.youtube.com/watch?v=O6tcm9ejFgE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/sekretnaya-missiya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=O6tcm9ejFgE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-519e6a0e72645d",
    "title": "Смелые люди",
    "year": 1950,
    "genre": "Драма, Военный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f84/ywu6dtkdwtrfeeg5b9rl21kqo6w2ha11/40747.jpg",
    "link": "https://www.youtube.com/watch?v=Lx7w2iiZFAM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/smelye-lyudi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Lx7w2iiZFAM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ac35f582305eed",
    "title": "Встреча на Эльбе",
    "year": 1949,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4c8/sj5oqwz9qp89tfqc0bi14lp8f81opinq/Vstrecha-na-Elbe-2.jpg",
    "link": "https://www.youtube.com/watch?v=ZymeUZuqsWo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vstrecha-na-elbe/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ZymeUZuqsWo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a98fc665495863",
    "title": "Кубанские казаки",
    "year": 1949,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/892/osqoqrpmnnqidk46kbj8ky6screyxtby/b065da1d2eec1d4ceec4cefb8870b52b.jpg",
    "link": "https://www.youtube.com/watch?v=r5OY3HuYegg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kubanskie-kazaki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=r5OY3HuYegg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7f91430cceed92",
    "title": "Счастливый рейс",
    "year": 1949,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/12e/1axad9xidki6kmoazrrfbtcm2o5nz3x5/6146c0a2605406faa965bc60207c41b2.jpg",
    "link": "https://www.youtube.com/watch?v=t4LYy2VVeVA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/schastlivyy-reys/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=t4LYy2VVeVA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b62bf31fff66e4",
    "title": "Мичурин",
    "year": 1948,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a10/qx6vqmunsryvke5ek5iwubhf1x2cs0sf/5ba2e231dc7f0717aa060fbc33802006.jpg",
    "link": "https://www.youtube.com/watch?v=0R4IpSoZEwE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/michurin/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=0R4IpSoZEwE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ed5f9f761b08b0",
    "title": "Весна",
    "year": 1947,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/816/ycf6t7oa0d1bebqmv9kt1bo6pe92hx0m/4acced248f55e60b85b62d555133cdb6.jpg",
    "link": "https://www.youtube.com/watch?v=INd8Z-trdPk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/vesna/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=INd8Z-trdPk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-60b293e9eef53a",
    "title": "Поезд идет на восток",
    "year": 1947,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2ff/jg4q1a1hhrsz82y2rp8vu5sc3c0v0cy3/2d68a3d988f75565d1c44f777aeea32c.jpg",
    "link": "https://www.youtube.com/watch?v=ZwyH5pEdtH4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poezd-idet-na-vostok/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ZwyH5pEdtH4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7d45917a58de03",
    "title": "Русский вопрос",
    "year": 1947,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/050/qlvw077vmegwp3lrxwtap7fe94ak8h57/6f8f80f047dbd17dbd4bfaeb7ecfa3ae.jpg",
    "link": "https://www.youtube.com/watch?v=4ePawW0W-do",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/russkiy-vopros/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=4ePawW0W-do",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-761f450801bc0b",
    "title": "Свет над Россией",
    "year": 1947,
    "genre": "Революционный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/bff/tezql0nnfn6v7nke8jndfyxwndepcqyg/c86751ed87f4b5240bb70c50a180af33-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=qQ9d43z8Ymk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/svet-nad-rossiey/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qQ9d43z8Ymk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d1e72543bd512e",
    "title": "Беспокойное хозяйство",
    "year": 1946,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a1f/0dbru62vppdypporuuzuixmql1pkxavq/5fcc2b1702ef833d345dfe245ba7f034.jpg",
    "link": "https://www.youtube.com/watch?v=kHaWiPyxyJw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bespokoynoe-khozyaystvo/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kHaWiPyxyJw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9d7a63145fc60a",
    "title": "В горах Югославии",
    "year": 1946,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4ce/347ss2eo9h0f9xbbxdayalbxwn76y3gz/fc54c005e821f22edba1e31d988620c2.jpg",
    "link": "https://www.youtube.com/watch?v=KmIFXZsCUCQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/v-gorakh-yugoslavii/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=KmIFXZsCUCQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8115ff13387755",
    "title": "Каменный цветок",
    "year": 1946,
    "genre": "Фильм-сказка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/7ff/zj6j337ss3dwm141qgalfdbtr4224ate/bace45dc4790b83b45bf82896a1e476e.jpg",
    "link": "https://www.youtube.com/watch?v=k6QNtZRtsjM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kamennyy-tsvetok/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=k6QNtZRtsjM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-30226d72577d6e",
    "title": "Первая перчатка",
    "year": 1946,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ee4/csad7fcffvwa22enher90ksx815rqs50/36a2e7f2b58e480a334d9c08b8983618.jpg",
    "link": "https://www.youtube.com/watch?v=9lWHVS6rKy8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pervaya-perchatka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=9lWHVS6rKy8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-aa18271d6e878b",
    "title": "Старинный водевиль",
    "year": 1946,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e7b/rozaou8v1qp7ci7tvjjpkxce6i3rn3si/1afc29ee31f20bd68971b3358ca9a085.jpg",
    "link": "https://www.youtube.com/watch?v=ah9JH17Z7Zc",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/starinnyy-vodevil/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ah9JH17Z7Zc",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-7e99ea152f653a",
    "title": "Без вины виноватые",
    "year": 1945,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b29/1fg1dytjc02popr8pgrd3ts6q4axq0o2/23a3f15d385f82f73b573d49d27f46b2.jpg",
    "link": "https://www.youtube.com/watch?v=czzSZUgYkp4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bez-viny-vinovatye/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=czzSZUgYkp4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-efaf4fb853b2e1",
    "title": "Близнецы",
    "year": 1945,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/401/adnpsdtt0o4oqah05q72gxoswxk4chee/4b609230051e1b16c0800a393a175ce5.jpg",
    "link": "https://www.youtube.com/watch?v=kJ0tMwp9I5o",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bliznetsy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kJ0tMwp9I5o",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-158bc2087c9a71",
    "title": "Иван Грозный. Сказ второй: Боярский заговор",
    "year": 1945,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4f1/0gqzip73rrpywpntzn067amlg3jd3n7t/576x.jpg",
    "link": "https://www.youtube.com/watch?v=i5g-Ss9BDR4",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/ivan-groznyy-skaz-vtoroy-boyarskiy-zagovor/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=i5g-Ss9BDR4",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f9374a410d506f",
    "title": "В шесть часов вечера после войны",
    "year": 1944,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3bf/kzxhfszsuynioounmtobxl06agvoyr57/6b212db0255691115d41f7bd76d46847.jpg",
    "link": "https://www.youtube.com/watch?v=Gv80c3rxaWk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/v-shest-chasov-vechera-posle-voyny/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Gv80c3rxaWk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1c539ccf7a6e97",
    "title": "Дни и ночи",
    "year": 1944,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ce9/x14nhgs584y695fxxt6n2jqrc1ir7n7h/9c3b7f8daf08d0b5a13853efe88c206e.jpg",
    "link": "https://www.youtube.com/watch?v=d8LsF0-MRaI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/dni-i-nochi/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=d8LsF0-MRaI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-bb27282bbb3742",
    "title": "Нашествие",
    "year": 1944,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/4f8/5xtj550t2pjl4urnb2p7ltm9sqoe1w12/850421efdbbd05b87ba49cc7b0faf351.jpg",
    "link": "https://www.youtube.com/watch?v=mCJn8kKgrDM",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nashestvie/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=mCJn8kKgrDM",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-148c4bb9782391",
    "title": "Небо Москвы",
    "year": 1944,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/07b/rqtscbzxiohb9ptnzba53fbdg7drndfl/8309af251faf10a898b47239d12093da.jpg",
    "link": "https://www.youtube.com/watch?v=bpXvDutLW0A",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/nebo-moskvy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=bpXvDutLW0A",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-cf102a50e2937a",
    "title": "Человек № 217",
    "year": 1944,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0df/hrgiz2ycvclm1or145k20nw0f60c6f90/9dc48399b62e05d9bc4e7db267311cbe.jpg",
    "link": "https://www.youtube.com/watch?v=spAMLtEK93k",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chelovek-217/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=spAMLtEK93k",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c31efd18bba81b",
    "title": "Жди меня",
    "year": 1943,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3e4/841zz90s8or6kx01qwmi9hvut5zclooi/zhdI-MENYA-POSTER.jpg",
    "link": "https://www.youtube.com/watch?v=GjgpRXLztmo",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zhdi-menya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GjgpRXLztmo",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e84b7740b96c8d",
    "title": "Кутузов",
    "year": 1943,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e19/6wycjmneo5151tq171gz2dgaautf6dyi/c6ec96fe30b6753409d7a2cdd6a5011a.jpg",
    "link": "https://www.youtube.com/watch?v=YQR6eIQRx7Y",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/kutuzov/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=YQR6eIQRx7Y",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9feadcce5b2390",
    "title": "Машенька",
    "year": 1942,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/441/133464n72tgntctg1zcibvdl4bh9l7ws/39b65e27bd64ac5298e6d05b825a8e7d.jpg",
    "link": "https://www.youtube.com/watch?v=qOQOvUzUhnw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/mashenka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qOQOvUzUhnw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-4e063aaef47374",
    "title": "Парень из нашего города",
    "year": 1942,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/fcd/dd43lwi1o7pw7n9yrsttk737fm6u4gem/0916dd36cac25d5f9c7eca49c17afa16.jpg",
    "link": "https://www.youtube.com/watch?v=srGcf8lgZ5k",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/paren-iz-nashego-goroda/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=srGcf8lgZ5k",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-cb36ee4453a5a8",
    "title": "Волшебное зерно",
    "year": 1941,
    "genre": "Фильм-сказка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e62/g9uoafhew4cbt1679usw74yp2jfgq14l/879d2dfb2a460849b87eb6e62429d2a7.jpg",
    "link": "https://www.youtube.com/watch?v=UJdk9zxy4Do",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/volshebnoe-zerno/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=UJdk9zxy4Do",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-934177cbbb9e1e",
    "title": "Дело Артамоновых",
    "year": 1941,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/069/8myxoen4z6610uvzwu6dy6no6qrejcz9/2b83fa45d69e22fd73544558c9748742.jpg",
    "link": "https://www.youtube.com/watch?v=hV67vwAk6vs",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/delo-artamonovykh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=hV67vwAk6vs",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c690b3f4d17038",
    "title": "Свинарка и пастух",
    "year": 1941,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/619/ar5irmedx5mnz9paph6u4b9rw9p7qidm/1920x-_40_.webp",
    "link": "https://www.youtube.com/watch?v=kq6qxjido-s",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/svinarka-i-pastukh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=kq6qxjido-s",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-de10b3c2b2d289",
    "title": "Сердца четырех",
    "year": 1941,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a45/0foldojw365sgyf65zo4dvz9eo867xzd/307eb386639f6cbb4cf92e9c5b56294d.jpg",
    "link": "https://www.youtube.com/watch?v=yVSZ42kfrbg",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/serdtsa-chetyrekh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=yVSZ42kfrbg",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1b7512fb9a9f87",
    "title": "Светлый путь",
    "year": 1940,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1ba/s6y1dc4rriq9l9segl075bztx4341vi9/536608491a9c5c980a62d4e621682c70.jpg",
    "link": "https://www.youtube.com/watch?v=t1wM1FSTIm0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/svetlyy-put/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=t1wM1FSTIm0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-858773c0efe12e",
    "title": "В поисках радости",
    "year": 1939,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e92/spd3goq487bbg2shy3wkoa11irn3fmnk/e623f521e9f97b9a655444b61faf852e.jpg",
    "link": "https://www.youtube.com/watch?v=8ir5T8E0Wo8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/v-poiskakh-radosti/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=8ir5T8E0Wo8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-403a7fe83284b6",
    "title": "Девушка с характером",
    "year": 1939,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/0b8/w87r3ouzl0az6zksm3wkk7akj9roktgb/63b92648ab3d400e57f5764fae03f433.jpg",
    "link": "https://www.youtube.com/watch?v=ZIDlg1BlIoI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/devushka-s-kharakterom/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ZIDlg1BlIoI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-a84cad21a61cb5",
    "title": "Золотой ключик",
    "year": 1939,
    "genre": "Фильм-сказка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/3c6/36ryo1knc2r5heu3bd90rrnma8nt54kz/Zolotoi_-klyuchik-poster.jpg",
    "link": "https://vkvideo.ru/video-20286388_456240702",
    "sourceLabel": "Мосфильм · VK Видео",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zolotoy-klyuchik/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://vkvideo.ru/video-20286388_456240702",
        "provider": "vk",
        "label": "Мосфильм · VK Видео"
      },
      {
        "url": "https://www.youtube.com/watch?v=7P2RuKhBTys",
        "provider": "youtube",
        "label": "YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-dc1d33ec8d4261",
    "title": "Ленин в 1918 году",
    "year": 1939,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/c76/22z70o2q3ldhd3pvjum3c9bmxu8fooe1/67803daaa4cdd335614a53244ab2a08a.jpg",
    "link": "https://www.youtube.com/watch?v=h9DuoJ6Tcrk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lenin-v-1918-godu/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=h9DuoJ6Tcrk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-86466a151d7eac",
    "title": "Ошибка инженера Кочина",
    "year": 1939,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/8d0/8iibyh0q2vna0ml2fak868d8plj0i20g/7c2f3a779a59aec6c5b61f0e25c26bd5.jpg",
    "link": "https://www.youtube.com/watch?v=BdzxW1tLeEw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/oshibka-inzhenera-kochina/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=BdzxW1tLeEw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-99d0fe177c7ee6",
    "title": "Подкидыш",
    "year": 1939,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f0b/iw4btwm3vple6erdtzdoerowg422449c/0bf28db5164c6c57a3ea0aad808c7517.jpg",
    "link": "https://www.youtube.com/watch?v=7RdWPQ28nzI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/podkidysh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7RdWPQ28nzI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f64b771b1d7c6a",
    "title": "Трактористы",
    "year": 1939,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/73d/g16e6xj10fsspv3b4jgyyrrjnr09oiqb/35f47c0634c253de4ed1fa3a8f7c1610.jpg",
    "link": "https://www.youtube.com/watch?v=z7LglSy4B3w",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/traktoristy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=z7LglSy4B3w",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-409537edb52506",
    "title": "Александр Невский",
    "year": 1938,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/bdd/iufc7xtfoojurdyt8x1g0xhy6r5os3pe/df5c760220c1b0abdad61d477b22d9ca.jpg",
    "link": "https://www.youtube.com/watch?v=IKskdbazW7w",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/aleksandr-nevskiy/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=IKskdbazW7w",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b626eacbf9a2e5",
    "title": "Волга-волга",
    "year": 1938,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/7e5/tr2001le1lpynzmcs5ch9ct148jo5mas/5e5380f54874bb8a8357ee74f8092c42.jpg",
    "link": "https://www.youtube.com/watch?v=wUnZqtcrOlI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/volga-volga/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=wUnZqtcrOlI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3708acba48f4e3",
    "title": "Новая Москва (Веселая Москва. Песня о Москве)",
    "year": 1938,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b13/y81h7t3prk106ewwuld3xojus2ye8vq9/030b5ad668f00631aa55dd860b435465.jpg",
    "link": "https://www.youtube.com/watch?v=zwd6kERtmFA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/novaya-moskva-veselaya-moskva-pesnya-o-moskve/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=zwd6kERtmFA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-55c2f7b2a6f561",
    "title": "Семья Оппенгейм",
    "year": 1938,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/1e1/30bshfclw6ohzerc828m1458v4nvs4tx/d01f7522d3f915b63a4fb5a9559a9ec0.jpg",
    "link": "https://www.youtube.com/watch?v=Oba-jXyfP4Q",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/semya-oppengeym/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Oba-jXyfP4Q",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-d921ed8c3cb39b",
    "title": "Гаврош",
    "year": 1937,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/f2b/dyp0syep34exe9l1fn0pw4v10w75868d/1920x-_47_.jpg",
    "link": "https://www.youtube.com/watch?v=4M8GYqsRPt8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/gavrosh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=4M8GYqsRPt8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-dc0fec1e0ffbeb",
    "title": "Ленин в Октябре",
    "year": 1937,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/a50/5jas0uc49fosjt70v91b9d3uxc5rhxq4/ec734091afd23aea7a19bdf98a383f68.jpg",
    "link": "https://www.youtube.com/watch?v=WKY6wOqh6rk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/lenin-v-oktyabre/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=WKY6wOqh6rk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-3bed7d6249e220",
    "title": "Дети капитана Гранта",
    "year": 1936,
    "genre": "Детский",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/462/j4ubpvtx25sadgbdxnkanjpv18bqu6ql/95016e9efbdb394d08a4754e6dca427f.jpg",
    "link": "https://www.youtube.com/watch?v=9w9lXm6pj_o",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/deti-kapitana-granta/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=9w9lXm6pj_o",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c2e164a4a3102f",
    "title": "Зори Парижа",
    "year": 1936,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e6c/2o8ccnpaht5d4pdqwje2ujiqma01ox86/acb3229094324afced2f962b81a6bea6.jpg",
    "link": "https://www.youtube.com/watch?v=7h5YFk9CHS0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zori-parizha/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=7h5YFk9CHS0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-79786d84844c77",
    "title": "Мы из Кронштадта",
    "year": 1936,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/380/pu04hnhegsxwnnn6t1wxgp6e3m5yzml5/cd8937e49e73d57a29513641a7c69d91.jpg",
    "link": "https://www.youtube.com/watch?v=9d7m7LLFz70",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/my-iz-kronshtadta/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=9d7m7LLFz70",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c1fe7f5dce7404",
    "title": "Поколение победителей",
    "year": 1936,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/42f/lf6u38r7ctnko4i0icpr7xf5hzy489so/a1d7b68ab2e010961f30cf4ed339d11e.jpg",
    "link": "https://www.youtube.com/watch?v=1Y5jkfeq1ro",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pokolenie-pobediteley/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=1Y5jkfeq1ro",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-9c450b3ff06624",
    "title": "Последняя ночь",
    "year": 1936,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/222/2p5n0riohly1h3hwkhld01f21nlu0gjp/6ec05d9fd555c4a2d993fa737aeded01.jpg",
    "link": "https://www.youtube.com/watch?v=vOGcZEMxoHw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/poslednyaya-noch/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=vOGcZEMxoHw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6f68efd795d26f",
    "title": "Тринадцать",
    "year": 1936,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/06e/pwy04uduryg5e4abxd50e3yzljoyzzul/173c5941a69840566aa536c6fa702e51.jpg",
    "link": "https://www.youtube.com/watch?v=6Gl0aWjAJ3E",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/trinadtsat/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=6Gl0aWjAJ3E",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-6a1a85a75bcbc8",
    "title": "Чудесница",
    "year": 1936,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/19d/vbka0mj4a1f3pgxn1rqxmgvcfown3tx6/661a4f7244c7c59628138c7eebbe844b.jpg",
    "link": "https://www.youtube.com/watch?v=JPuwOzW8AX0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/chudesnitsa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=JPuwOzW8AX0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1d915a09974e3f",
    "title": "Аэроград",
    "year": 1935,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/77b/e0qcpei9121rwda99nd8sju0u068efdx/a20630e6812f85440e27df051f96e60c-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=JpkjdvLCHA0",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/aerograd/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=JpkjdvLCHA0",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-1cfa8dc0a362bf",
    "title": "Летчики",
    "year": 1935,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/049/zf25w105ijw4ceeqqs0locw6trfxlmry/fce7338bbf54febf4bc443b45bb30a1d.jpg",
    "link": "https://www.youtube.com/watch?v=MqOHimMv6pY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/letchiki/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=MqOHimMv6pY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c54ec3ff1a6b1b",
    "title": "Новый Гулливер",
    "year": 1935,
    "genre": "Фильм-сказка",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/fcd/905wo2uso691d45kyvmyrwe1skmznpup/2b953568861b0286506e1b85f5945de7.jpg",
    "link": "https://www.youtube.com/watch?v=0UuawelhwbY",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/novyy-gulliver/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=0UuawelhwbY",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f253852d1bfe63",
    "title": "Веселые ребята",
    "year": 1934,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/5cd/kzseohcj4dhq9gu7z0ebxxr46s54aiw3/82d347e522aef6f9d5286fdae638334f.jpg",
    "link": "https://www.youtube.com/watch?v=chDRXQ77IgA",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/veselye-rebyata/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=chDRXQ77IgA",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-316bea4a205691",
    "title": "Пышка",
    "year": 1934,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/265/jzeb6fc3cuqeb5qnnbrmzs6avvnj886w/a5a41d52efd0996bcfd4c6628940e909.jpg",
    "link": "https://www.youtube.com/watch?v=JAs_qnErU24",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/pyshka/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=JAs_qnErU24",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-ca3372e054bed7",
    "title": "Счастье (Стяжатели)",
    "year": 1934,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/706/yi4dc7cx413iojxfqo1qvu86fl91don6/8171e2019f1ef14c03faec8d692fedb3.jpg",
    "link": "https://www.youtube.com/watch?v=5hzDWgAJZkE",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/schaste-styazhateli/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=5hzDWgAJZkE",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-b9c5b6e2f9003c",
    "title": "Запомните их лица",
    "year": 1930,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/667/gu10pyd51fgbmzz0gse2e6zptmh2rwtb/047567995ab6ba3a2838e8e9659c87e9.jpg",
    "link": "https://www.youtube.com/watch?v=2t_q71NV0Ho",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/zapomnite-ikh-litsa/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=2t_q71NV0Ho",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-c83f405a195f85",
    "title": "Арсенал",
    "year": 1928,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/e41/w7bbe0vg5ygnomzt3dxkasdqons31n4j/81e0adfeaf665edeef67f9e0374af500-_1_.jpg",
    "link": "https://www.youtube.com/watch?v=iIq0UDHvqic",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/arsenal/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=iIq0UDHvqic",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f6fec55b8b9138",
    "title": "Конец Санкт-Петербурга",
    "year": 1927,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/02f/7xvctqr20sulob6cx2bj22gkl5vif7kv/c55d0c46100f7bbe7ea39ee27c941645.jpg",
    "link": "https://www.youtube.com/watch?v=Osw0h6S_7k8",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/konets-sankt-peterburga/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=Osw0h6S_7k8",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e0e3ac9bb4e032",
    "title": "Октябрь",
    "year": 1927,
    "genre": "Исторический",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/2b3/5izvsb6bqkg6i0x5w5fbhqc7l2hgdalt/a65acc6ee496fc05ec592d45682188c8.jpg",
    "link": "https://www.youtube.com/watch?v=qzGWtXFa018",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/oktyabr/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=qzGWtXFa018",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-5140d670ee45be",
    "title": "Падение династии Романовых",
    "year": 1927,
    "genre": "Документальный",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/b61/a4ap8mxmdqn38ycrmyw45u397mfkvcjr/0508140aefca4114e93376363e8bc34c.jpg",
    "link": "https://www.youtube.com/watch?v=HaZs2H1Viys",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/padenie-dinastii-romanovykh/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=HaZs2H1Viys",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-cb7fecbb68e8cf",
    "title": "Третья Мещанская",
    "year": 1927,
    "genre": "Мелодрама",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/50f/3g86sueg8yrv4y7pyj2gmwkkinrzhhk4/cb4abb5c57def4a31a13c90fc978f2bf.jpg",
    "link": "https://www.youtube.com/watch?v=mrG3FA2lmiI",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/tretya-meshchanskaya/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=mrG3FA2lmiI",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-f484cb1a8f44b1",
    "title": "Броненосец \"Потемкин\" (\"1905 год\")",
    "year": 1925,
    "genre": "Драма",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/6e0/q86bk62ro0l5rk9yv8t4qc123qzmufl4/8d4bb89afd0f9e34238b74c5c58ca1f8.jpg",
    "link": "https://www.youtube.com/watch?v=GmUef84ybXk",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/bronenosets-potemkin-1905-god-/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=GmUef84ybXk",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-8c495aaca8b84f",
    "title": "Еврейское счастье (\"Менахем Мендель\")",
    "year": 1925,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/966/zmdprh0btku6h21g8pxq421za9hl3wd0/fd1c8f0774ac2fa68229ee5150249449.jpg",
    "link": "https://www.youtube.com/watch?v=jypLUrMdUNQ",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/evreyskoe-schaste-menakhem-mendel-/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=jypLUrMdUNQ",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "mosfilm-e2fb16b837a635",
    "title": "Необычайные приключения мистера Веста в стране большевиков (\"Чем это кончится\", \"Мистер Вест\")",
    "year": 1924,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://www.mosfilm.ru/upload/iblock/ecd/bxodouczniwueckyss032x2hwnw0nadp/7cb1dd0a5c1aaa5097ad2847e4e89bba.jpg",
    "link": "https://www.youtube.com/watch?v=ai6UTUxP4Cw",
    "sourceLabel": "Мосфильм · YouTube",
    "sourcePage": "https://www.mosfilm.ru/cinema/films/neobychaynye-priklyucheniya-mistera-vesta-v-strane-bolshevikov-chem-eto-konchitsya-mister-vest-/",
    "sourceCheckedAt": "2026-12-11",
    "sources": [
      {
        "url": "https://www.youtube.com/watch?v=ai6UTUxP4Cw",
        "provider": "youtube",
        "label": "Мосфильм · YouTube"
      }
    ]
  },
  {
    "id": "tt22022452",
    "imdbId": "tt22022452",
    "title": "Головоломка 2",
    "year": 2024,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt22022452/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Inside Out 2"
  },
  {
    "id": "tt29623480",
    "imdbId": "tt29623480",
    "title": "Дикий робот",
    "year": 2024,
    "genre": "Мультфильм, Приключения, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt29623480/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Wild Robot"
  },
  {
    "id": "tt15239678",
    "imdbId": "tt15239678",
    "title": "Дюна: Часть вторая",
    "year": 2024,
    "genre": "Боевик, Приключения, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt15239678/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Dune: Part Two",
    "aliases": [
      "Дюна 2",
      "Dune 2"
    ]
  },
  {
    "id": "tt9362722",
    "imdbId": "tt9362722",
    "title": "Человек-паук: Паутина вселенных",
    "year": 2023,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt9362722/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Spider-Man: Across the Spider-Verse"
  },
  {
    "id": "tt1630029",
    "imdbId": "tt1630029",
    "title": "Аватар: Путь воды",
    "year": 2022,
    "genre": "Боевик, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1630029/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Avatar: The Way of Water"
  },
  {
    "id": "tt3915174",
    "imdbId": "tt3915174",
    "title": "Кот в сапогах 2: Последнее желание",
    "year": 2022,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt3915174/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Puss in Boots: The Last Wish"
  },
  {
    "id": "tt1745960",
    "imdbId": "tt1745960",
    "title": "Топ Ган: Мэверик",
    "year": 2022,
    "genre": "Боевик, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1745960/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Top Gun: Maverick"
  },
  {
    "id": "tt6264654",
    "imdbId": "tt6264654",
    "title": "Главный герой",
    "year": 2021,
    "genre": "Боевик, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt6264654/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Free Guy"
  },
  {
    "id": "tt1160419",
    "imdbId": "tt1160419",
    "title": "Дюна",
    "year": 2021,
    "genre": "Боевик, Приключения, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1160419/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Dune"
  },
  {
    "id": "tt12801262",
    "imdbId": "tt12801262",
    "title": "Лука",
    "year": 2021,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt12801262/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Luca"
  },
  {
    "id": "tt7979580",
    "imdbId": "tt7979580",
    "title": "Митчеллы против машин",
    "year": 2021,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt7979580/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Mitchells vs. the Machines"
  },
  {
    "id": "tt10872600",
    "imdbId": "tt10872600",
    "title": "Человек-паук: Нет пути домой",
    "year": 2021,
    "genre": "Боевик, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt10872600/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Spider-Man: No Way Home"
  },
  {
    "id": "tt2953050",
    "imdbId": "tt2953050",
    "title": "Энканто",
    "year": 2021,
    "genre": "Мультфильм, Комедия, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2953050/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Encanto"
  },
  {
    "id": "tt2948372",
    "imdbId": "tt2948372",
    "title": "Душа",
    "year": 2020,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2948372/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Soul"
  },
  {
    "id": "tt1950186",
    "imdbId": "tt1950186",
    "title": "Ford против Ferrari",
    "year": 2019,
    "genre": "Боевик, Биография, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1950186/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Ford v Ferrari"
  },
  {
    "id": "tt8946378",
    "imdbId": "tt8946378",
    "title": "Достать ножи",
    "year": 2019,
    "genre": "Комедия, Криминал, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt8946378/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Knives Out"
  },
  {
    "id": "tt4729430",
    "imdbId": "tt4729430",
    "title": "Клаус",
    "year": 2019,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt4729430/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Klaus"
  },
  {
    "id": "tt4154796",
    "imdbId": "tt4154796",
    "title": "Мстители: Финал",
    "year": 2019,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt4154796/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Avengers: Endgame"
  },
  {
    "id": "tt4154756",
    "imdbId": "tt4154756",
    "title": "Мстители: Война бесконечности",
    "year": 2018,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt4154756/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Avengers: Infinity War"
  },
  {
    "id": "tt1677720",
    "imdbId": "tt1677720",
    "title": "Первому игроку приготовиться",
    "year": 2018,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1677720/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Ready Player One"
  },
  {
    "id": "tt4633694",
    "imdbId": "tt4633694",
    "title": "Человек-паук: Через вселенные",
    "year": 2018,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt4633694/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Spider-Man: Into the Spider-Verse"
  },
  {
    "id": "tt1825683",
    "imdbId": "tt1825683",
    "title": "Чёрная Пантера",
    "year": 2018,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1825683/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Black Panther"
  },
  {
    "id": "tt4481414",
    "imdbId": "tt4481414",
    "title": "Одарённая",
    "year": 2017,
    "genre": "Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt4481414/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Gifted"
  },
  {
    "id": "tt2380307",
    "imdbId": "tt2380307",
    "title": "Тайна Коко",
    "year": 2017,
    "genre": "Мультфильм, Приключения, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2380307/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Coco"
  },
  {
    "id": "tt2543472",
    "imdbId": "tt2543472",
    "title": "Чудо",
    "year": 2017,
    "genre": "Драма, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2543472/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Wonder"
  },
  {
    "id": "tt1211837",
    "imdbId": "tt1211837",
    "title": "Доктор Стрэндж",
    "year": 2016,
    "genre": "Боевик, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1211837/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Doctor Strange"
  },
  {
    "id": "tt3470600",
    "imdbId": "tt3470600",
    "title": "Зверопой",
    "year": 2016,
    "genre": "Мультфильм, Комедия, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt3470600/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Sing"
  },
  {
    "id": "tt2948356",
    "imdbId": "tt2948356",
    "title": "Зверополис",
    "year": 2016,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2948356/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Zootopia"
  },
  {
    "id": "tt3748528",
    "imdbId": "tt3748528",
    "title": "Изгой-один: Звёздные войны. Истории",
    "year": 2016,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt3748528/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Rogue One: A Star Wars Story"
  },
  {
    "id": "tt3783958",
    "imdbId": "tt3783958",
    "title": "Ла-Ла Ленд",
    "year": 2016,
    "genre": "Комедия, Драма, Музыка",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt3783958/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "La La Land"
  },
  {
    "id": "tt3521164",
    "imdbId": "tt3521164",
    "title": "Моана",
    "year": 2016,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt3521164/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Moana"
  },
  {
    "id": "tt4698684",
    "imdbId": "tt4698684",
    "title": "Охота на дикарей",
    "year": 2016,
    "genre": "Приключения, Комедия, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt4698684/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Hunt for the Wilderpeople"
  },
  {
    "id": "tt2543164",
    "imdbId": "tt2543164",
    "title": "Прибытие",
    "year": 2016,
    "genre": "Драма, Детектив, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2543164/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Arrival"
  },
  {
    "id": "tt3183660",
    "imdbId": "tt3183660",
    "title": "Фантастические твари и где они обитают",
    "year": 2016,
    "genre": "Приключения, Семейный, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt3183660/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Fantastic Beasts and Where to Find Them"
  },
  {
    "id": "tt5323662",
    "imdbId": "tt5323662",
    "title": "Форма голоса",
    "year": 2016,
    "genre": "Мультфильм, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt5323662/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "A Silent Voice: The Movie"
  },
  {
    "id": "tt2096673",
    "imdbId": "tt2096673",
    "title": "Головоломка",
    "year": 2015,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2096673/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Inside Out"
  },
  {
    "id": "tt3659388",
    "imdbId": "tt3659388",
    "title": "Марсианин",
    "year": 2015,
    "genre": "Приключения, Драма, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt3659388/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Martian"
  },
  {
    "id": "tt2361509",
    "imdbId": "tt2361509",
    "title": "Стажёр",
    "year": 2015,
    "genre": "Комедия, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2361509/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Intern"
  },
  {
    "id": "tt2245084",
    "imdbId": "tt2245084",
    "title": "Город героев",
    "year": 2014,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2245084/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Big Hero 6"
  },
  {
    "id": "tt1631867",
    "imdbId": "tt1631867",
    "title": "Грань будущего",
    "year": 2014,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1631867/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Edge of Tomorrow"
  },
  {
    "id": "tt2084970",
    "imdbId": "tt2084970",
    "title": "Игра в имитацию",
    "year": 2014,
    "genre": "Биография, Драма, Триллер",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2084970/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Imitation Game"
  },
  {
    "id": "tt0816692",
    "imdbId": "tt0816692",
    "title": "Интерстеллар",
    "year": 2014,
    "genre": "Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0816692/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Interstellar"
  },
  {
    "id": "tt1646971",
    "imdbId": "tt1646971",
    "title": "Как приручить дракона 2",
    "year": 2014,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1646971/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "How to Train Your Dragon 2"
  },
  {
    "id": "tt1490017",
    "imdbId": "tt1490017",
    "title": "Лего. Фильм",
    "year": 2014,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1490017/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Lego Movie"
  },
  {
    "id": "tt2278388",
    "imdbId": "tt2278388",
    "title": "Отель «Гранд Будапешт»",
    "year": 2014,
    "genre": "Комедия, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2278388/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Grand Budapest Hotel"
  },
  {
    "id": "tt2883512",
    "imdbId": "tt2883512",
    "title": "Повар на колёсах",
    "year": 2014,
    "genre": "Приключения, Комедия, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2883512/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Chef"
  },
  {
    "id": "tt2015381",
    "imdbId": "tt2015381",
    "title": "Стражи Галактики",
    "year": 2014,
    "genre": "Боевик, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2015381/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Guardians of the Galaxy"
  },
  {
    "id": "tt2194499",
    "imdbId": "tt2194499",
    "title": "Бойфренд из будущего",
    "year": 2013,
    "genre": "Комедия, Драма, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2194499/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "About Time"
  },
  {
    "id": "tt1951264",
    "imdbId": "tt1951264",
    "title": "Голодные игры: И вспыхнет пламя",
    "year": 2013,
    "genre": "Боевик, Приключения, Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1951264/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Hunger Games: Catching Fire"
  },
  {
    "id": "tt0359950",
    "imdbId": "tt0359950",
    "title": "Невероятная жизнь Уолтера Митти",
    "year": 2013,
    "genre": "Приключения, Комедия, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0359950/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Secret Life of Walter Mitty"
  },
  {
    "id": "tt0481499",
    "imdbId": "tt0481499",
    "title": "Семейка Крудс",
    "year": 2013,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0481499/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Croods"
  },
  {
    "id": "tt2294629",
    "imdbId": "tt2294629",
    "title": "Холодное сердце",
    "year": 2013,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt2294629/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Frozen"
  },
  {
    "id": "tt1392170",
    "imdbId": "tt1392170",
    "title": "Голодные игры",
    "year": 2012,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1392170/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Hunger Games"
  },
  {
    "id": "tt1772341",
    "imdbId": "tt1772341",
    "title": "Ральф",
    "year": 2012,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1772341/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Wreck-It Ralph"
  },
  {
    "id": "tt0903624",
    "imdbId": "tt0903624",
    "title": "Хоббит: Нежданное путешествие",
    "year": 2012,
    "genre": "Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0903624/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Hobbit: An Unexpected Journey"
  },
  {
    "id": "tt1217209",
    "imdbId": "tt1217209",
    "title": "Храбрая сердцем",
    "year": 2012,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1217209/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Brave"
  },
  {
    "id": "tt1675434",
    "imdbId": "tt1675434",
    "title": "1+1",
    "year": 2011,
    "genre": "Комедия, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1675434/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Intouchables"
  },
  {
    "id": "tt1229238",
    "imdbId": "tt1229238",
    "title": "Миссия невыполнима: Протокол Фантом",
    "year": 2011,
    "genre": "Боевик, Приключения, Триллер",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1229238/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Mission: Impossible - Ghost Protocol"
  },
  {
    "id": "tt0970179",
    "imdbId": "tt0970179",
    "title": "Хранитель времени",
    "year": 2011,
    "genre": "Приключения, Драма, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0970179/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Hugo"
  },
  {
    "id": "tt1210166",
    "imdbId": "tt1210166",
    "title": "Человек, который изменил всё",
    "year": 2011,
    "genre": "Биография, Драма, Спорт",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1210166/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Moneyball"
  },
  {
    "id": "tt1515091",
    "imdbId": "tt1515091",
    "title": "Шерлок Холмс: Игра теней",
    "year": 2011,
    "genre": "Боевик, Приключения, Детектив",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1515091/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Sherlock Holmes: A Game of Shadows"
  },
  {
    "id": "tt1323594",
    "imdbId": "tt1323594",
    "title": "Гадкий я",
    "year": 2010,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1323594/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Despicable Me"
  },
  {
    "id": "tt0435761",
    "imdbId": "tt0435761",
    "title": "История игрушек: Большой побег",
    "year": 2010,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0435761/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Toy Story 3"
  },
  {
    "id": "tt0892769",
    "imdbId": "tt0892769",
    "title": "Как приручить дракона",
    "year": 2010,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0892769/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "How to Train Your Dragon"
  },
  {
    "id": "tt1504320",
    "imdbId": "tt1504320",
    "title": "Король говорит!",
    "year": 2010,
    "genre": "Биография, Драма, История",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1504320/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The King's Speech"
  },
  {
    "id": "tt1375666",
    "imdbId": "tt1375666",
    "title": "Начало",
    "year": 2010,
    "genre": "Приключения, Фантастика, Триллер",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1375666/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Inception"
  },
  {
    "id": "tt0398286",
    "imdbId": "tt0398286",
    "title": "Рапунцель: Запутанная история",
    "year": 2010,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0398286/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Tangled"
  },
  {
    "id": "tt1285016",
    "imdbId": "tt1285016",
    "title": "Социальная сеть",
    "year": 2010,
    "genre": "Биография, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1285016/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Social Network"
  },
  {
    "id": "tt0499549",
    "imdbId": "tt0499549",
    "title": "Аватар",
    "year": 2009,
    "genre": "Боевик, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0499549/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Avatar"
  },
  {
    "id": "tt0432283",
    "imdbId": "tt0432283",
    "title": "Бесподобный мистер Фокс",
    "year": 2009,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0432283/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Fantastic Mr. Fox"
  },
  {
    "id": "tt1049413",
    "imdbId": "tt1049413",
    "title": "Вверх",
    "year": 2009,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt1049413/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Up"
  },
  {
    "id": "tt0988045",
    "imdbId": "tt0988045",
    "title": "Шерлок Холмс",
    "year": 2009,
    "genre": "Боевик, Приключения, Детектив",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0988045/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Sherlock Holmes"
  },
  {
    "id": "tt0910970",
    "imdbId": "tt0910970",
    "title": "ВАЛЛ·И",
    "year": 2008,
    "genre": "Мультфильм, Приключения, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0910970/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "WALL·E"
  },
  {
    "id": "tt0371746",
    "imdbId": "tt0371746",
    "title": "Железный человек",
    "year": 2008,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0371746/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Iron Man"
  },
  {
    "id": "tt0441773",
    "imdbId": "tt0441773",
    "title": "Кунг-фу Панда",
    "year": 2008,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0441773/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Kung Fu Panda"
  },
  {
    "id": "tt0468569",
    "imdbId": "tt0468569",
    "title": "Тёмный рыцарь",
    "year": 2008,
    "genre": "Криминал, Триллер",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0468569/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Dark Knight"
  },
  {
    "id": "tt0486655",
    "imdbId": "tt0486655",
    "title": "Звёздная пыль",
    "year": 2007,
    "genre": "Приключения, Фэнтези, Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0486655/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Stardust"
  },
  {
    "id": "tt0382932",
    "imdbId": "tt0382932",
    "title": "Рататуй",
    "year": 2007,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0382932/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Ratatouille"
  },
  {
    "id": "tt0425112",
    "imdbId": "tt0425112",
    "title": "Типа крутые легавые",
    "year": 2007,
    "genre": "Боевик, Комедия, Детектив",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0425112/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Hot Fuzz"
  },
  {
    "id": "tt0454921",
    "imdbId": "tt0454921",
    "title": "В погоне за счастьем",
    "year": 2006,
    "genre": "Биография, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0454921/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Pursuit of Happyness"
  },
  {
    "id": "tt0457939",
    "imdbId": "tt0457939",
    "title": "Отпуск по обмену",
    "year": 2006,
    "genre": "Комедия, Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0457939/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Holiday"
  },
  {
    "id": "tt0383574",
    "imdbId": "tt0383574",
    "title": "Пираты Карибского моря: Сундук мертвеца",
    "year": 2006,
    "genre": "Боевик, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0383574/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Pirates of the Caribbean: Dead Man's Chest"
  },
  {
    "id": "tt0482571",
    "imdbId": "tt0482571",
    "title": "Престиж",
    "year": 2006,
    "genre": "Драма, Детектив, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0482571/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Prestige"
  },
  {
    "id": "tt0317219",
    "imdbId": "tt0317219",
    "title": "Тачки",
    "year": 2006,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0317219/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Cars"
  },
  {
    "id": "tt0351283",
    "imdbId": "tt0351283",
    "title": "Мадагаскар",
    "year": 2005,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0351283/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Madagascar"
  },
  {
    "id": "tt0367594",
    "imdbId": "tt0367594",
    "title": "Чарли и шоколадная фабрика",
    "year": 2005,
    "genre": "Приключения, Комедия, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0367594/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Charlie and the Chocolate Factory"
  },
  {
    "id": "tt0304141",
    "imdbId": "tt0304141",
    "title": "Гарри Поттер и узник Азкабана",
    "year": 2004,
    "genre": "Приключения, Семейный, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0304141/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Harry Potter and the Prisoner of Azkaban"
  },
  {
    "id": "tt0368891",
    "imdbId": "tt0368891",
    "title": "Сокровище нации",
    "year": 2004,
    "genre": "Боевик, Приключения, Детектив",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0368891/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "National Treasure"
  },
  {
    "id": "tt0317705",
    "imdbId": "tt0317705",
    "title": "Суперсемейка",
    "year": 2004,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0317705/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Incredibles"
  },
  {
    "id": "tt0362227",
    "imdbId": "tt0362227",
    "title": "Терминал",
    "year": 2004,
    "genre": "Комедия, Драма, Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0362227/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Terminal"
  },
  {
    "id": "tt0266543",
    "imdbId": "tt0266543",
    "title": "В поисках Немо",
    "year": 2003,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0266543/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Finding Nemo"
  },
  {
    "id": "tt0167260",
    "imdbId": "tt0167260",
    "title": "Властелин колец: Возвращение короля",
    "year": 2003,
    "genre": "Приключения, Драма, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0167260/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Lord of the Rings: The Return of the King"
  },
  {
    "id": "tt0325980",
    "imdbId": "tt0325980",
    "title": "Пираты Карибского моря: Проклятие Чёрной жемчужины",
    "year": 2003,
    "genre": "Боевик, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0325980/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Pirates of the Caribbean: The Curse of the Black Pearl"
  },
  {
    "id": "tt0332379",
    "imdbId": "tt0332379",
    "title": "Школа рока",
    "year": 2003,
    "genre": "Комедия, Музыка",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0332379/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "School of Rock"
  },
  {
    "id": "tt0167261",
    "imdbId": "tt0167261",
    "title": "Властелин колец: Две крепости",
    "year": 2002,
    "genre": "Приключения, Драма, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0167261/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Lord of the Rings: The Two Towers"
  },
  {
    "id": "tt0295297",
    "imdbId": "tt0295297",
    "title": "Гарри Поттер и Тайная комната",
    "year": 2002,
    "genre": "Приключения, Семейный, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0295297/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Harry Potter and the Chamber of Secrets"
  },
  {
    "id": "tt0258463",
    "imdbId": "tt0258463",
    "title": "Идентификация Борна",
    "year": 2002,
    "genre": "Боевик, Детектив, Триллер",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0258463/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Bourne Identity"
  },
  {
    "id": "tt0268380",
    "imdbId": "tt0268380",
    "title": "Ледниковый период",
    "year": 2002,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0268380/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Ice Age"
  },
  {
    "id": "tt0264464",
    "imdbId": "tt0264464",
    "title": "Поймай меня, если сможешь",
    "year": 2002,
    "genre": "Биография, Криминал, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0264464/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Catch Me If You Can"
  },
  {
    "id": "tt0145487",
    "imdbId": "tt0145487",
    "title": "Человек-паук",
    "year": 2002,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0145487/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Spider-Man"
  },
  {
    "id": "tt0230011",
    "imdbId": "tt0230011",
    "title": "Атлантида: Затерянный мир",
    "year": 2001,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0230011/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Atlantis: The Lost Empire"
  },
  {
    "id": "tt0120737",
    "imdbId": "tt0120737",
    "title": "Властелин колец: Братство кольца",
    "year": 2001,
    "genre": "Приключения, Драма, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0120737/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Lord of the Rings: The Fellowship of the Ring"
  },
  {
    "id": "tt0241527",
    "imdbId": "tt0241527",
    "title": "Гарри Поттер и философский камень",
    "year": 2001,
    "genre": "Приключения, Семейный, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0241527/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Harry Potter and the Sorcerer's Stone"
  },
  {
    "id": "tt0198781",
    "imdbId": "tt0198781",
    "title": "Корпорация монстров",
    "year": 2001,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0198781/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Monsters, Inc."
  },
  {
    "id": "tt0240772",
    "imdbId": "tt0240772",
    "title": "Одиннадцать друзей Оушена",
    "year": 2001,
    "genre": "Криминал, Триллер",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0240772/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Ocean's Eleven"
  },
  {
    "id": "tt0126029",
    "imdbId": "tt0126029",
    "title": "Шрек",
    "year": 2001,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0126029/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Shrek"
  },
  {
    "id": "tt0120917",
    "imdbId": "tt0120917",
    "title": "Похождения императора",
    "year": 2000,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0120917/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Emperor's New Groove"
  },
  {
    "id": "tt0120689",
    "imdbId": "tt0120689",
    "title": "Зелёная миля",
    "year": 1999,
    "genre": "Криминал, Драма, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0120689/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Green Mile"
  },
  {
    "id": "tt0133093",
    "imdbId": "tt0133093",
    "title": "Матрица",
    "year": 1999,
    "genre": "Боевик, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0133093/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Matrix"
  },
  {
    "id": "tt0120616",
    "imdbId": "tt0120616",
    "title": "Мумия",
    "year": 1999,
    "genre": "Боевик, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0120616/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Mummy"
  },
  {
    "id": "tt0132477",
    "imdbId": "tt0132477",
    "title": "Октябрьское небо",
    "year": 1999,
    "genre": "Биография, Драма, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0132477/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "October Sky"
  },
  {
    "id": "tt0129167",
    "imdbId": "tt0129167",
    "title": "Стальной гигант",
    "year": 1999,
    "genre": "Мультфильм, Боевик, Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0129167/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Iron Giant"
  },
  {
    "id": "tt0120762",
    "imdbId": "tt0120762",
    "title": "Мулан",
    "year": 1998,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0120762/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Mulan"
  },
  {
    "id": "tt0120623",
    "imdbId": "tt0120623",
    "title": "Приключения Флика",
    "year": 1998,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0120623/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "A Bug's Life"
  },
  {
    "id": "tt0120382",
    "imdbId": "tt0120382",
    "title": "Шоу Трумана",
    "year": 1998,
    "genre": "Комедия, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0120382/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Truman Show"
  },
  {
    "id": "tt0119654",
    "imdbId": "tt0119654",
    "title": "Люди в чёрном",
    "year": 1997,
    "genre": "Боевик, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0119654/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Men in Black"
  },
  {
    "id": "tt0119698",
    "imdbId": "tt0119698",
    "title": "Принцесса Мононоке",
    "year": 1997,
    "genre": "Мультфильм, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0119698/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Princess Mononoke"
  },
  {
    "id": "tt0119116",
    "imdbId": "tt0119116",
    "title": "Пятый элемент",
    "year": 1997,
    "genre": "Боевик, Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0119116/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Fifth Element"
  },
  {
    "id": "tt0113497",
    "imdbId": "tt0113497",
    "title": "Джуманджи",
    "year": 1995,
    "genre": "Приключения, Комедия, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0113497/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Jumanji"
  },
  {
    "id": "tt0114709",
    "imdbId": "tt0114709",
    "title": "История игрушек",
    "year": 1995,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0114709/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Toy Story"
  },
  {
    "id": "tt0110357",
    "imdbId": "tt0110357",
    "title": "Король Лев",
    "year": 1994,
    "genre": "Мультфильм, Приключения, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0110357/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Lion King"
  },
  {
    "id": "tt0110475",
    "imdbId": "tt0110475",
    "title": "Маска",
    "year": 1994,
    "genre": "Комедия, Криминал, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0110475/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Mask"
  },
  {
    "id": "tt0111161",
    "imdbId": "tt0111161",
    "title": "Побег из Шоушенка",
    "year": 1994,
    "genre": "Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0111161/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Shawshank Redemption"
  },
  {
    "id": "tt0109830",
    "imdbId": "tt0109830",
    "title": "Форрест Гамп",
    "year": 1994,
    "genre": "Драма, Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0109830/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Forrest Gump"
  },
  {
    "id": "tt0107048",
    "imdbId": "tt0107048",
    "title": "День сурка",
    "year": 1993,
    "genre": "Комедия, Драма, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0107048/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Groundhog Day"
  },
  {
    "id": "tt0107290",
    "imdbId": "tt0107290",
    "title": "Парк Юрского периода",
    "year": 1993,
    "genre": "Приключения, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0107290/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Jurassic Park"
  },
  {
    "id": "tt0108071",
    "imdbId": "tt0108071",
    "title": "Таинственный сад",
    "year": 1993,
    "genre": "Драма, Семейный, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0108071/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Secret Garden"
  },
  {
    "id": "tt0103639",
    "imdbId": "tt0103639",
    "title": "Аладдин",
    "year": 1992,
    "genre": "Мультфильм, Приключения, Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0103639/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Aladdin"
  },
  {
    "id": "tt0104431",
    "imdbId": "tt0104431",
    "title": "Один дома 2: Затерянный в Нью-Йорке",
    "year": 1992,
    "genre": "Приключения, Комедия, Криминал",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0104431/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Home Alone 2: Lost in New York"
  },
  {
    "id": "tt0101414",
    "imdbId": "tt0101414",
    "title": "Красавица и Чудовище",
    "year": 1991,
    "genre": "Мультфильм, Семейный, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0101414/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Beauty and the Beast"
  },
  {
    "id": "tt0099088",
    "imdbId": "tt0099088",
    "title": "Назад в будущее 3",
    "year": 1990,
    "genre": "Приключения, Комедия, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0099088/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Back to the Future Part III"
  },
  {
    "id": "tt0099785",
    "imdbId": "tt0099785",
    "title": "Один дома",
    "year": 1990,
    "genre": "Комедия, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0099785/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Home Alone"
  },
  {
    "id": "tt0099487",
    "imdbId": "tt0099487",
    "title": "Эдвард Руки-ножницы",
    "year": 1990,
    "genre": "Драма, Фэнтези, Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0099487/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Edward Scissorhands"
  },
  {
    "id": "tt0097576",
    "imdbId": "tt0097576",
    "title": "Индиана Джонс и последний крестовый поход",
    "year": 1989,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0097576/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Indiana Jones and the Last Crusade"
  },
  {
    "id": "tt0096874",
    "imdbId": "tt0096874",
    "title": "Назад в будущее 2",
    "year": 1989,
    "genre": "Приключения, Комедия, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0096874/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Back to the Future Part II"
  },
  {
    "id": "tt0093779",
    "imdbId": "tt0093779",
    "title": "Принцесса-невеста",
    "year": 1987,
    "genre": "Приключения, Комедия, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0093779/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Princess Bride"
  },
  {
    "id": "tt0091042",
    "imdbId": "tt0091042",
    "title": "Феррис Бьюллер берёт выходной",
    "year": 1986,
    "genre": "Комедия",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0091042/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Ferris Bueller's Day Off"
  },
  {
    "id": "tt0088763",
    "imdbId": "tt0088763",
    "title": "Назад в будущее",
    "year": 1985,
    "genre": "Приключения, Комедия, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0088763/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Back to the Future"
  },
  {
    "id": "tt0082971",
    "imdbId": "tt0082971",
    "title": "Индиана Джонс: В поисках утраченного ковчега",
    "year": 1981,
    "genre": "Приключения",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0082971/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Raiders of the Lost Ark"
  },
  {
    "id": "tt0080684",
    "imdbId": "tt0080684",
    "title": "Звёздные войны: Эпизод 5 — Империя наносит ответный удар",
    "year": 1980,
    "genre": "Приключения, Фэнтези, Фантастика",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0080684/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Star Wars: Episode V - The Empire Strikes Back"
  },
  {
    "id": "tt0076759",
    "imdbId": "tt0076759",
    "title": "Звёздные войны: Эпизод 4 — Новая надежда",
    "year": 1977,
    "genre": "Боевик, Приключения, Фэнтези",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0076759/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Star Wars: Episode IV - A New Hope"
  },
  {
    "id": "tt0059742",
    "imdbId": "tt0059742",
    "title": "Звуки музыки",
    "year": 1965,
    "genre": "Биография, Драма, Семейный",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0059742/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "The Sound of Music"
  },
  {
    "id": "tt0053291",
    "imdbId": "tt0053291",
    "title": "В джазе только девушки",
    "year": 1959,
    "genre": "Комедия, Музыка, Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0053291/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Some Like It Hot"
  },
  {
    "id": "tt0050083",
    "imdbId": "tt0050083",
    "title": "12 разгневанных мужчин",
    "year": 1957,
    "genre": "Криминал, Драма",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0050083/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "12 Angry Men"
  },
  {
    "id": "tt0045152",
    "imdbId": "tt0045152",
    "title": "Поющие под дождём",
    "year": 1952,
    "genre": "Комедия, Мюзикл, Мелодрама",
    "actors": "",
    "poster": "https://images.metahub.space/poster/small/tt0045152/img",
    "link": "",
    "sourceLabel": "Cinemeta",
    "originalTitle": "Singin' in the Rain"
  }
];

if (typeof module !== 'undefined' && module.exports) module.exports = MOVIES;
