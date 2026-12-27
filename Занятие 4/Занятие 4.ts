/* З1  Опишите «Дуэт» типом BoardGame. Выведите название и длительность через точку. 
Затем временно запишите длительность как "20". Что подсветил редактор? Верните 
число. */

type BoardGame = {
    title: string
    minPlayers: number
    maxPlayers: number
    minutes: number
}

const duet: BoardGame = {
    title: "Дуэт",
    minPlayers: 2,
    maxPlayers: 2,
    minutes: 20,
}

console.log(duet.title)
console.log(duet.minutes)

console.log("----------------------")

/* --- Редактор подсветил поле minutes: Type 'string' is not assignable to type 'number', тк "20" это строка, а в типе указано число --- 

В1  Чем отличаются BoardGame, duet и duet.minutes? Какой тип у каждого значения в 
выражении duet.minutes? 

--- BoardGame - это тип, те описание какие поля должны быть у игры, duet - это конкретный объект по этому описанию, а duet.minutes - одно его поле. У duet тип BoardGame, у duet.minutes тип number --- */


/* З2  Напишите fitsGroup. Для «Дуэта» проверьте группы из одного, двух и трёх человек. 
Запишите три результата по порядку. */

function fitsGroup(game: BoardGame, players: number): boolean {
    return players >= game.minPlayers && players <= game.maxPlayers
}

console.log(fitsGroup(duet, 1)) // false
console.log(fitsGroup(duet, 2)) // true
console.log(fitsGroup(duet, 3)) // false

console.log("----------------------")

/* В2  У игры минимум и максимум равны двум. Что случится, если заменить проверку 
нижней границы с >= на >? Какой вызов это покажет? 

--- Игра не подойдет вообще никому, тк двое не пройдут нижнюю границу (2 > 2 это false), а трое не пройдут верхнюю. Это покажет вызов fitsGroup(duet, 2), он выдаст false вместо true --- */


/* З3  Соберите полку из трёх игр по таблице. Обойдите её циклом и выведите названия в 
исходном порядке. Сколько строк выведет тот же цикл для пустой полки? */

const shelf: BoardGame[] = [
    duet,
    { title: "Острова", minPlayers: 2, maxPlayers: 4, minutes: 45 },
    { title: "Экспедиция", minPlayers: 3, maxPlayers: 6, minutes: 60 },
]

for (const game of shelf) {console.log(game.title)}

console.log("----------------------")

/* --- Для пустой полки цикл выведет 0 строк --- 

В3  Внутри цикла чем отличаются games, game и game.title? Какое из этих значений 
можно добавить в string[]? 

--- games - это весь массив игр, game - одна игра (объект), до которой дошел цикл, game.title - ее название. В string[] можно добавить только game.title, тк это строка --- */


/* З4  Напишите titlesForEvening. Проверьте функцию на всех пяти наборах из таблицы. Для 
одного набора подпишите, почему каждая из трёх игр прошла или не прошла отбор. */

function titlesForEvening(games: BoardGame[], players: number, limit: number): string[] {
    const titles: string[] = []
    for (const game of games) {
        if (fitsGroup(game, players) && game.minutes <= limit) {titles.push(game.title)}
    }
    return titles
}

console.log(titlesForEvening(shelf, 2, 45)) // ["Дуэт", "Острова"]
console.log(titlesForEvening(shelf, 3, 60)) // ["Острова", "Экспедиция"]
console.log(titlesForEvening(shelf, 2, 19)) // []
console.log(titlesForEvening(shelf, 7, 90)) // []
console.log(titlesForEvening([], 2, 45)) // []

/* --- Набор shelf, 2 человека, 45 минут:
Дуэт прошел: 2 человека подходит, 20 минут меньше 45
Острова прошли: 2 человека подходит, 45 минут ровно на границе
Экспедиция не прошла: нужно минимум 3 человека, и 60 минут больше 45 --- 

В4  Если return поставить в конце тела цикла вместо конца функции, какие игры успеет 
проверить программа? Что произойдёт при пустой полке? 

--- Программа успеет проверить только первую игру (Дуэт), тк return сразу завершит фун-ю. При пустой полке цикл не выполнится ни разу, до return дело не дойдет и фун-я вернет undefined вместо [] (в strict редактор сразу покажет ошибку) --- */


/* З5  Сохраните games.ts и результаты проверок в GitVerse. Откройте games.ts в основной 
ветке после слияния и проверьте, что там есть обе функции. 

git status
git add games.ts README.md
git diff --staged
git commit -m "Подобрать игры и проверить пять наборов"
git push -u origin practice/game-shelf

Из ветки: practice/game-shelf
В ветку: main
Заголовок: Подобрать игры и проверить пять наборов
Описание: titlesForEvening(shelf, 2, 45) возвращает ["Дуэт", "Острова"]
*/
