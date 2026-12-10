# Источники каталога

Подготовленное расширение от 11 декабря 2026 года: **752 карточки**, из них **607 со ссылками на полные фильмы** и **145 только с метаданными**. До расширения ссылки были у 30 фильмов. У 45 названий сохранены альтернативные публикации; всего доступно 676 вариантов источника. Количество вариантов не прибавляется к количеству фильмов.

## Состав текущей подборки

| Основной источник карточки | Фильмов |
| --- | ---: |
| СТВ · Rutube | 54 |
| Мосфильм · Rutube | 57 |
| Мосфильм · VK Видео | 17 |
| Мосфильм · YouTube | 479 |
| **Всего со ссылкой на полный фильм** | **607** |

Это распределение по основному источнику. Известные альтернативы хранятся отдельно в `sources`. Среди фильмов с источниками 65 выпущены в 2000 году или позднее. Первый экран начинается с современной подборки; по умолчанию выбран раздел «Можно смотреть». Остальные 145 карточек доступны в «Все фильмы» и через поиск.

Полный перечень подготовленных записей находится в [movies.js](movies.js). Машиночитаемые сведения о происхождении массового пополнения — в [data/catalog-source-manifest.json](data/catalog-source-manifest.json): название, год издателя, страница публикации, выбранная ссылка, известные варианты, длительность и способ проверки. Если год производства у студии отличается от года проката в метаданных, это не повод создавать второй фильм с тем же источником.

## Как собраны полные фильмы

### Каталог «Мосфильма»

