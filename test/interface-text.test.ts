import { expect, it } from "vitest";
import { analyzeJavaScript } from "../src/analyzer.js";
import { projects } from "../src/projects/index.js";

it("extracts text and accessible labels from HTML templates without including code", () => {
  const report = analyzeJavaScript([
    `
    const html = \`<div class="page header"><span>Топ</span><button aria-label="Поиск">Открыть \${item}</button>
      <input placeholder="Имя пользователя" title="Введите имя">
      <svg><title>Служебное название</title></svg><style>body { font: bold 14px Arial }</style></div>\`;
    const selector = '#guide ytd-guide-entry-renderer a#endpoint[title="';
    const extra = ", ytd-watch-metadata #title yt-formatted-string";
    document.querySelector("main article");
    node.className = "title style-scope";
    const source = \`#version 300 es
      uniform vec4 wells[\${count}]; out vec4 color;
      void main() { gl_Position = vec4(0.0); }\`;
    const time = "1 месяц назад";
    const layout = "йцукенгшщзхъфывапролджэячсмитьбюё";
    const label = "Показать ещё";
  `,
  ]);
  expect(report.userVisibleStrings).toEqual(
    [
      "Топ",
      "Поиск",
      "Открыть",
      "Имя пользователя",
      "Введите имя",
      "Показать ещё",
    ].sort((a, b) => a.localeCompare(b, "ru")),
  );
});

it("only filters embedded video content for the selected project", () => {
  const source = [
    `
    window.neFresh = { "videos": { clip: {
      title: "Заголовок ролика", by: ["Автор видео"], views: { text:"150 просмотров" },
      description: \`Описание видео \${id}\`, url: "/api/video"
    } },
      "watch": {
        exact: "154 571 просмотр • 2 апр. 2026 г.",
        likes: { label: 'поставить отметку "Нравится" (это видео понравилось 179 464 пользователям)' }
      },
      trailer: { title: "ЗАЧЕМ НАМ НОВЫЙ ЦИФРОВОЙ ЦИРК?!", views: "18 609 просмотров" },
      header: { subscribers: { text: "650 тыс. подписчиков" }, count: { text: "457 видео" } },
      places: { "Лучшие ролики": {} },
      title: "Главная страница"
    };
    const clips = [{title: "Название из подборки", seconds: 1421, "views": "104 тыс."}];
    const ui = [{ videos: { title: "Мои видео" }, watch: { label: "Смотреть позже" } }];
  `,
  ];
  const report = analyzeJavaScript(
    source,
    undefined,
    projects.get("neyoutube")?.isContent,
  );
  expect(report.userVisibleStrings).toEqual([
    "Главная страница",
    "Мои видео",
    "Смотреть позже",
  ]);
  expect(report.endpoints).toContain("/api/video");
  expect(
    analyzeJavaScript(source, undefined, projects.get("itd")?.isContent)
      .userVisibleStrings,
  ).toContain("Заголовок ролика");
});
