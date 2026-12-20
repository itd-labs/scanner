# ИТД · История обновлений

Сканер отслеживает изменения на сайте ИТД и в связанных проектах. По снимкам можно узнать, когда в коде появилась новая страница, поменялся текст кнопки или на канале добавился сценарий события.

**[Последний релиз ИТД](https://github.com/itd-labs/scanner/releases/latest)** · [Все релизы](https://github.com/itd-labs/scanner/releases) · [Запуски сканера](https://github.com/itd-labs/scanner/actions)

## Снимки сайтов

| Сайт                                 | Последний отчёт                                                                                                                                                                                     | Ветка                                                                                          | История                                                                     |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [ИТД](https://xn--d1ah4a.com/)       | [Сводка](https://github.com/itd-labs/scanner/blob/snapshots/snapshot/reports/summary.md)                                                                                                            | [`snapshots`](https://github.com/itd-labs/scanner/tree/snapshots/snapshot)                     | [Коммиты](https://github.com/itd-labs/scanner/commits/snapshots/)           |
| [YATZ](https://yatz.ru/)             | [Сводка](https://github.com/itd-labs/scanner/blob/snapshots-yatz/snapshot/reports/summary.md)                                                                                                       | [`snapshots-yatz`](https://github.com/itd-labs/scanner/tree/snapshots-yatz/snapshot)           | [Коммиты](https://github.com/itd-labs/scanner/commits/snapshots-yatz/)      |
| [Netwitch](https://www.netwitch.tv/) | [Сводка](https://github.com/itd-labs/scanner/blob/snapshots-netwitch/snapshot/reports/summary.md) · [Каналы](https://github.com/itd-labs/scanner/blob/snapshots-netwitch/snapshot/reports/pages.md) | [`snapshots-netwitch`](https://github.com/itd-labs/scanner/tree/snapshots-netwitch/snapshot)   | [Коммиты](https://github.com/itd-labs/scanner/commits/snapshots-netwitch/)  |
| [NeYouTube](https://neyoutube.com/)  | [Сводка](https://github.com/itd-labs/scanner/blob/snapshots-neyoutube/snapshot/reports/summary.md)                                                                                                  | [`snapshots-neyoutube`](https://github.com/itd-labs/scanner/tree/snapshots-neyoutube/snapshot) | [Коммиты](https://github.com/itd-labs/scanner/commits/snapshots-neyoutube/) |

ИТД проверяется каждые два часа, остальные сайты — каждые шесть. Ветка и отчёт появятся после первой успешной проверки.

<details>
<summary><strong>Как читать снимок</strong></summary>

Откройте **сводку**, чтобы увидеть изменения с прошлой проверки. Для Netwitch в списке **каналов** отдельно отмечены страницы с особыми метками и сценариями.

Чтобы посмотреть правки в коде, выберите **Коммиты** и откройте нужную дату. В `source/` сканер приводит код к единому виду, чтобы при сравнении меньше мешали изменившиеся имена и хеши. В `raw/` лежат оригинальные файлы сайта.

Новая строка или страница в сборке ещё не означает, что функция уже доступна пользователям.

</details>

<details>
<summary><strong>Запустить локально</strong></summary>

Понадобятся Node.js 22.18+ и Git.

```bash
npm ci
npm run scan
```

По умолчанию сканер сохраняет ИТД в `snapshot/`. Для другого сайта укажите его ID, например `npm run scan -- --site netwitch`.

[Настройка сайтов, запуск и разработка](docs/development.md)

</details>
