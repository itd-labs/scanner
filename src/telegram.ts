import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";

import { pageReport } from "./page-report.js";
import type { SnapshotManifest } from "./types.js";

function escape(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function short(value: string) {
  const text = value.replace(/\s+/gu, " ").trim();
  return escape(
    text.length <= 95 ? text : text.slice(0, 94).toWellFormed().trimEnd() + "…",
  );
}

function link(url: string, label: string) {
  return `<a href="${escape(url)}">${escape(label)}</a>`;
}

function difference(current: string[], previous: string[]) {
  const old = new Set(previous);
  return current.filter((value) => !old.has(value));
}

export function formatMessage(
  current: SnapshotManifest,
  previous: SnapshotManifest | undefined,
  repo: string,
  commit: string,
  name: string,
) {
  const site = new URL(current.target);
  const title = previous ? "🔔 Обновление на" : "📌 Первый снимок сайта";
  const blocks = [`<b>${title} ${link(site.href, name)}</b>`];
  const reports = `${repo}/blob/${commit}/snapshot/reports`;
  const links = [link(reports + "/summary.md", "Полный отчёт")];
  if (current.pageLabels)
    links.push(link(reports + "/pages.md", "Все страницы"));
  links.push(link(`${repo}/commit/${commit}`, "Изменения в Git"));

  function section(title: string, lines: string[], limit: number) {
    if (!lines.length) return;
    const visible = lines.slice(0, limit);
    if (lines.length > limit)
      visible.push(`<i>Ещё ${lines.length - limit} в отчёте</i>`);
    blocks.push(`<b>${title}</b>\n${visible.join("\n")}`);
  }
  if (current.pageLabels) {
    const { entries } = pageReport(current.pageLabels, previous?.pageLabels);
    section(
      previous ? "Что изменилось на страницах" : "Страницы с особыми метками",
      entries.map(({ url, detail }) => {
        const page = new URL(url);
        const label = page.pathname.slice(1) + page.search || page.hostname;
        const name =
          page.origin === site.origin && url.length <= 180
            ? link(url, label)
            : short(label);
        return `• ${name}  ·  ${short(detail)}`;
      }),
      6,
    );
  }
  if (previous) {
    const now = current.analysis;
    const old = previous.analysis;
    const added = difference(now.userVisibleStrings, old.userVisibleStrings);
    const removed = difference(old.userVisibleStrings, now.userVisibleStrings);
    section(
      "Тексты интерфейса",
      [
        ...added.map((value) => `+ «${short(value)}»`),
        ...removed.map((value) => `− «${short(value)}»`),
      ],
      4,
    );
    section(
      "Маршруты",
      [
        ...difference(now.routes, old.routes).map(
          (value) => `+ <code>${short(value)}</code>`,
        ),
        ...difference(old.routes, now.routes).map(
          (value) => `− <code>${short(value)}</code>`,
        ),
      ],
      3,
    );
    const technical = [];
    for (const [key, label] of [
      ["endpoints", "HTTP"],
      ["webSockets", "WebSocket"],
      ["storageKeys", "Ключи хранилища"],
    ] as const) {
      const plus = difference(now[key], old[key]).length;
      const minus = difference(old[key], now[key]).length;
      if (plus || minus)
        technical.push(
          `${label}  ${[plus && "＋" + plus, minus && "−" + minus].filter(Boolean).join("  ")}`,
        );
    }
    if (technical.length) blocks.push(technical.join("\n"));
    const before = new Map(previous.resources.map((r) => [r.logicalPath, r]));
    const kinds = new Set<string>();
    let created = 0,
      updated = 0;
    for (const resource of current.resources) {
      const oldFile = before.get(resource.logicalPath);
      if (!oldFile) created++;
      else if (oldFile.sha256 !== resource.sha256) updated++;
      if (oldFile?.sha256 !== resource.sha256) kinds.add(resource.kind);
      before.delete(resource.logicalPath);
    }
    for (const file of before.values()) kinds.add(file.kind);
    if (blocks.length === 1 && kinds.size) {
      const names = {
        html: "разметку страниц",
        css: "стили",
        javascript: "скрипты",
        image: "изображения",
        video: "видео",
        audio: "звуки",
        font: "шрифты",
        json: "данные JSON",
        other: "прочие файлы",
      };
      const parts = Object.entries(names)
        .filter(([kind]) => kinds.has(kind))
        .map(([, name]) => name);
      blocks.push(`Обновили ${new Intl.ListFormat("ru").format(parts)}.`);
    }
    const stats = [
      created && `добавлено ${created}`,
      updated && `изменено ${updated}`,
      before.size && `удалено ${before.size}`,
    ].filter(Boolean);
    if (stats.length) blocks.push(`<b>Файлы</b> · ${stats.join(", ")}`);
    else if (blocks.length === 1)
      blocks.push("Снимок обновлён. Содержимое файлов прежнее.");
  } else {
    blocks.push(
      `Сохранено файлов — ${current.resources.length}. Следующие обновления сравним с этим снимком.`,
    );
  }

  const footer = links.join("  ·  ");
  while (
    blocks.join("\n\n").length + footer.length + 2 > 4096 &&
    blocks.length > 1
  )
    blocks.pop();
  return [...blocks, footer].join("\n\n");
}

async function notify() {
  const {
    TELEGRAM_TOKEN,
    TELEGRAM_CHAT_ID,
    GITHUB_SERVER_URL,
    GITHUB_REPOSITORY,
    SNAPSHOT_COMMIT,
    SITE_NAME,
  } = process.env;
  if (!TELEGRAM_TOKEN || !TELEGRAM_CHAT_ID) return;
  if (
    !SNAPSHOT_COMMIT ||
    !GITHUB_SERVER_URL ||
    !GITHUB_REPOSITORY ||
    !SITE_NAME
  )
    throw new Error("Missing GitHub snapshot metadata");

  const current: SnapshotManifest = JSON.parse(
    await readFile("../snapshot-state/snapshot/manifest.json", "utf8"),
  );
  const previous: SnapshotManifest | undefined = existsSync(
    "previous-manifest.json",
  )
    ? JSON.parse(await readFile("previous-manifest.json", "utf8"))
    : undefined;
  const repo = `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}`;
  const response = await fetch(
    `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: formatMessage(
          current,
          previous,
          repo,
          SNAPSHOT_COMMIT,
          SITE_NAME,
        ),
        parse_mode: "HTML",
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(15000),
    },
  );
  if (!response.ok) throw new Error("Telegram rejected the message");
}

if (import.meta.main) {
  notify().catch(() => {
    // Network errors may include the bot token in the URL.
    console.error(
      "::warning::Telegram notification failed. Check bot credentials and channel permissions.",
    );
    process.exitCode = 1;
  });
}
