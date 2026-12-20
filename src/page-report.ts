type Labels = Record<string, string[]>;

export function pageReport(current: Labels, previous?: Labels) {
  const values = Object.values(current);
  const shared = new Set(
    values.length > 1
      ? values[0]?.filter((label) =>
          values.every((labels) => labels.includes(label)),
        )
      : [],
  );
  const entries: { url: string; detail: string }[] = [];
  const added: typeof entries = [];
  const pages: string[] = [];
  for (const [url, labels] of Object.entries(current)) {
    const old = previous?.[url];
    const specific = labels.filter((label) => !shared.has(label));
    if (specific.length) pages.push(`- ${url} · ${specific.join(", ")}`);
    const diff = (old ? labels : specific)
      .filter((label) => !old?.includes(label))
      .map((label) => "+" + label);
    for (const label of old ?? [])
      if (!labels.includes(label)) diff.push("−" + label);
    if (diff.length) entries.push({ url, detail: diff.join(", ") });
    else if (!old && previous) added.push({ url, detail: "новая страница" });
  }
  entries.push(...added);
  for (const url of Object.keys(previous ?? {})) {
    if (!current[url]) entries.push({ url, detail: "больше нет в списке" });
  }
  return {
    entries,
    changes: entries.length
      ? "## Изменения на страницах\n\n" +
        entries.map(({ url, detail }) => `- ${url} · ${detail}`).join("\n")
      : "",
    list: [
      "# Страницы с отдельными метками",
      "",
      ...pages,
      "",
      "## Все проверенные страницы",
      "",
      ...Object.keys(current).map((url) => "- " + url),
      "",
    ].join("\n"),
  };
}
