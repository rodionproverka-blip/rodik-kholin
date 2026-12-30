# RODIK KHOLIN

[Открыть портфолио](https://rodionproverka-blip.github.io/rodik-kholin/) · [Редактировать данные](./portfolio.mjs)

[Скачать портфолио одним файлом](https://raw.githubusercontent.com/rodionproverka-blip/rodik-kholin/main/RODIK-KHOLIN.zip) (ZIP, 1,4 МБ). Распакуйте архив и откройте `RODIK KHOLIN.html` в браузере. Для воспроизведения нужен интернет. Видео загружаются из GitHub, а архивные работы открываются на YouTube. В файл вошли [работы из этой версии сайта](https://github.com/rodionproverka-blip/rodik-kholin/commit/7e5a4579c4365b2b47bcef9c04c058330265032b). Архив не меняется при обновлении сайта.

## Как обновить подборку

Тексты, ссылки, статистика и описания работ хранятся в `portfolio.mjs`. Этот файл можно редактировать прямо на GitHub. После сохранения в ветке `main` [GitHub Actions](https://github.com/rodionproverka-blip/rodik-kholin/actions/workflows/portfolio.yml) автоматически создаёт страницу и публикует её в GitHub Pages.

## Как добавить видео на компьютере

Для локальной сборки нужны Node.js и ffprobe из комплекта FFmpeg.

1. Положите видео H.264/AAC в `docs/media/`, а его постер в `docs/posters/`. Сохраните одинаковые пропорции. Для публикации через GitHub выбирайте файлы меньше 100 МиБ.
2. Добавьте запись в нужный массив — `yume.films`, `freelance.films` или `motion.films`. Первая работа в YumeGram отображается крупнее остальных. Для YouTube в `archive.films` укажите идентификатор, начальную секунду и официальное превью.
3. Выполните `node build.mjs` в папке проекта. Скрипт считывает размеры и длительность из MP4 и создаёт страницу `docs/index.html`. У работ с отсутствующим видео или постером плеер пропускается. Поле `published: false` позволяет убрать готовую работу из подборки.
4. Для локального просмотра запустите `npx --yes http-server docs -a 127.0.0.1 -p 4765 -c-1` и откройте [localhost](http://127.0.0.1:4765/).
5. После проверки сохраните изменения в репозитории. Дождитесь статуса Success на вкладке Actions.

```sh
git add portfolio.mjs docs
git commit -m "Обновить подборку работ"
git push origin main
```

### Пример записи

```js
{
  title: "Название",
  kind: "Формат",
  role: "Монтаж",
  task: "Задача ролика",
  video: "media/film.mp4",
  poster: "posters/film.jpg"
}
```

Кадр для обложки можно получить из своего ролика с помощью FFmpeg. В примере выбран кадр на третьей секунде.

```sh
ffmpeg -ss 3 -i docs/media/film.mp4 -frames:v 1 -q:v 2 docs/posters/film.jpg
```

## Публикация

Для показа сайта достаточно содержимого `docs/`. Пути к медиа относительные. При переносе на другой домен обновите `site.url` и пересоберите страницу. Социальная обложка хранится в `docs/posters/social.jpg`. У шрифтов Anton и Onest в `docs/fonts/` сохранены лицензии.

Счётчики зафиксированы при публикации и обновляются в файле данных. Источники для сверки — [Help iPhone, динамик](https://www.youtube.com/watch?v=FyMoXjbJg0U&t=43s), [Help iPhone, влагозащита](https://www.youtube.com/watch?v=CdtB5euLnl8&t=60s) и [YumeGram, истории коллекционеров](https://www.instagram.com/p/DgaI7Kut8Gu/). Суммарный результат и продажи приведены по данным автора портфолио.