Использован [публичный каталог студии](https://www.mosfilm.ru/cinema/films/) и его обычная пагинация. Проверены **653 страницы фильмов**: 638 записей с фильтром онлайн-просмотра и 15 дополнительных новых записей из общего каталога. Из них **525 соответствовали условиям включения**.

Ссылка бралась из модального окна полного фильма на странице студии. Окно трейлера не использовалось. Проверялись название, год, жанры, постер и известная длительность не менее 40 минут. Отдельные серии многосерийных публикаций не выдавались за целый фильм. Версии с тифлокомментарием отличались от обычной версии и не считались отдельным названием.

Исключены записи без подходящего источника или известной длительности, короткие фильмы, неоднозначные варианты и публикации, разбитые на отдельные серии. Две страницы студии с одной и той же YouTube-ссылкой для разных фильмов также исключены: принадлежность видео не угадывалась. Сохранялись ссылки на Rutube, VK Видео и YouTube, которые непосредственно указала студия.

### Плейлист СТВ на Rutube

Публичный [плейлист полнометражных фильмов СТВ](https://rutube.ru/plst/1882538/) дополнил подборку **54 фильмами** с установленными названием, годом, длительностью и автором публикации. Использовались метаданные обычных публичных страниц. Короткие материалы и неоднозначные записи не включались в готовый просмотр.

### Дополнительные публикации «Мосфильма» на Rutube

Отдельно проверены доступные позиции официальных плейлистов [«Драма»](https://rutube.ru/plst/145460/), [«Комедия»](https://rutube.ru/plst/145465/) и [«Мелодрама»](https://rutube.ru/plst/520336/). Получены **33 уникальные подходящие публикации**. После сопоставления с сохранённой базой этот проход добавил **6 фильмов** и заменил основной источник «Любви земной» с YouTube на Rutube. Остальные ссылки уже были известны либо относились к той же карточке с другим указанным годом.

Этот дополнительный проход неполный: доступны первые 20 позиций «Драмы», первые 20 «Комедии» и все 8 позиций «Мелодрамы». Прямые HTML-запросы к первым двум плейлистам вернули 403 и не повторялись; их обычные публичные ссылки были доступны через поисковое представление. Ограничения не обходились, скрытые API и видеопотоки не использовались. «Анна Павлова» исключена из этого дополнения из-за неоднозначной версии, «Красные колокола» — из-за расхождения длительности с существующими данными.

Результаты этих проходов пересекаются с первоначальными 30 фильмами и друг с другом. После объединения и удаления повторов итог составляет **607 фильмов со ссылками**; складывать исходные размеры списков напрямую нельзя.

## Что подтверждено и чего не означает наличие ссылки

Проверка опирается на страницу издателя, полное название, год, длительность и конкретный URL публикации. Это основание включить источник в каталог, но не подтверждение воспроизведения каждого фильма во всех регионах и приложениях. При подготовке версии отдельно подтверждены реальное воспроизведение и пауза выбранного фильма СТВ на Rutube. Остальные источники массово не просматривались.

Встраивание, авторизация, реклама и региональная доступность зависят от видеоплатформы. В частности, большинство текущих основных ссылок ведут на YouTube; доступность плеера на конкретном устройстве нельзя считать гарантированной. При наличии известной альтернативы пользователь может выбрать её в панели источников.

Для карточек без видео доступны ссылки на поиск в Rutube, VK Видео и YouTube с подставленными названием и годом. Они явно обозначают **поиск на внешней площадке**, а не найденный полный фильм. Автоматического поиска и проверки новых видеопотоков приложение не выполняет; собственную ссылку можно вставить дополнительно.

«Дюна: Часть вторая» сохранена как карточка с метаданными и псевдонимами «Дюна 2» / `Dune 2`. Проверенная публикация оказалась заблокированной, поэтому в готовый просмотр не включена. Наличие названия в общем каталоге не означает наличие доступного полного видео.

## Метаданные 145 популярных фильмов

145 популярных фильмов проверены по индивидуальным ответам официального API Cinemeta: IMDb ID, оригинальное название, год, жанры и URL постера. Русские названия — локализации для интерфейса. Карточки не предоставляют видеопоток: поле `link` у них пустое. Внешний поиск Cinemeta дополняет сохранённую подборку.

Метаданные конкретного фильма доступны по шаблону `https://v3-cinemeta.strem.io/meta/movie/IMDb_ID.json`. Ниже приведены проверенные записи.

| Фильм | Год | Метаданные |
| --- | --- | --- |
| Начало | 2010 | [tt1375666](https://v3-cinemeta.strem.io/meta/movie/tt1375666.json) |
| Король Лев | 1994 | [tt0110357](https://v3-cinemeta.strem.io/meta/movie/tt0110357.json) |
| Интерстеллар | 2014 | [tt0816692](https://v3-cinemeta.strem.io/meta/movie/tt0816692.json) |
| 1+1 | 2011 | [tt1675434](https://v3-cinemeta.strem.io/meta/movie/tt1675434.json) |
| Назад в будущее | 1985 | [tt0088763](https://v3-cinemeta.strem.io/meta/movie/tt0088763.json) |
| Тайна Коко | 2017 | [tt2380307](https://v3-cinemeta.strem.io/meta/movie/tt2380307.json) |
| Марсианин | 2015 | [tt3659388](https://v3-cinemeta.strem.io/meta/movie/tt3659388.json) |
| Отель «Гранд Будапешт» | 2014 | [tt2278388](https://v3-cinemeta.strem.io/meta/movie/tt2278388.json) |
| Властелин колец: Братство кольца | 2001 | [tt0120737](https://v3-cinemeta.strem.io/meta/movie/tt0120737.json) |
| Зверополис | 2016 | [tt2948356](https://v3-cinemeta.strem.io/meta/movie/tt2948356.json) |
| Побег из Шоушенка | 1994 | [tt0111161](https://v3-cinemeta.strem.io/meta/movie/tt0111161.json) |
| Достать ножи | 2019 | [tt8946378](https://v3-cinemeta.strem.io/meta/movie/tt8946378.json) |
| Как приручить дракона | 2010 | [tt0892769](https://v3-cinemeta.strem.io/meta/movie/tt0892769.json) |
| Шоу Трумана | 1998 | [tt0120382](https://v3-cinemeta.strem.io/meta/movie/tt0120382.json) |
| Дюна | 2021 | [tt1160419](https://v3-cinemeta.strem.io/meta/movie/tt1160419.json) |
| Один дома | 1990 | [tt0099785](https://v3-cinemeta.strem.io/meta/movie/tt0099785.json) |
| Матрица | 1999 | [tt0133093](https://v3-cinemeta.strem.io/meta/movie/tt0133093.json) |
| В поисках Немо | 2003 | [tt0266543](https://v3-cinemeta.strem.io/meta/movie/tt0266543.json) |
| Форрест Гамп | 1994 | [tt0109830](https://v3-cinemeta.strem.io/meta/movie/tt0109830.json) |
| Мстители: Финал | 2019 | [tt4154796](https://v3-cinemeta.strem.io/meta/movie/tt4154796.json) |
| Рататуй | 2007 | [tt0382932](https://v3-cinemeta.strem.io/meta/movie/tt0382932.json) |
| Парк Юрского периода | 1993 | [tt0107290](https://v3-cinemeta.strem.io/meta/movie/tt0107290.json) |
| Одиннадцать друзей Оушена | 2001 | [tt0240772](https://v3-cinemeta.strem.io/meta/movie/tt0240772.json) |
| Пираты Карибского моря: Проклятие Чёрной жемчужины | 2003 | [tt0325980](https://v3-cinemeta.strem.io/meta/movie/tt0325980.json) |
| Зелёная миля | 1999 | [tt0120689](https://v3-cinemeta.strem.io/meta/movie/tt0120689.json) |
| Головоломка | 2015 | [tt2096673](https://v3-cinemeta.strem.io/meta/movie/tt2096673.json) |
| Человек-паук: Через вселенные | 2018 | [tt4633694](https://v3-cinemeta.strem.io/meta/movie/tt4633694.json) |
| Престиж | 2006 | [tt0482571](https://v3-cinemeta.strem.io/meta/movie/tt0482571.json) |
| Дюна: Часть вторая | 2024 | [tt15239678](https://v3-cinemeta.strem.io/meta/movie/tt15239678.json) |
| Шрек | 2001 | [tt0126029](https://v3-cinemeta.strem.io/meta/movie/tt0126029.json) |
| Люди в чёрном | 1997 | [tt0119654](https://v3-cinemeta.strem.io/meta/movie/tt0119654.json) |
| Ла-Ла Ленд | 2016 | [tt3783958](https://v3-cinemeta.strem.io/meta/movie/tt3783958.json) |
| Гарри Поттер и философский камень | 2001 | [tt0241527](https://v3-cinemeta.strem.io/meta/movie/tt0241527.json) |
| ВАЛЛ·И | 2008 | [tt0910970](https://v3-cinemeta.strem.io/meta/movie/tt0910970.json) |
| Тёмный рыцарь | 2008 | [tt0468569](https://v3-cinemeta.strem.io/meta/movie/tt0468569.json) |
| День сурка | 1993 | [tt0107048](https://v3-cinemeta.strem.io/meta/movie/tt0107048.json) |
| Стражи Галактики | 2014 | [tt2015381](https://v3-cinemeta.strem.io/meta/movie/tt2015381.json) |
| Душа | 2020 | [tt2948372](https://v3-cinemeta.strem.io/meta/movie/tt2948372.json) |
| Властелин колец: Две крепости | 2002 | [tt0167261](https://v3-cinemeta.strem.io/meta/movie/tt0167261.json) |
| История игрушек | 1995 | [tt0114709](https://v3-cinemeta.strem.io/meta/movie/tt0114709.json) |
| Поймай меня, если сможешь | 2002 | [tt0264464](https://v3-cinemeta.strem.io/meta/movie/tt0264464.json) |
| Прибытие | 2016 | [tt2543164](https://v3-cinemeta.strem.io/meta/movie/tt2543164.json) |
| Ледниковый период | 2002 | [tt0268380](https://v3-cinemeta.strem.io/meta/movie/tt0268380.json) |
| Терминал | 2004 | [tt0362227](https://v3-cinemeta.strem.io/meta/movie/tt0362227.json) |
| Первому игроку приготовиться | 2018 | [tt1677720](https://v3-cinemeta.strem.io/meta/movie/tt1677720.json) |
| Вверх | 2009 | [tt1049413](https://v3-cinemeta.strem.io/meta/movie/tt1049413.json) |
| Поющие под дождём | 1952 | [tt0045152](https://v3-cinemeta.strem.io/meta/movie/tt0045152.json) |
| Назад в будущее 2 | 1989 | [tt0096874](https://v3-cinemeta.strem.io/meta/movie/tt0096874.json) |
| Аватар | 2009 | [tt0499549](https://v3-cinemeta.strem.io/meta/movie/tt0499549.json) |
| Джуманджи | 1995 | [tt0113497](https://v3-cinemeta.strem.io/meta/movie/tt0113497.json) |
| Человек-паук: Паутина вселенных | 2023 | [tt9362722](https://v3-cinemeta.strem.io/meta/movie/tt9362722.json) |
| Шерлок Холмс | 2009 | [tt0988045](https://v3-cinemeta.strem.io/meta/movie/tt0988045.json) |
| Корпорация монстров | 2001 | [tt0198781](https://v3-cinemeta.strem.io/meta/movie/tt0198781.json) |
| Властелин колец: Возвращение короля | 2003 | [tt0167260](https://v3-cinemeta.strem.io/meta/movie/tt0167260.json) |
| Невероятная жизнь Уолтера Митти | 2013 | [tt0359950](https://v3-cinemeta.strem.io/meta/movie/tt0359950.json) |
| Железный человек | 2008 | [tt0371746](https://v3-cinemeta.strem.io/meta/movie/tt0371746.json) |
| Кунг-фу Панда | 2008 | [tt0441773](https://v3-cinemeta.strem.io/meta/movie/tt0441773.json) |
| Главный герой | 2021 | [tt6264654](https://v3-cinemeta.strem.io/meta/movie/tt6264654.json) |
| Красавица и Чудовище | 1991 | [tt0101414](https://v3-cinemeta.strem.io/meta/movie/tt0101414.json) |
| Ford против Ferrari | 2019 | [tt1950186](https://v3-cinemeta.strem.io/meta/movie/tt1950186.json) |
| Гарри Поттер и Тайная комната | 2002 | [tt0295297](https://v3-cinemeta.strem.io/meta/movie/tt0295297.json) |
| Гадкий я | 2010 | [tt1323594](https://v3-cinemeta.strem.io/meta/movie/tt1323594.json) |
| Индиана Джонс: В поисках утраченного ковчега | 1981 | [tt0082971](https://v3-cinemeta.strem.io/meta/movie/tt0082971.json) |
| Стажёр | 2015 | [tt2361509](https://v3-cinemeta.strem.io/meta/movie/tt2361509.json) |
| Грань будущего | 2014 | [tt1631867](https://v3-cinemeta.strem.io/meta/movie/tt1631867.json) |
| Один дома 2: Затерянный в Нью-Йорке | 1992 | [tt0104431](https://v3-cinemeta.strem.io/meta/movie/tt0104431.json) |
| Моана | 2016 | [tt3521164](https://v3-cinemeta.strem.io/meta/movie/tt3521164.json) |
| Игра в имитацию | 2014 | [tt2084970](https://v3-cinemeta.strem.io/meta/movie/tt2084970.json) |
| Мстители: Война бесконечности | 2018 | [tt4154756](https://v3-cinemeta.strem.io/meta/movie/tt4154756.json) |
| Рапунцель: Запутанная история | 2010 | [tt0398286](https://v3-cinemeta.strem.io/meta/movie/tt0398286.json) |
| Король говорит! | 2010 | [tt1504320](https://v3-cinemeta.strem.io/meta/movie/tt1504320.json) |
| Голодные игры | 2012 | [tt1392170](https://v3-cinemeta.strem.io/meta/movie/tt1392170.json) |
| Мадагаскар | 2005 | [tt0351283](https://v3-cinemeta.strem.io/meta/movie/tt0351283.json) |
| Мумия | 1999 | [tt0120616](https://v3-cinemeta.strem.io/meta/movie/tt0120616.json) |
| Холодное сердце | 2013 | [tt2294629](https://v3-cinemeta.strem.io/meta/movie/tt2294629.json) |
| Доктор Стрэндж | 2016 | [tt1211837](https://v3-cinemeta.strem.io/meta/movie/tt1211837.json) |
| В джазе только девушки | 1959 | [tt0053291](https://v3-cinemeta.strem.io/meta/movie/tt0053291.json) |
| Бесподобный мистер Фокс | 2009 | [tt0432283](https://v3-cinemeta.strem.io/meta/movie/tt0432283.json) |
| Звёздные войны: Эпизод 4 — Новая надежда | 1977 | [tt0076759](https://v3-cinemeta.strem.io/meta/movie/tt0076759.json) |
| Повар на колёсах | 2014 | [tt2883512](https://v3-cinemeta.strem.io/meta/movie/tt2883512.json) |
| Суперсемейка | 2004 | [tt0317705](https://v3-cinemeta.strem.io/meta/movie/tt0317705.json) |
| Голодные игры: И вспыхнет пламя | 2013 | [tt1951264](https://v3-cinemeta.strem.io/meta/movie/tt1951264.json) |
| Гарри Поттер и узник Азкабана | 2004 | [tt0304141](https://v3-cinemeta.strem.io/meta/movie/tt0304141.json) |
| Клаус | 2019 | [tt4729430](https://v3-cinemeta.strem.io/meta/movie/tt4729430.json) |
| Человек, который изменил всё | 2011 | [tt1210166](https://v3-cinemeta.strem.io/meta/movie/tt1210166.json) |
| Аватар: Путь воды | 2022 | [tt1630029](https://v3-cinemeta.strem.io/meta/movie/tt1630029.json) |
| Лего. Фильм | 2014 | [tt1490017](https://v3-cinemeta.strem.io/meta/movie/tt1490017.json) |
| Идентификация Борна | 2002 | [tt0258463](https://v3-cinemeta.strem.io/meta/movie/tt0258463.json) |
| Эдвард Руки-ножницы | 1990 | [tt0099487](https://v3-cinemeta.strem.io/meta/movie/tt0099487.json) |
| Как приручить дракона 2 | 2014 | [tt1646971](https://v3-cinemeta.strem.io/meta/movie/tt1646971.json) |
| Пираты Карибского моря: Сундук мертвеца | 2006 | [tt0383574](https://v3-cinemeta.strem.io/meta/movie/tt0383574.json) |
| Город героев | 2014 | [tt2245084](https://v3-cinemeta.strem.io/meta/movie/tt2245084.json) |
| Назад в будущее 3 | 1990 | [tt0099088](https://v3-cinemeta.strem.io/meta/movie/tt0099088.json) |
| Форма голоса | 2016 | [tt5323662](https://v3-cinemeta.strem.io/meta/movie/tt5323662.json) |
| В погоне за счастьем | 2006 | [tt0454921](https://v3-cinemeta.strem.io/meta/movie/tt0454921.json) |
| Человек-паук: Нет пути домой | 2021 | [tt10872600](https://v3-cinemeta.strem.io/meta/movie/tt10872600.json) |
| Отпуск по обмену | 2006 | [tt0457939](https://v3-cinemeta.strem.io/meta/movie/tt0457939.json) |
| Стальной гигант | 1999 | [tt0129167](https://v3-cinemeta.strem.io/meta/movie/tt0129167.json) |
| Индиана Джонс и последний крестовый поход | 1989 | [tt0097576](https://v3-cinemeta.strem.io/meta/movie/tt0097576.json) |
| Одарённая | 2017 | [tt4481414](https://v3-cinemeta.strem.io/meta/movie/tt4481414.json) |
| Лука | 2021 | [tt12801262](https://v3-cinemeta.strem.io/meta/movie/tt12801262.json) |
| Похождения императора | 2000 | [tt0120917](https://v3-cinemeta.strem.io/meta/movie/tt0120917.json) |
| Октябрьское небо | 1999 | [tt0132477](https://v3-cinemeta.strem.io/meta/movie/tt0132477.json) |
| Звёздные войны: Эпизод 5 — Империя наносит ответный удар | 1980 | [tt0080684](https://v3-cinemeta.strem.io/meta/movie/tt0080684.json) |
| Принцесса-невеста | 1987 | [tt0093779](https://v3-cinemeta.strem.io/meta/movie/tt0093779.json) |
| Кот в сапогах 2: Последнее желание | 2022 | [tt3915174](https://v3-cinemeta.strem.io/meta/movie/tt3915174.json) |
| Социальная сеть | 2010 | [tt1285016](https://v3-cinemeta.strem.io/meta/movie/tt1285016.json) |
| Ральф | 2012 | [tt1772341](https://v3-cinemeta.strem.io/meta/movie/tt1772341.json) |
| Пятый элемент | 1997 | [tt0119116](https://v3-cinemeta.strem.io/meta/movie/tt0119116.json) |
| Чёрная Пантера | 2018 | [tt1825683](https://v3-cinemeta.strem.io/meta/movie/tt1825683.json) |
| Митчеллы против машин | 2021 | [tt7979580](https://v3-cinemeta.strem.io/meta/movie/tt7979580.json) |
| Феррис Бьюллер берёт выходной | 1986 | [tt0091042](https://v3-cinemeta.strem.io/meta/movie/tt0091042.json) |
| Охота на дикарей | 2016 | [tt4698684](https://v3-cinemeta.strem.io/meta/movie/tt4698684.json) |
| Энканто | 2021 | [tt2953050](https://v3-cinemeta.strem.io/meta/movie/tt2953050.json) |
| Изгой-один: Звёздные войны. Истории | 2016 | [tt3748528](https://v3-cinemeta.strem.io/meta/movie/tt3748528.json) |
| Принцесса Мононоке | 1997 | [tt0119698](https://v3-cinemeta.strem.io/meta/movie/tt0119698.json) |
| 12 разгневанных мужчин | 1957 | [tt0050083](https://v3-cinemeta.strem.io/meta/movie/tt0050083.json) |
| Головоломка 2 | 2024 | [tt22022452](https://v3-cinemeta.strem.io/meta/movie/tt22022452.json) |
| Сокровище нации | 2004 | [tt0368891](https://v3-cinemeta.strem.io/meta/movie/tt0368891.json) |
| Топ Ган: Мэверик | 2022 | [tt1745960](https://v3-cinemeta.strem.io/meta/movie/tt1745960.json) |
| Типа крутые легавые | 2007 | [tt0425112](https://v3-cinemeta.strem.io/meta/movie/tt0425112.json) |
| Шерлок Холмс: Игра теней | 2011 | [tt1515091](https://v3-cinemeta.strem.io/meta/movie/tt1515091.json) |
| История игрушек: Большой побег | 2010 | [tt0435761](https://v3-cinemeta.strem.io/meta/movie/tt0435761.json) |
| Зверопой | 2016 | [tt3470600](https://v3-cinemeta.strem.io/meta/movie/tt3470600.json) |
| Маска | 1994 | [tt0110475](https://v3-cinemeta.strem.io/meta/movie/tt0110475.json) |
| Атлантида: Затерянный мир | 2001 | [tt0230011](https://v3-cinemeta.strem.io/meta/movie/tt0230011.json) |
| Бойфренд из будущего | 2013 | [tt2194499](https://v3-cinemeta.strem.io/meta/movie/tt2194499.json) |
| Хоббит: Нежданное путешествие | 2012 | [tt0903624](https://v3-cinemeta.strem.io/meta/movie/tt0903624.json) |
| Фантастические твари и где они обитают | 2016 | [tt3183660](https://v3-cinemeta.strem.io/meta/movie/tt3183660.json) |
| Дикий робот | 2024 | [tt29623480](https://v3-cinemeta.strem.io/meta/movie/tt29623480.json) |
| Мулан | 1998 | [tt0120762](https://v3-cinemeta.strem.io/meta/movie/tt0120762.json) |
| Чудо | 2017 | [tt2543472](https://v3-cinemeta.strem.io/meta/movie/tt2543472.json) |
| Человек-паук | 2002 | [tt0145487](https://v3-cinemeta.strem.io/meta/movie/tt0145487.json) |
| Тачки | 2006 | [tt0317219](https://v3-cinemeta.strem.io/meta/movie/tt0317219.json) |
| Звуки музыки | 1965 | [tt0059742](https://v3-cinemeta.strem.io/meta/movie/tt0059742.json) |
| Аладдин | 1992 | [tt0103639](https://v3-cinemeta.strem.io/meta/movie/tt0103639.json) |
| Звёздная пыль | 2007 | [tt0486655](https://v3-cinemeta.strem.io/meta/movie/tt0486655.json) |
| Миссия невыполнима: Протокол Фантом | 2011 | [tt1229238](https://v3-cinemeta.strem.io/meta/movie/tt1229238.json) |
| Храбрая сердцем | 2012 | [tt1217209](https://v3-cinemeta.strem.io/meta/movie/tt1217209.json) |
| Хранитель времени | 2011 | [tt0970179](https://v3-cinemeta.strem.io/meta/movie/tt0970179.json) |
| Школа рока | 2003 | [tt0332379](https://v3-cinemeta.strem.io/meta/movie/tt0332379.json) |
| Семейка Крудс | 2013 | [tt0481499](https://v3-cinemeta.strem.io/meta/movie/tt0481499.json) |
| Таинственный сад | 1993 | [tt0108071](https://v3-cinemeta.strem.io/meta/movie/tt0108071.json) |
| Приключения Флика | 1998 | [tt0120623](https://v3-cinemeta.strem.io/meta/movie/tt0120623.json) |
| Чарли и шоколадная фабрика | 2005 | [tt0367594](https://v3-cinemeta.strem.io/meta/movie/tt0367594.json) |

## История: первые 30 источников, 11 декабря 2026 года

Ниже сохранён список первого расширения до 175 карточек и 30 источников, предшествовавшего текущему массовому пополнению. Это исторический список, а не полный перечень нынешних 607 фильмов.

На том этапе проверены название публикации, её автор, полнота фильма по метаданным и URL. Для 27 добавленных к исходным трём записей также проверены сопоставление с IMDb и HTTP-ответы постеров. У 17 из них доступен индивидуальный meta-ответ Cinemeta; 10 подтверждены успешными поисковыми ответами Cinemeta, потому что индивидуальный meta-запрос возвращал 403. Ограничения не обходились.

В таблице сохранён год из публикации студии. Он может обозначать год производства и отличаться от года премьеры или регионального проката в Cinemeta. Само воспроизведение каждого фильма на всех устройствах не проверялось: встраивание, региональная доступность и реклама зависят от видеоплатформы.

| Фильм | Год публикации студии | Проверенный источник |
| --- | --- | --- |
| Иван Васильевич меняет профессию | 1973 | [Мосфильм · Rutube](https://rutube.ru/video/de108b940b59e5e9d361077328ca9201/) |
| Бриллиантовая рука | 1968 | [Мосфильм · Rutube](https://rutube.ru/video/1a7baf7b3eb80925774b0174b1e2c0f9/) |
| Джентльмены удачи | 1971 | [Мосфильм · Rutube](https://rutube.ru/video/8f50ed5a7841ff1418671a3c6b7440d4/) |
| Операция «Ы» и другие приключения Шурика | 1965 | [Мосфильм · Rutube](https://rutube.ru/video/fcb693c38528938caa3b70101b7c58bf/) |
| Любовь и голуби | 1984 | [Мосфильм · Rutube](https://rutube.ru/video/68781d890618ea50933ec020fd5060bf/) |
| Кавказская пленница, или Новые приключения Шурика | 1966 | [Мосфильм · Rutube](https://rutube.ru/video/2959f7a99504290930cc68951bd2f5ce/) |
| Кин-дза-дза! | 1986 | [Мосфильм · Rutube](https://rutube.ru/video/66de52b90e55c530e43c8c62bbd8a7aa/) |
| Девчата | 1961 | [Мосфильм · Rutube](https://rutube.ru/video/7358ddc35dd78d6f136be8e99f8be457/) |
| Белое солнце пустыни | 1969 | [Мосфильм · Rutube](https://rutube.ru/video/e7273eab7e8c43196ce17c80f1bd4dd5/) |
| Афоня | 1975 | [Мосфильм · Rutube](https://rutube.ru/video/97251d193ac780c0138596f3aea972c0/) |
| Ты и я | 1971 | [Мосфильм · Rutube](https://rutube.ru/video/ad91b379330d7ec30cad032ca7128312/) |
| Красная палатка | 1969 | [Мосфильм · Rutube](https://rutube.ru/video/dcd9dcbf08d177d51656c01dd7bd75b4/) |
| Причалы | 1987 | [Мосфильм · Rutube](https://rutube.ru/video/46077646e8d393fac56a4a1ca64b9619/) |
| Деловые люди | 1962 | [Мосфильм · Rutube](https://rutube.ru/video/b13ef664275a06c4dc6e46337cc52719/) |
| Гранатовый браслет | 1964 | [Мосфильм · Rutube](https://rutube.ru/video/01a787842a4825f7d1ad5b32ef884949/) |
| Гори, гори, моя звезда | 1969 | [Мосфильм · Rutube](https://rutube.ru/video/90bd6d6e5386629a5acb4ee79ae5a5e9/) |
| Земля Санникова | 1973 | [Мосфильм · Rutube](https://rutube.ru/video/517a03c96cb712b66c3490e8c5460271/) |
| Внимание, черепаха! | 1969 | [Мосфильм · Rutube](https://rutube.ru/video/591b87fe05726931c18aeb7d55bcd109/) |
| Взлёт | 1979 | [Мосфильм · Rutube](https://rutube.ru/video/22949ecd4e36c4abe450c4309529d927/) |
| Дядя Ваня | 1970 | [Мосфильм · Rutube](https://rutube.ru/video/e965b253d09f6359d71ea3e328740503/) |
| Первый учитель | 1965 | [Мосфильм · Rutube](https://rutube.ru/video/2b20fbd25503fc60231ec9577ebc2748/) |
| По прозвищу «Зверь» | 1990 | [Мосфильм · Rutube](https://rutube.ru/video/f9fddf8e570a62c744b20459f7ba9209/) |
| Еще раз про любовь | 1968 | [Мосфильм · Rutube](https://rutube.ru/video/0648fd5f7438d672b72c5d50c0b8cf2b/) |
| Дайте жалобную книгу | 1964 | [Мосфильм · Rutube](https://rutube.ru/video/7ac9df1b7bc81d726262bc363bece056/) |
| Иваново детство | 1962 | [Мосфильм · Rutube](https://rutube.ru/video/e76bfe1f071d9a938e284cb359523a24/) |
| Карнавальная ночь | 1956 | [Мосфильм · Rutube](https://rutube.ru/video/2489d73325e7135837a6663027535d61/) |
| Осенний марафон | 1979 | [Мосфильм · Rutube](https://rutube.ru/video/9d2810e546dae6ca9109ce4485ee40f2/) |
| Яды, или Всемирная история отравлений | 2001 | [Мосфильм · Rutube](https://rutube.ru/video/dfc38c56d05a6efedf8be2701c378738/) |
| Берегись автомобиля | 1966 | [Мосфильм · Rutube](https://rutube.ru/video/e6bb01652353356ca0333f34a957353c/) |
| Добро пожаловать, или Посторонним вход воспрещен | 1964 | [Мосфильм · Rutube](https://rutube.ru/video/d48ddcddbdaf700c513b7b44bf006d82/) |

## Добавление фильмов

Добавляйте проверенные записи в `movies.js`. Витрина использует всю сохранённую базу; лимит одного внешнего ответа Cinemeta (50 карточек) не обрезает локальный каталог. Перед добавлением источника сопоставьте название, год и версию фильма, проверьте длительность и убедитесь, что ссылка ведёт на полный фильм. Сохраните страницу издателя и сведения о проверке в `data/catalog-source-manifest.json`.

Основная ссылка хранится в `link`, дополнительные публикации того же фильма — в `sources` с полями `url` и `label`. Не создавайте отдельную карточку для каждого источника. Для объединения с глобальным поиском укажите подтверждённый IMDb ID; не подбирайте идентификатор по одному похожему названию. Ссылки на поиск платформ не записываются как источники воспроизведения.
