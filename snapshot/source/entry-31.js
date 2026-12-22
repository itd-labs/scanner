const local_62faa018 =
  location.hostname.includes("twitch") || location.hostname === "localhost"
    ? "twitch"
    : "youtube";
document.documentElement.dataset.neSite = local_62faa018;
let local_657db3b7;
let local_657db3b7_2;
function fn_02908f21(arg) {
  if (!local_657db3b7) {
    local_657db3b7 = document.createElement("div");
    local_657db3b7.className = "ne-snackbar";
    local_657db3b7.setAttribute("role", "status");
    document.body.append(local_657db3b7);
  }
  local_657db3b7.textContent = arg;
  requestAnimationFrame(() => local_657db3b7?.setAttribute("data-open", ""));
  clearTimeout(local_657db3b7_2);
  local_657db3b7_2 = setTimeout(
    () => local_657db3b7?.removeAttribute("data-open"),
    4000,
  );
}
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
function fn_26b0fc0b(arg, arg_2) {
  let local = URL.createObjectURL(
    new Blob(
      [
        `
const encoder = new TextEncoder();
const zeroBits = (bytes) => {
  let count = 0;
  for (const byte of bytes) {
    if (byte) return count + Math.clz32(byte) - 24;
    count += 8;
  }
  return count;
};
onmessage = async ({ data: { challenge, bits } }) => {
  for (let base = 0; ; base += 256) {
    const batch = [];
    for (let i = base; i < base + 256; i++) {
      const nonce = i.toString(36);
      batch.push(crypto.subtle.digest("SHA-256", encoder.encode(challenge + ":" + nonce)).then((digest) => [nonce, digest]));
    }
    for (const [nonce, digest] of await Promise.all(batch)) {
      if (zeroBits(new Uint8Array(digest)) >= bits) return postMessage(nonce);
    }
  }
};`,
      ],
      {
        type: "text/javascript",
      },
    ),
  );
  let local_2 = new Worker(local);
  return new Promise((arg, arg_2) => {
    local_2.onmessage = ({ data: arg }) => arg(String(arg));
    local_2.onerror = () => arg_2(Error("proof of work failed"));
    local_2.postMessage({
      challenge: arg,
      bits: arg_2,
    });
  }).finally(() => {
    local_2.terminate();
    URL.revokeObjectURL(local);
  });
}
const local_d5be3a2b = {
  channels: [
    {
      handle: "MrBeast",
      name: "MrBeast",
      subscribers: "528 млн подписчиков",
      verified: true,
    },
    {
      handle: "ExileShow",
      name: "ExileShow",
      subscribers: "6,69 млн подписчиков",
      verified: true,
    },
    {
      handle: "TheBrianMaps",
      name: "TheBrianMaps",
      subscribers: "18,4 млн подписчиков",
      verified: true,
    },
    {
      handle: "DANKAR",
      name: "Данкар",
      subscribers: "8,29 млн подписчиков",
      verified: true,
    },
    {
      handle: "sndk",
      name: "sndk",
      subscribers: "8,11 млн подписчиков",
      verified: true,
    },
    {
      handle: "pognalishow",
      name: "Дима Масленников",
      subscribers: "20 млн подписчиков",
      verified: true,
    },
    {
      handle: "EGORIK.SHKRED",
      name: "ЕГОР ШКРЕД",
      subscribers: "13 млн подписчиков",
      verified: true,
    },
    {
      handle: "plohoyparen11",
      name: "PLOHOY PAREN",
      subscribers: "103 тыс. подписчиков",
      verified: true,
    },
    {
      handle: "YouTube",
      name: "YouTube",
      subscribers: "46,8 млн подписчиков",
      verified: true,
    },
    {
      handle: "Rikani",
      name: "RIKANI",
      subscribers: "630 тыс. подписчиков",
      verified: true,
    },
    {
      handle: "AnimationPhoenix",
      name: "Студия Феникс",
      subscribers: "2,35 млн подписчиков",
      verified: true,
    },
    {
      handle: "shurikisharik",
      name: "Шурик и Шарик",
      subscribers: "30,3 тыс. подписчиков",
      verified: false,
    },
    {
      handle: "DTV_Animation",
      name: "DTV Animation",
      subscribers: "649 тыс. подписчиков",
      verified: true,
    },
  ],
  videos: [
    {
      id: "6C-xmYnZ_Rc",
      title: "Объедь Весь Мир На Lamborghini, Забери Её",
      seconds: 2980,
      views: "52 млн",
      age: "1 дн. назад",
      channel: "MrBeast",
    },
    {
      id: "q6fgVVmdpgY",
      title: "Я Воссоздал Голодные Игры В Реальной Жизни",
      seconds: 2038,
      views: "110 млн",
      age: "2 нед. назад",
      channel: "MrBeast",
    },
    {
      id: "_c2e1NcI3Sc",
      title: "Победи Холанда, Выиграй $1,000,000",
      seconds: 1348,
      views: "107 млн",
      age: "4 нед. назад",
      channel: "MrBeast",
    },
    {
      id: "RE3_PGwDwhw",
      title: "Похудейте Вместе На 70 Кг, Выиграйте $250,000",
      seconds: 2597,
      views: "206 млн",
      age: "1 мес. назад",
      channel: "MrBeast",
    },
    {
      id: "plN7JMbadRg",
      title: "Съешь Всё В Продуктовом Магазине, Выиграй $1,000,000",
      seconds: 3479,
      views: "367 млн",
      age: "1 мес. назад",
      channel: "MrBeast",
    },
    {
      id: "v9QtM6qnG50",
      title: "Я Построил Город, Чтобы Спасти Детей От Детского Труда",
      seconds: 1143,
      views: "131 млн",
      age: "2 мес. назад",
      channel: "MrBeast",
    },
    {
      id: "0e3GPea1Tyg",
      title: "Игра в Кальмара в Реальной Жизни на $456,000!",
      seconds: 1542,
      views: "989 млн",
      age: "5 л. назад",
      channel: "MrBeast",
    },
    {
      id: "1WEAJ-DFkHE",
      title: "Билет на Самолет за $1 vs $500,000!",
      seconds: 631,
      views: "620 млн",
      age: "3 г. назад",
      channel: "MrBeast",
    },
    {
      id: "KrLj6nc516A",
      title: "Машина за $1 Vs $100,000,000",
      seconds: 937,
      views: "593 млн",
      age: "3 г. назад",
      channel: "MrBeast",
    },
    {
      id: "48h57PspBec",
      title: "Яхта за $1 vs $1,000,000,000",
      seconds: 887,
      views: "588 млн",
      age: "3 г. назад",
      channel: "MrBeast",
    },
    {
      id: "zxYjTTXc-J8",
      title: "Кто последний выйдет из круга, получит $500,000",
      seconds: 1064,
      views: "567 млн",
      age: "5 л. назад",
      channel: "MrBeast",
    },
    {
      id: "tnTPaLOaHz8",
      title: "$10,000 За Каждый День Пережитый в Продуктовом",
      seconds: 1182,
      views: "557 млн",
      age: "2 г. назад",
      channel: "MrBeast",
    },
    {
      id: "UTG-tTZ8-1o",
      title:
        "Мафия в Реальной Жизни! Найди Предателя (Сатир, Коваль, Парадеич, Кореш, Генсуха, Сабина)",
      seconds: 5915,
      views: "10 млн",
      age: "7 дн. назад",
      channel: "ExileShow",
    },
    {
      id: "HdPxmg_Xds4",
      title: "Угадай Мем - Получи Деньги! Я Собрал Все Легендарные Мемы!",
      seconds: 5150,
      views: "15 млн",
      age: "1 мес. назад",
      channel: "ExileShow",
    },
    {
      id: "U3ruAbbbvj4",
      title:
        "Угадай Настоящего Музыканта! Взрослые Угадывают MADK1D (Сатир, Янчик, Эмир, Сабина, Кокошка, Карен)",
      seconds: 8134,
      views: "21 млн",
      age: "1 мес. назад",
      channel: "ExileShow",
    },
    {
      id: "e4xjMogUUrU",
      title:
        "Кто Лучше Сделает Блюдо МИШЛЕН Для ЗНАМЕНИТОСТЕЙ - Получит 500.000 !",
      seconds: 7593,
      views: "9,9 млн",
      age: "2 мес. назад",
      channel: "ExileShow",
    },
    {
      id: "YqMRXdZBD_I",
      title: "Прятки В Огромном Парке Аттракционов !",
      seconds: 6664,
      views: "11 млн",
      age: "2 мес. назад",
      channel: "ExileShow",
    },
    {
      id: "JE1IHuxL08Y",
      title:
        "Кто Больше Встретит Знаменитостей в США! (Бустер, Парадеич, Сатир, Кокошка, Кореш)",
      seconds: 8884,
      views: "10 млн",
      age: "3 мес. назад",
      channel: "ExileShow",
    },
    {
      id: "x6bA2BLaf10",
      title: "ПРЯТКИ в ОГРОМНОМ Особняке за Миллионы Денег!",
      seconds: 3586,
      views: "9,8 млн",
      age: "3 г. назад",
      channel: "ExileShow",
    },
    {
      id: "Fdtbk9zKF4Y",
      title: "ПРЯТКИ В АКВАПАРКЕ!",
      seconds: 4737,
      views: "10 млн",
      age: "4 г. назад",
      channel: "ExileShow",
    },
    {
      id: "y6XCA5Ak2Iw",
      title: "ПРЯТКИ НА ОГРОМНОМ КОРАБЛЕ СО СТРИМЕРАМИ!",
      seconds: 2668,
      views: "4,7 млн",
      age: "4 г. назад",
      channel: "ExileShow",
    },
    {
      id: "YAM1HR7lWbg",
      title: "ПРЯТКИ В ДОМЕ С ПРИВИДЕНИЯМИ!",
      seconds: 2549,
      views: "5,7 млн",
      age: "4 г. назад",
      channel: "ExileShow",
    },
    {
      id: "lksm74knEP0",
      title:
        "ПРЯТКИ В АКВАПАРКЕ! 24 ЧАСА В ЗАКРЫТОМ АКВАПАРКЕ! (часов 5 там были на самом деле)",
      seconds: 2164,
      views: "8,2 млн",
      age: "4 г. назад",
      channel: "ExileShow",
    },
    {
      id: "hD1sGI2LsEQ",
      title:
        "ПРЯТКИ В ОГРОМНОМ КРЫТОМ ПАРКЕ АТТРАКЦИОНОВ СО СТРИМЕРАМИ! Остров мечты",
      seconds: 2779,
      views: "7,4 млн",
      age: "5 л. назад",
      channel: "ExileShow",
    },
    {
      id: "_nv9i2VIjDw",
      title:
        "Проверка Лайфхаков, Экспериментов из Тик Ток, ну и не только... Кореш, Парадеич, ФрамеТамер",
      seconds: 3656,
      views: "7,5 млн",
      age: "3 г. назад",
      channel: "ExileShow",
    },
    {
      id: "nY-4bxMl-4k",
      title:
        "ПРОВЕРКА ЛАЙФХАКОВ И МИФОВ! РАЗРУШИТЕЛИ ЛЕГЕНД! Клей момент реально держит? (feat. Кореш, Парадеич)",
      seconds: 2967,
      views: "7,8 млн",
      age: "4 г. назад",
      channel: "ExileShow",
    },
    {
      id: "o5m_jYXUxm8",
      title: "ПРОВЕРКА ГЛУПЫХ ЛАЙФХАКОВ! МОЖНО ЛИ ПЛАВАТЬ НА АРБУЗАХ?",
      seconds: 2783,
      views: "6,5 млн",
      age: "4 г. назад",
      channel: "ExileShow",
    },
    {
      id: "BsI5y59IZKc",
      title:
        "ПРОВЕРКА ЛАЙФХАКОВ! БРАСЛЕТ, ДАЮЩИЙ СИЛУ! (feat. Кореш, Парадеич, ФрамеТамер)",
      seconds: 2110,
      views: "5,9 млн",
      age: "4 г. назад",
      channel: "ExileShow",
    },
    {
      id: "yPTjpMaFzmA",
      title:
        "БЕЗУМНЫЙ ЛАЙФХАК С ЭЛЕКТРИЧЕСТВОМ ИЗ ТИК ТОК! ПРОВЕРКА ЛАЙФХАКОВ! (Кореш, Парадеич, Андрей Из Уфы)",
      seconds: 2660,
      views: "5,8 млн",
      age: "4 г. назад",
      channel: "ExileShow",
    },
    {
      id: "eNaiiLY9FVU",
      title:
        "БЕЗУМНЫЙ ЛАЙФХАК ДЛЯ ПОХУДЕНИЯ ИЗ ТИК ТОК! ПРОВЕРКА ЛАЙФХАКОВ (feat. Кореш, Парадеич)",
      seconds: 2263,
      views: "4,6 млн",
      age: "5 л. назад",
      channel: "ExileShow",
    },
    {
      id: "qkhb2i1JWUw",
      title: "На этой заправке происходит что-то ЖУТКОЕ... | Gas Station Case",
      seconds: 4857,
      views: "2,9 млн",
      age: "2 дн. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "CNaBg3vMVp4",
      title: "Я нашёл РЕЦЕПТ, который лучше не готовить одному..",
      seconds: 1738,
      views: "4,4 млн",
      age: "3 нед. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "T9qG5qdci_E",
      title: "Я ПЕРЕЕЗЖАЮ! (в этот раз всё серьёзно)",
      seconds: 1692,
      views: "5,2 млн",
      age: "1 мес. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "M8SJwgsdGTQ",
      title: "В этой фотостудии ОЧЕНЬ СТРАННЫЕ КЛИЕНТЫ | Photomaly",
      seconds: 3323,
      views: "6 млн",
      age: "2 мес. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "ekzhFl6LmBo",
      title: "Я отдал СВОЙ РОЛИК 3 монтажёрам..",
      seconds: 1975,
      views: "7,1 млн",
      age: "2 мес. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "dPhP61TR8QQ",
      title: "САМЫЕ МРАЧНЫЕ ТАЙНЫ ВИДЕОИГР",
      seconds: 3829,
      views: "5,4 млн",
      age: "3 мес. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "OR3FaAJE3t4",
      title: "ТАЙНЫ И ЗАГАДКИ ИНТЕРНЕТА 3",
      seconds: 3240,
      views: "6 млн",
      age: "1 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "DFsLOXoLfYU",
      title: "КАТАСТРОФЫ НА АТТРАКЦИОНАХ, О КОТОРЫХ ВЫ НЕ ЗНАЛИ (21 инцидент)",
      seconds: 2938,
      views: "7,6 млн",
      age: "1 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "OpFPz2UUu0o",
      title: "ТАЙНЫ И ЗАГАДКИ ИНТЕРНЕТА 2",
      seconds: 2497,
      views: "6,9 млн",
      age: "2 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "rMqswD_R43g",
      title: "САМЫЕ СТРАШНЫЕ КВЕСТЫ В МИРЕ - Айсберг",
      seconds: 2975,
      views: "8,6 млн",
      age: "2 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "9I0SMkKZ5P8",
      title: "ТАЙНЫ И ЗАГАДКИ ИНТЕРНЕТА",
      seconds: 3499,
      views: "12 млн",
      age: "3 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "WAGzYCY2uKU",
      title: "ТРОЙНОЕ ПУТЕШЕСТВИЕ В КИТАЙ, ГОНКОНГ и КОРЕЮ",
      seconds: 5841,
      views: "12 млн",
      age: "2 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "0lSeznekAKE",
      title: "СУМАСШЕДШИЙ ВЛОГ ИЗ ТАИЛАНДА",
      seconds: 3301,
      views: "17 млн",
      age: "3 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "Spv1x8pJ8Fo",
      title: "Один день из моей жизни..",
      seconds: 1486,
      views: "7,5 млн",
      age: "4 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "i3BMvrBw6Sk",
      title: "Я ПЕРЕЕЗЖАЮ (в очередной раз)",
      seconds: 1108,
      views: "5,1 млн",
      age: "4 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "TPJISyhts70",
      title: "Один день с моим САМЫМ ПЕРВЫМ телефоном *плохая идея*",
      seconds: 974,
      views: "6,8 млн",
      age: "4 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "qf4HSf43J1g",
      title: "ТРАНСФОРМАЦИЯ КОТА за 24 часа",
      seconds: 573,
      views: "6,3 млн",
      age: "4 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "3QPtbyMmr38",
      title:
        "Хотели начать новую жизнь.. а попали в СЕКТУ с Анастасиз | Fears to Fathom - Scratch Creek",
      seconds: 5152,
      views: "8,1 млн",
      age: "5 мес. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "KiqgzaXGvow",
      title: "За мной СЛЕДИЛИ по дороге домой.. | The Kidnap",
      seconds: 3733,
      views: "5,7 млн",
      age: "8 мес. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "vzh81A9IO4c",
      title: "ТАЙНА ПРОКЛЯТОГО ТВ-ШОУ РАСКРЫТА | Amanda The Adventurer 3",
      seconds: 6080,
      views: "4,1 млн",
      age: "11 мес. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "QmqVVDiO-_g",
      title: "Тебе 12, ты спускаешься в подъезд и видишь ЭТО.. | September 7",
      seconds: 1941,
      views: "4,6 млн",
      age: "1 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "Y1pir23aiD8",
      title: "Работаю в БАБЛ-тишной, но с этим местом ЯВНО что-то не так..",
      seconds: 3399,
      views: "8,2 млн",
      age: "1 г. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "0z75uzYUzKE",
      title: "АФЕРИСТЫ В СЕТЯХ *ПАРОДИЯ* | feat. Даня Кашин",
      seconds: 570,
      views: "23 млн",
      age: "8 л. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "pPC1otS-9DI",
      title: "ЗВАНЫЙ УЖИН *ПАРОДИЯ*",
      seconds: 455,
      views: "17 млн",
      age: "9 л. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "kHoG8hmAeOw",
      title: "СКУБИ-ДУ В РЕАЛЬНОЙ ЖИЗНИ!",
      seconds: 307,
      views: "13 млн",
      age: "9 л. назад",
      channel: "TheBrianMaps",
      off: true,
    },
    {
      id: "G038hFGEN3w",
      title: "БЕРЕМЕННА В 16 *ПАРОДИЯ*",
      seconds: 363,
      views: "22 млн",
      age: "9 л. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "0pjV1jdKPDA",
      title: "ДОРОГАЯ, МЫ УБИВАЕМ ДЕТЕЙ *ПАРОДИЯ*",
      seconds: 530,
      views: "22 млн",
      age: "10 л. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "8DZHtOFN9U4",
      title: "ЗАВИСИМ ОТ ЭКСПЕРИМЕНТОВ С КОКА-КОЛОЙ",
      seconds: 370,
      views: "15 млн",
      age: "10 л. назад",
      channel: "TheBrianMaps",
    },
    {
      id: "TDZ1dGpm00Y",
      title: "почему я пропадаю",
      seconds: 1607,
      views: "Данкар",
      age: "и DANKAR+",
      channel: "DANKAR",
    },
    {
      id: "R7h5VOKwjd4",
      title: "я вернулся в майнкрафт",
      seconds: 2914,
      views: "3 млн",
      age: "11 мес. назад",
      channel: "DANKAR",
    },
    {
      id: "cum1h1qa02o",
      title: "825 дней в зале",
      seconds: 3087,
      views: "4,5 млн",
      age: "1 г. назад",
      channel: "DANKAR",
    },
    {
      id: "yo2NPidxfvw",
      title: "меня не было 9 дней",
      seconds: 768,
      views: "4,8 млн",
      age: "2 г. назад",
      channel: "DANKAR",
    },
    {
      id: "qiJUm7zX99g",
      title: "меня не было еще год",
      seconds: 513,
      views: "4,6 млн",
      age: "2 г. назад",
      channel: "DANKAR",
    },
    {
      id: "hb7QAoASYzM",
      title: "меня не было год",
      seconds: 1190,
      views: "10 млн",
      age: "3 г. назад",
      channel: "DANKAR",
    },
    {
      id: "Y_mIqagslLI",
      title: "✅ ВПЕРВЫЕ ИГРАЮ В ГЕНШИН 😳 в майнкрафте",
      seconds: 1210,
      views: "4,4 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "fjG90ZqjcjE",
      title: "как я чуть не умер",
      seconds: 640,
      views: "6 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "6VM6LaUgTl8",
      title: "я не знаю что будет дальше",
      seconds: 77,
      views: "4,2 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "TjUafZohUJw",
      title: "✅ ИГРЫ С РЕКЛАМЫ 2",
      seconds: 810,
      views: "4,2 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "TCPSYKhfEWg",
      title: "✅ играю в *КЛОНЫ БАБЛ КВАС* 😎 это ужасно",
      seconds: 1023,
      views: "8,2 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "2TGQFX6mYpI",
      title: "✅ МЕНЯ ДОБАВИЛИ 😳 вернулся в *БАБЛ КВАС*",
      seconds: 702,
      views: "6,6 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "sk8U4RFJbXw",
      title: "✅ играю в *ИГРЫ С РЕКЛАМЫ*",
      seconds: 823,
      views: "4,2 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "1sd6emEzfUU",
      title: "✅ АКИНАТОР знает БАБЛ КВАС?",
      seconds: 622,
      views: "3,3 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "K3QzLZdvG8k",
      title: "✅ удаляю бабл квас",
      seconds: 727,
      views: "4,7 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "RLtZRuEsAiM",
      title: "😂💬 ТРОЛЛИНГ яндекс алисы *АЛФАВИТОМ*",
      seconds: 703,
      views: "7 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "R1juuVoE8MU",
      title: "✅ бабл квас 2 😨 (меня добавили)",
      seconds: 791,
      views: "5,2 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "OQ16dBjPFy0",
      title: "✅ играю в бабл квас",
      seconds: 754,
      views: "7,2 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "A8M8lP_puqU",
      title:
        "✅ ЧТО ЭТО ЗА *АНИМАТРОНИК* 😳 Five Nights At Freddy's Security Breach #3",
      seconds: 1649,
      views: "4,4 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "vdvUFW5EY34",
      title:
        "😂💦 смотрим тикток *НО* ВОДА во РТУ ✅ засмеялся проиграл TIKTOK реакция",
      seconds: 782,
      views: "8,8 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "4t0YoWlCVmY",
      title:
        "✅ ДВА *НОВЫХ* АНИМАТРОНИКА (я больше не хочу играть) 😰 Five Nights At Freddys 9 security breach #2",
      seconds: 1022,
      views: "5,4 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "bx81WGeYu7o",
      title: "✅ НОВЫЙ бравлер *ГРОМ*",
      seconds: 1069,
      views: "4,1 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "eg-CzJdU2Lk",
      title:
        "✅ не копайте под себя в майнкрафт 1.18 😢 НУБ в МАЙНКРАФТ *26 серия*",
      seconds: 1192,
      views: "6,3 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "gpaQkGlhgXM",
      title:
        "✅ впервые играю в ХОРОР 😳 Five Nights at Freddy’s 9 : Security Breach #1",
      seconds: 1926,
      views: "6,3 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "ap9UjVc2gpc",
      title: "✅ я живой",
      seconds: 893,
      views: "1,8 млн",
      age: "4 г. назад",
      channel: "DANKAR",
    },
    {
      id: "lmGBy8ImVfQ",
      title: "ИГРА В КАЛЬМАРА *с подписчиками* ✅",
      seconds: 947,
      views: "3,6 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "WQVW8MWHIko",
      title: "✅ прохожу тесты подписчиков",
      seconds: 801,
      views: "6,3 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "DTHbq9pvWKM",
      title: "✅ ПРОИГРАЛ = ЯЙЦО в БАШНЕ АДА Роблокс 😳",
      seconds: 671,
      views: "3 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "O3UJj6O9oCY",
      title: "✅ выпала НОВАЯ ЛЕГА *МЕГ* в бравл старс 😲 -7000р доната",
      seconds: 789,
      views: "3,4 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "9ZFFmMoE_Vk",
      title:
        "✅ нашел РЕДЧАЙШИЙ *ОСОБНЯК* (петр чуть не зд0х) 😭 НУБ В МАЙНКРАФТ 25 СЕРИЯ",
      seconds: 891,
      views: "3,6 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "a_aP1HEXtv0",
      title: "🎨 ПОДПИСЧИКИ выбирают мой *НОВЫЙ ЦВЕТ* волос 😲",
      seconds: 703,
      views: "1,3 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "ALwz51mhELY",
      title: "🔎 ищу себя в ГУГЛЕ",
      seconds: 977,
      views: "7,1 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "zh0Px0DuGo0",
      title:
        "😭 меня взломали в бравл старс (98.000р доната) ✅ + ВЫПАЛ БАЗЗ и ГРИФФ",
      seconds: 812,
      views: "4,7 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "t9EM2gC8pqQ",
      title: "✅ смотрю ТИКТОК но *ЗАСМЕЯЛСЯ - ПРОИГРАЛ* 😂",
      seconds: 1353,
      views: "8,3 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "FApVHDzQ9m4",
      title: "у меня опухоль (доброкачественная)",
      seconds: 364,
      views: "2,5 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "oyINiM11yVA",
      title:
        "✅ впервые за 6 месяцев попал в НОВЫЙ АД 😲 нуб в майнкрафте *24 серия*",
      seconds: 837,
      views: "3,1 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "I1p5KSAvkBo",
      title: "✅ учу ИВАНГАЯ играть в БРАВЛ СТАРС 👑 + битва ЯЩИКОВ",
      seconds: 917,
      views: "4,8 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "dUVvkubysQg",
      title: "4й переезд за год ✅ новая КВАРТИРА, новая КАМЕРА, новый ДАНКАР",
      seconds: 1290,
      views: "3,8 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "r5NaT0LlpBc",
      title: "✅ пропал *ПЕТР* в новом майнкрафте 😭 НОВЫЙ МАЙНКРАФТ *1 серия*",
      seconds: 933,
      views: "5,7 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "ysN-0H9tY5U",
      title:
        "✅ КУПИЛ ВСЕ в бравл старс 💰 (-18.000р), новый БРАВЛЕР, 210 ящиков",
      seconds: 1058,
      views: "4,8 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "izJTwcC2u50",
      title: "✅ в последний раз.",
      seconds: 1372,
      views: "3,1 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "xz8H1Bj_z2Q",
      title: "✅ амонг ас *с ПОДПИСЧИКАМИ* но мы команды 😲",
      seconds: 1470,
      views: "7 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "rikgl3ameY4",
      title:
        "✅ я вернулся в *ЯНДЕКС АЛИСУ* а она сделала это 😂 ТРОЛЛИНГ яндекс АЛИСЫ",
      seconds: 680,
      views: "5,6 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "OvKHF7LR2CY",
      title: "✅ амонг ас *НО* Цвета МЕНЯЮТСЯ 🔍😵 с @meels_play",
      seconds: 1284,
      views: "6,6 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "BJtgY5o0WbU",
      title: "✅ это конец - битва с драконом 😭 НУБ в МАЙНКРАФТ *22 серия*",
      seconds: 1340,
      views: "5,6 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "pddoum8UDqE",
      title: "✅ выпал *БАЙРОН* и *ЛУ* 😂 обнова Бравл Старс",
      seconds: 1295,
      views: "5,8 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "QJ9eXj14Kgo",
      title: "✅ амонг ас *С ПОДПИСЧИКАМИ* но я предатель",
      seconds: 907,
      views: "13 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "O2TzQu65NUQ",
      title: "✅ я переехал в другую страну",
      seconds: 932,
      views: "2,7 млн",
      age: "5 л. назад",
      channel: "DANKAR",
    },
    {
      id: "hc68GyxMYVs",
      title: "✅ 100 игроков в *ОДНОМ МАТЧЕ* АМОНГ АС 😲 (не обман)",
      seconds: 804,
      views: "6,9 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "Dp8UgUE_ojI",
      title: "✅ играю в *АМОНГ АС* с ПОДПИСЧИКАМИ!",
      seconds: 862,
      views: "11 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "dYjmQ6D1jzQ",
      title: "✅ выпала *АМБЕР* из ящика 😲 НОВАЯ ЛЕГА в БРАВЛ СТАРС",
      seconds: 656,
      views: "5,8 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "pYuPU5VJgVU",
      title: "✅ ВПЕРВЫЕ играю в *АМОНГ АС*",
      seconds: 748,
      views: "6 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "fhrZdeCkdxQ",
      title: "✅ я купил ТАЧКУ",
      seconds: 1326,
      views: "7,3 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "Cs-M8JwrqMY",
      title: "✅ выпала *КОЛЕТТ* БЕЗ ДОНАТА 😲в BRAWL STARS",
      seconds: 925,
      views: "7,3 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "IK7FMaXecps",
      title: "у меня проблемы..",
      seconds: 179,
      views: "1,6 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "ezFcngwJS18",
      title: "✅ смотрю ТИКТОК пока его не ЗАБЛОКИРОВАЛИ",
      seconds: 926,
      views: "7,3 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "1PkyAAM0j7g",
      title:
        "😤 прохожу *БАШНЮ АДА* в РОБЛОКС челлендж ✅ (паркур карты - трендец)",
      seconds: 650,
      views: "6,9 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "1TkNHc-0-RA",
      title: "😲 НАШЕЛ так много АЛМАЗОВ! ✅ нуб в МАЙНКРАФТ *21 серия*",
      seconds: 976,
      views: "14 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "pOAruMOpHxA",
      title: "✅ прошел тест НА ШКОЛЬНИКА",
      seconds: 676,
      views: "6,2 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "lLAH2YrnHLA",
      title:
        "✅ выигрываю *ЗА ВСЕХ БРАВЛЕРОВ* челлендж - 2 часть 👑 (38 из 38)",
      seconds: 1973,
      views: "8,4 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "_1edYGGEscs",
      title: "✅ я вернулся в *АКИНАТОР* 😂 он меня троллит (опять)",
      seconds: 611,
      views: "2,5 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "RafWF663rTQ",
      title:
        "😨 впервые за 9 ЛЕТ - нашел портал в *КРАЙ* ✅ НУБ В МАЙНКРАФТ *20 серия*",
      seconds: 1106,
      views: "7 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "VTuYTcbydr4",
      title: "это я 16 лет назад.. 😳 реакция на видео с детства",
      seconds: 858,
      views: "4,1 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "zxQnUWViphE",
      title: "😭 я потратил *80.500 рублей* на бравл старс ✅ (это дурка)",
      seconds: 1411,
      views: "4,9 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "i3jI6a166KQ",
      title:
        "😳 выпал *ВОЛЬТ* в бравл старс (-7000р) ✅ (меня скоро выгонят из дома.)",
      seconds: 916,
      views: "5,1 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "tjRV9tFGaOA",
      title:
        "😭 я вернулся в майнкрафт а *ПЕТРА НЕТ!*... ✅ НУБ в МАЙНКРАФТ *19 серия*",
      seconds: 1293,
      views: "6,6 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "pfXCwPOnEhE",
      title: "✅ я вернулся в *РОБЛОКС* спустя год...",
      seconds: 944,
      views: "7,3 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "rd7D1VDSOkg",
      title: "✅ выпал *ГЕЙЛ* и *НАНИ* в одном ВИДЕО 😜 БРАВЛ СТАРС",
      seconds: 882,
      views: "6,2 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "_Fp2gGb9maI",
      title: "✅ мой *НОВЫЙ* цвет волос... 😎 + реакции друзей и мамы",
      seconds: 687,
      views: "2 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "PD01yF99u18",
      title: "✅ яндекс АЛИСА *РИСУЕТ* ДАНКАРА 🎨 ТРОЛЛИНГ алисы",
      seconds: 764,
      views: "5,5 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "Z5avT_KycgA",
      title: "✅ я опять переехал... 😱",
      seconds: 1775,
      views: "6,6 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "tr35ZvvNZxE",
      title: "✅ задонатил 10.000р и выпал *СПРАУТ* 👽",
      seconds: 1099,
      views: "5,9 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "EQfPTtRtkb0",
      title: "Данкар вернулся 😎",
      seconds: 1143,
      views: "3,6 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "sk4MNHV2PW8",
      title: "у меня коронавирус? 😷 #STAYHOME",
      seconds: 467,
      views: "2,9 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "_uDMXroTnCQ",
      title: "✅ наконец-то я *ЭТО* сделал",
      seconds: 643,
      views: "6,8 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "JzgPruSR6tM",
      title: "смотрю тикток в полночь 😳 (это была ошибка..)",
      seconds: 743,
      views: "3,5 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "20YjWoI5h6w",
      title: "✅ задонатил 6000р на *ГАДЖЕТЫ* 🤑 в бравл старс",
      seconds: 735,
      views: "3,1 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "ls-Z3iJe_u4",
      title: "✅ прошел ТЕСТ НА *ДАНКАРА*",
      seconds: 653,
      views: "9,5 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "GTzs_BtwQZA",
      title: "✅ капец, мне выпала *ДЖЕКИ* 😳 НОВЫЙ БРАВЛЕР",
      seconds: 771,
      views: "5,4 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "0CNtkV4_IG8",
      title: "✅ что это за скелеты?😨 НУБ в МАЙНКРАФТ *18 серия*",
      seconds: 898,
      views: "3,8 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "EXuEECmmiVU",
      title: "Я болен.",
      seconds: 494,
      views: "1,6 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "c6-bnqDLkfk",
      title: "✅ да, это мое лицо и я доначу в бравл старс 😎",
      seconds: 700,
      views: "5,1 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "vWqnb9YV4PU",
      title: "✅ я набрал 1 000 000 подписчиков за 98 дней",
      seconds: 749,
      views: "975 тыс.",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "yAXhBnabSyc",
      title: "✅ КЕРМИТ теперь в *БРАВЛ СТАРС* 🐸",
      seconds: 646,
      views: "7,1 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "oIUEXLzBvRU",
      title: "✅ побеждаю за *ВСЕХ* бравлеров челлендж 😲 (2 ЧАСА ИГРАЮ)",
      seconds: 2090,
      views: "9,9 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "CvWKxekgcC0",
      title: "✅ реакция на ТИК ТОК 😂 (це трендец)",
      seconds: 593,
      views: "5,7 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "l41z7eTy_Pk",
      title: "✅ создал свой клуб в бравл старс 😎",
      seconds: 617,
      views: "2,6 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "K8Ni7VRxNqM",
      title: "✅ я опять задонатил 😭 (-2000р)",
      seconds: 802,
      views: "2,5 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "0DQ0vAuOJ0k",
      title: "✅ выпал *МИСТЕР ПИ* 😲 (я открыл 208 ящиков)",
      seconds: 649,
      views: "6,5 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "J9HaVGHhQro",
      title: "где данкар?",
      seconds: 81,
      views: "1,2 млн",
      age: "6 л. назад",
      channel: "DANKAR",
    },
    {
      id: "Rl3ME2-L9NI",
      title: "ВСЕ СОСУТ",
      seconds: 763,
      views: "3 млн",
      age: "9 дн. назад",
      channel: "sndk",
    },
    {
      id: "m-KON0NBBSc",
      title: "ХРОНИКИ ЭНЕРГОСОВ | Как весь мир подсел на энергетики",
      seconds: 789,
      views: "4,6 млн",
      age: "1 мес. назад",
      channel: "sndk",
    },
    {
      id: "56ixrGXIB2I",
      title: "100 лет ОБМАНА. История СНИКЕРСА",
      seconds: 810,
      views: "5,5 млн",
      age: "1 мес. назад",
      channel: "sndk",
    },
    {
      id: "XpF180RvFeU",
      title: "Мы нашли на помойке НЕЗНАЙКУ и потерянные мультфильмы",
      seconds: 1026,
      views: "1,3 млн",
      age: "3 мес. назад",
      channel: "sndk",
    },
    {
      id: "J51C4MmNujY",
      title: "ЦИРКОВОЙ ПЕРЕДОЗ | Кривые игры по Удивительному цифровому цирку",
      seconds: 623,
      views: "1 млн",
      age: "5 мес. назад",
      channel: "sndk",
    },
    {
      id: "z2TKCw-o_ds",
      title: "Иран сделал ЭТО из Губки Боба",
      seconds: 727,
      views: "1,1 млн",
      age: "5 мес. назад",
      channel: "sndk",
    },
    {
      id: "xEoe7_fzF7E",
      title:
        "1990 ГОД | Деньги в банках колы, Макдоналдс в СССР, Супер Нинтендо в Японии | Попкульт",
      seconds: 6856,
      views: "2,7 млн",
      age: "2 г. назад",
      channel: "sndk",
    },
    {
      id: "z90msWlBmKc",
      title:
        "1991 ГОД | Первые мульты Nickelodeon, Санта-Барбара в Москве, рождение Соника | ПОПКУЛЬТ",
      seconds: 5184,
      views: "1,7 млн",
      age: "2 г. назад",
      channel: "sndk",
    },
    {
      id: "2GHd9bD-2PI",
      title: "1992 год | Попкульт",
      seconds: 4680,
      views: "1 млн",
      age: "2 г. назад",
      channel: "sndk",
    },
    {
      id: "nMo4UoydxME",
      title: "1993 год | Попкульт",
      seconds: 5734,
      views: "1 млн",
      age: "2 г. назад",
      channel: "sndk",
    },
    {
      id: "aQ0FwzLbWTc",
      title: "1994 год | Попкульт",
      seconds: 4705,
      views: "1,1 млн",
      age: "1 г. назад",
      channel: "sndk",
    },
    {
      id: "AnBPdsUugRo",
      title: "1995 год | Попкульт",
      seconds: 5662,
      views: "1,3 млн",
      age: "1 г. назад",
      channel: "sndk",
    },
    {
      id: "55YbCM3qQhU",
      title: "Зачем сценарий «Короля Льва» несколько раз переписывали",
      seconds: 982,
      views: "3,1 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "u2FPyn9yo_0",
      title: "АЛАДДИН, КОТОРОГО МЫ ПОТЕРЯЛИ",
      seconds: 957,
      views: "3,9 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "gle0KPpIQwc",
      title: "Дисней не воровал «Короля льва» у японцев | Белый лев Кимба",
      seconds: 1366,
      views: "3,1 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "sD-_MylNvXM",
      title:
        "Во Вьетнаме тоже есть «Ну, Погоди» | Разбор вьетнамского мультфильма про Зайца и Волка",
      seconds: 1118,
      views: "4,8 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "O0k3xddWvBg",
      title:
        "ТАЙНЫ ПОТЕРЯННЫХ МУЛЬТФИЛЬМОВ | Cheetos, Gorillaz, POGman, Sailor Moon, TATU",
      seconds: 840,
      views: "3,4 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "1-0xWsqezL4",
      title: 'ЗАБЫТОЕ ПРОДОЛЖЕНИЕ "НУ, ПОГОДИ!"',
      seconds: 919,
      views: "7,2 млн",
      age: "6 л. назад",
      channel: "sndk",
    },
    {
      id: "rGmW4m5u38Q",
      title: "КОЛБАСА ТВОЕЙ МЕЧТЫ | Обзор странной рекламы сосисок и пельменей",
      seconds: 781,
      views: "5,8 млн",
      age: "4 г. назад",
      channel: "sndk",
    },
    {
      id: "l2_T3DGkaLI",
      title: "ГАЗИРОВАННЫЙ ПЕРЕДОЗ",
      seconds: 948,
      views: "7,1 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "FO-cF5SuKMI",
      title:
        "ЖВАЧКА ТВОЕГО ДЕТСТВА | Трогательная история жевательной резинки в России | sndk",
      seconds: 833,
      views: "7,9 млн",
      age: "6 л. назад",
      channel: "sndk",
    },
    {
      id: "XTWDV-parjA",
      title: "КРИВЫЕ АНАЛОГИ НЕСКВИКА",
      seconds: 479,
      views: "8,5 млн",
      age: "6 л. назад",
      channel: "sndk",
    },
    {
      id: "lPTquJ9Th00",
      title: "МАСКОТЫ ИЗ РОССИИ | Разбор рекламных персонажей 2000-х | Сыендук",
      seconds: 745,
      views: "8,1 млн",
      age: "7 л. назад",
      channel: "sndk",
    },
    {
      id: "oa-9OBDIIeo",
      title: "ИСТОРИЯ ДОШИРАКА | Лапшичное Безумие | Сыендук",
      seconds: 657,
      views: "8,8 млн",
      age: "7 л. назад",
      channel: "sndk",
    },
    {
      id: "qg-vDtvfuQ8",
      title: "NFT не нужны",
      seconds: 1080,
      views: "3,8 млн",
      age: "4 г. назад",
      channel: "sndk",
    },
    {
      id: "AwfKxbNB0TU",
      title: "Забытые «ответы Сонику» из 90-х",
      seconds: 812,
      views: "3,7 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "7X5ZP1RPivA",
      title: "ИГРЫ КУРИЛЬЩИКА | E3 2021",
      seconds: 792,
      views: "3,3 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "1YCTIrhhciU",
      title: "ЗАПРЕЩАЕМ ВИДЕОИГРЫ",
      seconds: 428,
      views: "3,6 млн",
      age: "7 л. назад",
      channel: "sndk",
    },
    {
      id: "ffjSHTJGWJs",
      title: "УБОГИЕ КЛОНЫ RED DEAD REDEMPTION | Ковбойский Передоз | Сыендук",
      seconds: 501,
      views: "7,6 млн",
      age: "8 л. назад",
      channel: "sndk",
    },
    {
      id: "Kytg6pWbZwk",
      title: "СТРЁМНЫЕ ПОДДЕЛКИ MARVEL | Мобильный Передоз",
      seconds: 562,
      views: "9,6 млн",
      age: "9 л. назад",
      channel: "sndk",
    },
    {
      id: "2-a4z4BxGxc",
      title:
        "ЧЕЛОВЕК-ПАУК ОТ РОССИЙСКИХ АНИМАТОРОВ | Spider-Verse Collab | sndk",
      seconds: 496,
      views: "12 млн",
      age: "7 л. назад",
      channel: "sndk",
    },
    {
      id: "EQDFN9sd_s8",
      title: "ЕСЛИ БЫ РИКА И МОРТИ СОЗДАВАЛИ В РОССИИ | Сыендук",
      seconds: 281,
      views: "10 млн",
      age: "8 л. назад",
      channel: "sndk",
    },
    {
      id: "R4fhDgYb-qs",
      title: "СУРОВАЯ РЕАЛЬНОСТЬ УТИНЫХ ИСТОРИЙ",
      seconds: 120,
      views: "7,6 млн",
      age: "9 л. назад",
      channel: "sndk",
      off: true,
    },
    {
      id: "CytAlbt-cu0",
      title: "Аркейн за три минуты",
      seconds: 217,
      views: "2,4 млн",
      age: "4 г. назад",
      channel: "sndk",
    },
    {
      id: "Jlacb-56YME",
      title: "ЛОГАН | ВЕСЬ ФИЛЬМ ЗА ОДНУ МИНУТУ | Сыендук",
      seconds: 87,
      views: "5 млн",
      age: "9 л. назад",
      channel: "sndk",
    },
    {
      id: "BOnpk7AVXGk",
      title: "ТАКОЙ РАЗНЫЙ НАРУТО",
      seconds: 112,
      views: "11 млн",
      age: "11 л. назад",
      channel: "sndk",
    },
    {
      id: "d0D_H0DME-E",
      title: "Я ЭТО УЖЕ ВИДЕЛ 1 | Анимационный Альманах",
      seconds: 789,
      views: "5,9 млн",
      age: "6 л. назад",
      channel: "sndk",
    },
    {
      id: "NNc3DmsM9zU",
      title: "Я ЭТО УЖЕ ВИДЕЛ 2 | Анимационный Альманах",
      seconds: 1148,
      views: "4,9 млн",
      age: "6 л. назад",
      channel: "sndk",
    },
    {
      id: "wTAWqvzz-KE",
      title: "МОРОЗ | Пилотный эпизод | «Я это уже видел»",
      seconds: 364,
      views: "1,3 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "wciZlpWxsMk",
      title: "Преступление и наказание — Киберпанк версия",
      seconds: 247,
      views: "1,7 млн",
      age: "5 л. назад",
      channel: "sndk",
    },
    {
      id: "hUN1BG4ScSY",
      title:
        "SOS! 24 часа БЕЗ ЕДЫ на необитаемом ОСТРОВЕ (Чтобы Выжить 2 серия)",
      seconds: 4879,
      views: "4,8 млн",
      age: "3 дн. назад",
      channel: "pognalishow",
    },
    {
      id: "nKcLtjYjw2g",
      title: "Это КОНЕЦ! МЫ ВЫЖИВАЕМ на Острове! (Чтобы Выжить 1 серия)",
      seconds: 4842,
      views: "9,3 млн",
      age: "11 дн. назад",
      channel: "pognalishow",
    },
    {
      id: "s6a8vvmw_ug",
      title:
        "Город Крыс! (Exile, Парадеевич, Дипинс, Nowkie, Sasavot, Tenderlybae, Братишкин и другие)",
      seconds: 5375,
      views: "10 млн",
      age: "2 нед. назад",
      channel: "pognalishow",
    },
    {
      id: "P10MumLEJWk",
      title: "ЭТО ШОК! Что я нашёл в Контейнере в Дубае? (Buster, Дубровский)",
      seconds: 4277,
      views: "9,5 млн",
      age: "4 нед. назад",
      channel: "pognalishow",
    },
    {
      id: "9sqi66Ro8MY",
      title: "Прятки в Джунглях на выживание! Кто выживет?",
      seconds: 3663,
      views: "9,9 млн",
      age: "1 мес. назад",
      channel: "pognalishow",
    },
    {
      id: "QvgMxTttxWM",
      title: "Я снял САМОЕ ВАЖНОЕ ВИДЕО в моей жизни!",
      seconds: 3174,
      views: "5,5 млн",
      age: "1 мес. назад",
      channel: "pognalishow",
    },
    {
      id: "zdrfgi0jzZw",
      title: "Прятки в Заброшенном Полицейском Участке Егор Шкред",
      seconds: 5953,
      views: "9,1 млн",
      age: "4 мес. назад",
      channel: "pognalishow",
    },
    {
      id: "xR7XffhUXmA",
      title: "Финал. Экстремальные Прятки с ПОДПИСЧИКАМИ в ПАРКЕ АТТРАКЦИОНОВ",
      seconds: 2900,
      views: "11 млн",
      age: "2 г. назад",
      channel: "pognalishow",
    },
    {
      id: "wEwIY6BsZVU",
      title: "Экстремальные Прятки с ПОДПИСЧИКАМИ в ЗАБРОШЕННОЙ ТЮРЬМЕ!",
      seconds: 3249,
      views: "16 млн",
      age: "3 г. назад",
      channel: "pognalishow",
    },
    {
      id: "uUq8b3cd5IE",
      title:
        "ЭКСТРЕМАЛЬНЫЕ ПРЯТКИ С ПОДПИСЧИКАМИ на ЗАБРОШЕННОМ КОРАБЛЕ ПРИЗРАКЕ",
      seconds: 3111,
      views: "12 млн",
      age: "4 г. назад",
      channel: "pognalishow",
    },
    {
      id: "NM4bU9qzYR8",
      title:
        "ЭКСТРЕМАЛЬНЫЕ ПРЯТКИ В ЗАБРОШЕННОЙ БОЛЬНИЦЕ С ЛИГОЙ! Масленников в шоке",
      seconds: 3038,
      views: "19 млн",
      age: "4 г. назад",
      channel: "pognalishow",
    },
    {
      id: "kk0j08pRbH0",
      title: "Ночь в Заброшенной Тюрьме с Привидениями! GhostBuster Кресты",
      seconds: 3263,
      views: "10 млн",
      age: "1 г. назад",
      channel: "pognalishow",
    },
    {
      id: "PIMyCeR21ao",
      title: "Ночь в Заброшенном отеле с Привидениями! Здесь пропало 7 человек",
      seconds: 3443,
      views: "11 млн",
      age: "1 г. назад",
      channel: "pognalishow",
    },
    {
      id: "P_Ip4-gf3AQ",
      title: "НОЧЬ на Острове кукол в Мексике | Ghostbuster",
      seconds: 3965,
      views: "16 млн",
      age: "2 г. назад",
      channel: "pognalishow",
    },
    {
      id: "dYtJ1Eiti64",
      title: "3 НОЧИ в Замке с привидениями | GhostBuster",
      seconds: 3581,
      views: "16 млн",
      age: "2 г. назад",
      channel: "pognalishow",
    },
    {
      id: "XjB3gYxYX2Q",
      title: "ТОТ САМЫЙ СТРАШНЫЙ ЛЕС В ЯПОНИИ! ПРОВЕЛ ТАМ НОЧЬ | GhostBuster",
      seconds: 3984,
      views: "22 млн",
      age: "4 г. назад",
      channel: "pognalishow",
    },
    {
      id: "1X9RuTca9ts",
      title:
        "НОЧЬ в ЗАБРОШЕННОМ ЗАМКЕ с полтергейстом во ФРАНЦИИ | GhostBuster Охотник за привидениями",
      seconds: 3395,
      views: "13 млн",
      age: "4 г. назад",
      channel: "pognalishow",
    },
    {
      id: "fKWrzffP4ZQ",
      title:
        "Мафия в Реальной Жизни: Масленников, Дмитриенко, Натан, Toxi$, Егорик, Мона, Карина Кросс, Чабдаров",
      seconds: 4401,
      views: "7 млн",
      age: "1 г. назад",
      channel: "pognalishow",
    },
    {
      id: "e44w_DkY9qc",
      title:
        "Мафия в Реальной Жизни: Шастун, Exile, Супер Стас, Прокофьев, Чернец, Азамат, Полина, Лёша Мустанг",
      seconds: 4819,
      views: "8,7 млн",
      age: "1 г. назад",
      channel: "pognalishow",
    },
    {
      id: "ztq8qqWVoLE",
      title:
        "Мафия в Реальной Жизни: Клава Кока, Глент, Вписка, Покров, Бабич, Столяров, Скрипник",
      seconds: 4979,
      views: "14 млн",
      age: "1 г. назад",
      channel: "pognalishow",
    },
    {
      id: "jqaqaM3Aj9s",
      title:
        "МАФИЯ в РЕАЛЬНОЙ ЖИЗНИ: Арсений Попов, Гаврилина, Топлес, Джарахов, Сатир, Яяна, Даник, Масленников",
      seconds: 4384,
      views: "12 млн",
      age: "1 г. назад",
      channel: "pognalishow",
    },
    {
      id: "Zy1SbHWy0fc",
      title:
        "МАФИЯ в РЕАЛЬНОЙ ЖИЗНИ: Дубровский, Позов, Мамикс, Катя Клэп, Егорик, Кадрол, Столяров, Масленников",
      seconds: 3730,
      views: "11 млн",
      age: "1 г. назад",
      channel: "pognalishow",
    },
    {
      id: "gKB2gMltoZo",
      title:
        "МАФИЯ в РЕАЛЬНОЙ ЖИЗНИ: Киркоров, Масленников, +100500, Дава, Супер Стас, Ликс, Генсуха, Шадоукек",
      seconds: 4802,
      views: "11 млн",
      age: "2 г. назад",
      channel: "pognalishow",
    },
    {
      id: "AuXhjp4ftqY",
      title: "НОВЫЙ AMONG US в РЕАЛЬНОЙ ЖИЗНИ! Utopia Show VS Масленников",
      seconds: 3089,
      views: "11 млн",
      age: "2 г. назад",
      channel: "pognalishow",
    },
    {
      id: "HbWkGxnOEXw",
      title:
        "НОВЫЙ AMONG US в РЕАЛЬНОЙ ЖИЗНИ! Масленников, Егорик, Дилара, Гаврилина, Tenderlybae, Адушкина",
      seconds: 2883,
      views: "13 млн",
      age: "2 г. назад",
      channel: "pognalishow",
    },
    {
      id: "AWmbILcVSBE",
      title:
        "НОВЫЙ AMONG US в РЕАЛЬНОЙ ЖИЗНИ! Импровизаторы против Масленникова челлендж",
      seconds: 3162,
      views: "17 млн",
      age: "2 г. назад",
      channel: "pognalishow",
    },
    {
      id: "CawHxFR09Cc",
      title:
        "НОВЫЙ AMONG US в РЕАЛЬНОЙ ЖИЗНИ! Бустер против Масленникова челлендж",
      seconds: 3332,
      views: "20 млн",
      age: "3 г. назад",
      channel: "pognalishow",
    },
    {
      id: "FULPYMaZxHI",
      title:
        "НОВЫЙ AMONG US в РЕАЛЬНОЙ ЖИЗНИ! Масленников против Джарахова челлендж",
      seconds: 3158,
      views: "20 млн",
      age: "3 г. назад",
      channel: "pognalishow",
    },
    {
      id: "4WTJSiQt7yE",
      title:
        "AMONG US В РЕАЛЬНОЙ ЖИЗНИ С ЛИГОЙ! НАЙДИ ПРЕДАТЕЛЯ ЧТОБЫ ВЫЖИТЬ ЧЕЛЛЕНДЖ",
      seconds: 2122,
      views: "13 млн",
      age: "4 г. назад",
      channel: "pognalishow",
    },
    {
      id: "o_EUqADWMXo",
      title: "ИГРА В КАЛЬМАРА В РЕАЛЬНОЙ ЖИЗНИ! ***ВЫЖИВЕТ ТОЛЬКО ОДИН***",
      seconds: 4422,
      views: "25 млн",
      age: "5 л. назад",
      channel: "pognalishow",
    },
    {
      id: "Rh6Tk59vg_Y",
      title: "НОВАЯ ИГРА В КАЛЬМАРА В РЕАЛЬНОЙ ЖИЗНИ ***ПОБЕДИТ ТОЛЬКО ОДИН***",
      seconds: 3942,
      views: "18 млн",
      age: "5 л. назад",
      channel: "pognalishow",
    },
    {
      id: "S1eebleLWeE",
      title: "НОЧЬ на ПЕРЕВАЛЕ ДЯТЛОВА! Раскрыли ТАЙНУ? 1 серия из 3",
      seconds: 2595,
      views: "27 млн",
      age: "6 л. назад",
      channel: "pognalishow",
    },
    {
      id: "LRWpLcqpkCg",
      title:
        "Провели НОЧЬ на ПЕРЕВАЛЕ ДЯТЛОВА! 2 серия из 3 | Раскрываем ТАЙНУ!",
      seconds: 1618,
      views: "16 млн",
      age: "6 л. назад",
      channel: "pognalishow",
    },
    {
      id: "qMaO4OsYXU4",
      title:
        "НОЧЬ на ПЕРЕВАЛЕ ДЯТЛОВА! 3 серия из 3 | Раскрыли ТАЙНУ ПЕРЕВАЛА ДЯТЛОВА",
      seconds: 1652,
      views: "13 млн",
      age: "5 л. назад",
      channel: "pognalishow",
    },
    {
      id: "5amjoW7jmAg",
      title: "Экстремальная НОЧЕВКА с ДЕВУШКОЙ! **НЕЛЬЗЯ ШУМЕТЬ**",
      seconds: 2361,
      views: "4,1 млн",
      age: "13 дн. назад",
      channel: "EGORIK.SHKRED",
    },
    {
      id: "JRYYFCisbcM",
      title:
        "ЭКСТРЕМАЛЬНОЕ ЗАДАНИЕ с БАБУШКОЙ «мне очень жаль, что так случилось»",
      seconds: 2359,
      views: "2,7 млн",
      age: "3 нед. назад",
      channel: "EGORIK.SHKRED",
    },
    {
      id: "RwD_mOBXaGM",
      title: "ВЫЖИВИ В ПЛАТНОМ ДОМЕ! НОВЫЙ СЕЗОН! *ФИНАЛ*",
      seconds: 2696,
      views: "3,5 млн",
      age: "1 мес. назад",
      channel: "EGORIK.SHKRED",
    },
    {
      id: "K5Am4nnw6GY",
      title: "ВЫЖИВИ В ПЛАТНОМ ДОМЕ! НОВЫЙ СЕЗОН! *день 4*",
      seconds: 3828,
      views: "4,8 млн",
      age: "2 мес. назад",
      channel: "EGORIK.SHKRED",
    },
    {
      id: "HlLbxD7iQKk",
      title: "ВЫЖИВИ В ПЛАТНОМ ДОМЕ ! НОВЫЙ СЕЗОН ! *день 3*",
      seconds: 5809,
      views: "6,7 млн",
      age: "2 мес. назад",
      channel: "EGORIK.SHKRED",
    },
    {
      id: "2Rfo_lu-Dck",
      title: "ВЫЖИВИ В ПЛАТНОМ ДОМЕ ! НОВЫЙ СЕЗОН ! *день 2*",
      seconds: 6170,
      views: "7,5 млн",
      age: "3 мес. назад",
      channel: "EGORIK.SHKRED",
    },
    {
      id: "1cqJ3HOf-24",
      title: "PLOHOYPAREN - Метель",
      seconds: 112,
      views: "199 тыс.",
      age: "4 мес. назад",
      channel: "plohoyparen11",
    },
    {
      id: "LeIxmK69zvk",
      title: "PLOHOYPAREN - Провод",
      seconds: 101,
      views: "448 тыс.",
      age: "9 мес. назад",
      channel: "plohoyparen11",
    },
    {
      id: "XIbfzqNH0zY",
      title: "PLOHOYPAREN - Типок",
      seconds: 150,
      views: "396 тыс.",
      age: "1 г. назад",
      channel: "plohoyparen11",
    },
    {
      id: "sGfktGHdTpU",
      title: "PLOHOYPAREN - Фонарь",
      seconds: 115,
      views: "841 тыс.",
      age: "1 г. назад",
      channel: "plohoyparen11",
    },
    {
      id: "nvT-SMRWnEE",
      title: "PLOHOYPAREN - Прыгай жопой часть 2 (про любовь)",
      seconds: 104,
      views: "404 тыс.",
      age: "1 г. назад",
      channel: "plohoyparen11",
    },
    {
      id: "zmi7I8ThoZs",
      title: "PLOHOYPAREN − Вонючий чел",
      seconds: 107,
      views: "796 тыс.",
      age: "1 г. назад",
      channel: "plohoyparen11",
    },
    {
      id: "QAVgopi7Cds",
      title: "PLOHOYPAREN − ТАБЛЕТКА",
      seconds: 169,
      views: "7,4 млн",
      age: "4 г. назад",
      channel: "plohoyparen11",
    },
    {
      id: "8vAPJgyoO9g",
      title:
        "ТРЕЙЛЕР | День запуска: 24-часовая прямая трансляция GTAVI на YouTube",
      seconds: 61,
      views: "16 млн",
      age: "2 нед. назад",
      channel: "YouTube",
    },
    {
      id: "vFIEvLIlwhM",
      title:
        "@any_austin находит невероятные детали GTA VI, которые вы могли пропустить | День релиза: 24-часо...",
      seconds: 2708,
      views: "135 тыс.",
      age: "5 дн. назад",
      channel: "YouTube",
    },
    {
      id: "K9A9zuxnln8",
      title:
        "Первые реакции Jelly и Nought на геймплей GTA VI | День релиза: 24-часовой стрим",
      seconds: 6094,
      views: "51 тыс.",
      age: "5 дн. назад",
      channel: "YouTube",
    },
    {
      id: "Gn_qE3PJYDk",
      title:
        "@Mythpat и @WindahBasudara приглашают вас в Vice City | День запуска: 24-часовой прямой эфир",
      seconds: 4343,
      views: "76 тыс.",
      age: "5 дн. назад",
      channel: "YouTube",
    },
    {
      id: "dD33lDxL9K0",
      title:
        "Sourav Joshi drew sketches for $5. Now he has 42 million subscribers",
      seconds: 441,
      views: "1,6 млн",
      age: "2 нед. назад",
      channel: "YouTube",
    },
    {
      id: "P7GTfHdl5E8",
      title:
        "Как создать аквариум с живыми растениями с нуля: советы от SerpaDesign",
      seconds: 539,
      views: "2,7 млн",
      age: "3 нед. назад",
      channel: "YouTube",
    },
    {
      id: "Yil32mThG04",
      title: "Daddy Yankee реагирует на свою историю просмотров",
      seconds: 607,
      views: "2,3 млн",
      age: "1 мес. назад",
      channel: "YouTube",
    },
    {
      id: "wGA27zJEnaU",
      title: "Keira Riff реагирует на свою историю просмотров",
      seconds: 387,
      views: "2,4 млн",
      age: "3 мес. назад",
      channel: "YouTube",
    },
    {
      id: "NDHk8bGGq74",
      title: "Сэм Смит реагирует на свою историю просмотров",
      seconds: 676,
      views: "8,6 млн",
      age: "3 мес. назад",
      channel: "YouTube",
    },
    {
      id: "FNoK3gc-Jk0",
      title: "Marina Sena reacts to her Watch History",
      seconds: 445,
      views: "7,7 млн",
      age: "3 мес. назад",
      channel: "YouTube",
    },
    {
      id: "zc87_hodp2g",
      title: "DANNA реагирует на свою историю просмотров",
      seconds: 357,
      views: "2,1 млн",
      age: "3 мес. назад",
      channel: "YouTube",
    },
    {
      id: "C0H9gGqAGxo",
      title:
        "Pabllo Vittar реагирует на свою историю просмотров (ROCKSTAR) | История просмотров",
      seconds: 428,
      views: "2 млн",
      age: "4 мес. назад",
      channel: "YouTube",
    },
    {
      id: "QEM3EHUV5ko",
      title:
        "Хейли Фам начала вести влоги ещё в старшей школе. Теперь она — автор бестселлеров",
      seconds: 677,
      views: "1,8 млн",
      age: "1 мес. назад",
      channel: "YouTube",
    },
    {
      id: "yjHvkMeVzK0",
      title:
        "@ldshadowlady создала Shadowcraft, будучи подростком. Спустя 15 лет она — легенда Minecraft.",
      seconds: 500,
      views: "2,8 млн",
      age: "1 мес. назад",
      channel: "YouTube",
    },
    {
      id: "7ieIyBE9g7A",
      title:
        "How Germán Garmendia got 23 BILLION views on YouTube | Channeling: @JuegaGerman​",
      seconds: 283,
      views: "2,4 млн",
      age: "7 мес. назад",
      channel: "YouTube",
    },
    {
      id: "71ya_JC_IbM",
      title: "20 лет истории киберспорта: всё, что нужно знать",
      seconds: 892,
      views: "1,9 млн",
      age: "1 мес. назад",
      channel: "YouTube",
    },
    {
      id: "AywVVVVXpiU",
      title:
        "Who will survive? @JuegaGerman, @LaurenZside & more horror gamers face off | Creator Confessions",
      seconds: 375,
      views: "4,8 млн",
      age: "1 г. назад",
      channel: "YouTube",
    },
    {
      id: "4q2Kfm-knAc",
      title:
        "1 TRILLION ROBLOX VIEWS ON YOUTUBE?!?!?!?! ft. @Lana's Life @MeEnyu",
      seconds: 522,
      views: "5 млн",
      age: "1 г. назад",
      channel: "YouTube",
    },
    {
      id: "kKxDHoas60Y",
      title:
        "@CorridorCrew приглашает нас в путешествие по визуальным эффектам YouTube с порталами, зомби и мн...",
      seconds: 462,
      views: "4,2 млн",
      age: "1 г. назад",
      channel: "YouTube",
    },
    {
      id: "mwnzBqH0X5A",
      title:
        "our kind of night in 💗 ‘Always Lalisa’ is out now, only with YouTube Premium",
      seconds: 14,
      views: "102 тыс.",
      age: "4 дн. назад",
      channel: "YouTube",
    },
    {
      id: "QwhynRkyiYQ",
      title:
        "Опра сказала добавить в корзину, ну мы, конечно, и послушались! 🎁",
      seconds: 28,
      views: "98 тыс.",
      age: "7 дн. назад",
      channel: "YouTube",
    },
    {
      id: "v0lZEMOZxE4",
      title:
        "Как поклонники K-pop захватили YouTube (и весь мир) с участием @HelenPeng и @formoftherapy",
      seconds: 643,
      views: "2,6 млн",
      age: "8 мес. назад",
      channel: "YouTube",
    },
    {
      id: "OzjerLmZt8Q",
      title:
        "Что актеры One Piece покажут публично, а что сохранят в тайне? | Не указано",
      seconds: 407,
      views: "1,9 млн",
      age: "8 мес. назад",
      channel: "YouTube",
    },
    {
      id: "LeSkX_1w28g",
      title: "MIKU TONIGHT ft. Mr. Itoh, @pinocchiop, @SAWTOWNE and @DECO27",
      seconds: 540,
      views: "3,1 млн",
      age: "8 мес. назад",
      channel: "YouTube",
    },
    {
      id: "qN53Rp27bV8",
      title:
        "«Theater Kid Energy» с участием @jordanfisher, @emilybearpiano, @CalebHyles и других (оригинальны...",
      seconds: 304,
      views: "2,5 млн",
      age: "1 г. назад",
      channel: "YouTube",
    },
    {
      id: "4hYVWrKj5Mk",
      title: "АЛЬТУШКИ ПРОТИВ СКУФОВ Сериал Тизер Окко 2027",
      seconds: 43,
      views: "43 тыс.",
      age: "2 мес. назад",
      channel: "Rikani",
    },
    {
      id: "BPT_r9YMQ8U",
      title: "АЛЬТУШКА ДЛЯ СКУФА: знакомство с Ксюшей ⛓ (анимация)",
      seconds: 94,
      views: "3,1 млн",
      age: "2 г. назад",
      channel: "Rikani",
    },
    {
      id: "7WqxecehhJ4",
      title: "АЛЬТУШКА ДЛЯ СКУФА: знакомство с Настей 🎀 (анимация)",
      seconds: 95,
      views: "1,8 млн",
      age: "2 г. назад",
      channel: "Rikani",
    },
    {
      id: "Dpdi6kYiMd0",
      title: "АЛЬТУШКА ДЛЯ СКУФА: знакомство с Алисой ✂️(анимация)",
      seconds: 116,
      views: "2,6 млн",
      age: "2 г. назад",
      channel: "Rikani",
    },
    {
      id: "gb0HmSBlceY",
      title: 'Новая Игра "project; VIRAI: DOOMER’s LIFE ESCAPE" Демо Трейлер',
      seconds: 95,
      views: "41 тыс.",
      age: "1 г. назад",
      channel: "Rikani",
    },
    {
      id: "jscATlKh18Q",
      title: "ВСТРЕЧАЙТЕ VIRAI",
      seconds: 24,
      views: "34 тыс.",
      age: "2 г. назад",
      channel: "Rikani",
    },
    {
      id: "oXd39_lnNfg",
      title: "project;VIRAI - ПРОЛОГ (анимация)",
      seconds: 136,
      views: "139 тыс.",
      age: "2 г. назад",
      channel: "Rikani",
    },
    {
      id: "TP1h0FUcdow",
      title:
        "[VIRAI NEWS] #1 — Киберпанк и Киборги, Oculus Quest 3, концерты в Fortnite 🤖",
      seconds: 725,
      views: "51 тыс.",
      age: "2 г. назад",
      channel: "Rikani",
    },
    {
      id: "qJKQSPtj8Ow",
      title: '"НЕ ВЫХОДИШЬ ИЗ МОЕЙ ГОЛОВЫ" 💠 project; VIRAI (анимация)',
      seconds: 98,
      views: "101 тыс.",
      age: "2 г. назад",
      channel: "Rikani",
    },
    {
      id: "9RdFAREE5fE",
      title: "VIRAI - Nowhere (Animated Lyrics Video) 💠 project; VIRAI",
      seconds: 164,
      views: "114 тыс.",
      age: "2 г. назад",
      channel: "Rikani",
    },
    {
      id: "HK2ENTJEDFI",
      title: "RIKTRIP: КОНЦЕРТНЫЙ ТУР ПО ЕВРОПЕ 🎼",
      seconds: 1799,
      views: "11 тыс.",
      age: "10 мес. назад",
      channel: "Rikani",
    },
    {
      id: "a2smVa-Ndh4",
      title: "🇯🇵ЯПОНИЯ НЕ ТАКАЯ КАК В АНИМЕ?📸 I RIKTRIP (влог)",
      seconds: 871,
      views: "86 тыс.",
      age: "1 г. назад",
      channel: "Rikani",
    },
    {
      id: "RwwyU0ED8R8",
      title: "РИКАНИ: Я ПЕРЕЕХАЛА В АЗИЮ",
      seconds: 862,
      views: "95 тыс.",
      age: "3 г. назад",
      channel: "Rikani",
    },
    {
      id: "u9ePuOTCpto",
      title: "АЛЬТУШЕЧНОЕ БЕЗУМИЕ (большой анонс)",
      seconds: 85,
      views: "65 тыс.",
      age: "3 мес. назад",
      channel: "Rikani",
    },
    {
      id: "2I5A-V_WhG4",
      title: "КриминАрт - КОНЕЦ",
      seconds: 457,
      views: "349 тыс.",
      age: "2 мес. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "-Jq5KPZEYyQ",
      title: "КриминАрт КОНЕЦ — Трейлер",
      seconds: 71,
      views: "171 тыс.",
      age: "4 мес. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "QyLXWjkQVMk",
      title: "Дух моей общаги — 2 сезон | Все серии",
      seconds: 4935,
      views: "444 тыс.",
      age: "8 мес. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "fzAMZJJ10-g",
      title: "Джокер представляет — ВСЕ СЕРИИ | 13 Карт",
      seconds: 1713,
      views: "347 тыс.",
      age: "10 мес. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "vXunsrkzbpk",
      title: "ДЖОКЕР — ВСЁ // Ария Дипломатора // С Новым Годом!",
      seconds: 2023,
      views: "53 тыс.",
      age: "10 мес. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "uGMDiFCHLFE",
      title: "АБДУКЦИЯ СКОРО! // Дух, но это шахматы // Новости Феникса",
      seconds: 1333,
      views: "46 тыс.",
      age: "1 г. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "V44yzn_CUTI",
      title: "ДУХ ВЕРНУЛСЯ // Сериал Джокера // Новости Феникса",
      seconds: 1773,
      views: "56 тыс.",
      age: "1 г. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "hD1WcT5XruU",
      title: "У нас получилось!",
      seconds: 2043,
      views: "216 тыс.",
      age: "1 г. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "P3aKss_CpJM",
      title: "МУЛЬТ-КОЛЛАБ | В помощь животным! | ДоброЗин",
      seconds: 110,
      views: "237 тыс.",
      age: "2 г. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "aBdNq8h6WC8",
      title: "Oxxxymiron - Кем ты стал? (МУЛЬТ-КОЛЛАБ)",
      seconds: 237,
      views: "1,5 млн",
      age: "7 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "xQr5sJNy-Po",
      title: "МУЛЬТ-КОЛЛАБ (Незнайка на Луне)",
      seconds: 108,
      views: "6 млн",
      age: "8 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "vnVOTO5zMNU",
      title: "Рик и Морти - ЗАСТАВКА, ПОЛНАЯ ВЕРСИЯ (Мульт-Коллаб)",
      seconds: 202,
      views: "4,4 млн",
      age: "8 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "MX-CO5i5S9g",
      title: "МУЛЬТ-КОЛЛАБ (Enjoykin - Котлетки с Пюрешкой)",
      seconds: 105,
      views: "7,7 млн",
      age: "9 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "WIcM1B29coM",
      title: "БЕСИТ психология!",
      seconds: 400,
      views: "2,6 млн",
      age: "5 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "vWwAlECazw0",
      title: "БЕСИТ сидеть дома!",
      seconds: 298,
      views: "2,3 млн",
      age: "6 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "H4x3kGg3cOs",
      title: "БЕСИТ! Мужчины VS Женщины",
      seconds: 308,
      views: "3 млн",
      age: "6 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "1qldMafTc4U",
      title: "БЕСИТ заставка!",
      seconds: 43,
      views: "1,8 млн",
      age: "6 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "7-gqQjZubF0",
      title: "БЕСИТ школа!",
      seconds: 447,
      views: "6,8 млн",
      age: "6 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "aDzzCVLGEGI",
      title: "БЕСЯТ фандомы!",
      seconds: 366,
      views: "4,8 млн",
      age: "7 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "8iQLG5Hj9ZI",
      title: "КриминАрт - ИСКУССТВО с Чарли!",
      seconds: 97,
      views: "2,9 млн",
      age: "8 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "ihcsiA4-LKE",
      title: "КриминАрт - Преступление и наказание",
      seconds: 235,
      views: "3 млн",
      age: "8 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "WkwBWVvgnaA",
      title: "КриминАрт - Жизнь с художником",
      seconds: 142,
      views: "3,5 млн",
      age: "9 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "jj9IYa52QMo",
      title: "КриминАрт - Они уже рядом!",
      seconds: 80,
      views: "3 млн",
      age: "10 л. назад",
      channel: "AnimationPhoenix",
    },
    {
      id: "-1j2P_UPriw",
      title:
        "Чел работает курьером в Новый Год, псих?? | Шурик и Шарик 3 сезон",
      seconds: 73,
      views: "2,9 тыс.",
      age: "1 ч назад",
      channel: "shurikisharik",
    },
    {
      id: "1yuPwGUvZmw",
      title: "Шурик и Шарик — Скример на 01:22 | 3 сезон 2 серия",
      seconds: 547,
      views: "200 тыс.",
      age: "4 нед. назад",
      channel: "shurikisharik",
    },
    {
      id: "mmX9I58RXeI",
      title: "ВООБЩЕ-ТО ПРАВИЛЬНО АБЕБСАНДР | Шурик и Шарик 3 сезон",
      seconds: 58,
      views: "68 тыс.",
      age: "1 мес. назад",
      channel: "shurikisharik",
    },
    {
      id: "ZVAL3caSVMk",
      title: "Шурик и Шарик — Немолодой Платон | 3 сезон 1 серия",
      seconds: 605,
      views: "346 тыс.",
      age: "1 мес. назад",
      channel: "shurikisharik",
    },
    {
      id: "aS3OO_1a9OA",
      title:
        "Очень страшный отрывок из очень страшной серии (очень страшно) | Шурик и Шарик 3 сезон",
      seconds: 66,
      views: "66 тыс.",
      age: "1 мес. назад",
      channel: "shurikisharik",
    },
    {
      id: "BX0iJs2CcoM",
      title: "Чел просто постарел за один день | Шурик и Шарик 3 сезон",
      seconds: 65,
      views: "111 тыс.",
      age: "2 мес. назад",
      channel: "shurikisharik",
    },
    {
      id: "CsiJJIspCsc",
      title: "ШУРИК И ШАРИК — Работка огонь! | 1 серия 2 сезон",
      seconds: 522,
      views: "325 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "XeKWQKUNERs",
      title: "ШУРИК И ШАРИК — Трудно быть Жорой | 2 серия 2 сезон",
      seconds: 563,
      views: "287 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "tSC_lD0xUF0",
      title: "ШУРИК И ШАРИК — 3 серия 2 сезон | Трейлер",
      seconds: 38,
      views: "66 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "OIRRSTBrsPY",
      title: "ШУРИК И ШАРИК - 2-й трейлер (2-й серии, 2-го сезона)",
      seconds: 52,
      views: "55 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "jxt1iqTYRu0",
      title: "ШУРИК И ШАРИК — Возвращение Дяди Гены | 3 серия 2 сезон",
      seconds: 623,
      views: "212 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "EsgjuQs8PsY",
      title: "ШУРИК И ШАРИК — Общество Плохих Мальчиков | 4 серия 2 сезон",
      seconds: 626,
      views: "259 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "LVKhlSBN9IM",
      title: 'Д/ф "Шурик и Шарик, 1 сезон", архив 2023 г.',
      seconds: 1575,
      views: "56 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "fUG4YMC2DX8",
      title:
        "НЕ ВЫШЛО — Серия 1: Шарик в тюрьме, Шурик поверил в себя, любовный треугольник",
      seconds: 1006,
      views: "24 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "it2am0APjWc",
      title: "Шурик и Шарик — Вся музыка из 1-го сезона (реально вся)",
      seconds: 1660,
      views: "60 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "Rg6CWCTi-Ho",
      title: "ну пж) — устал | ШУРИК И ШАРИК",
      seconds: 50,
      views: "61 тыс.",
      age: "11 мес. назад",
      channel: "shurikisharik",
    },
    {
      id: "wNpG0kqOutk",
      title: "ну пж) — ПАПА, ЗАЧЕМ... | ШУРИК И ШАРИК",
      seconds: 52,
      views: "189 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "dSqc9V_LW6s",
      title: "ну пж) — Прячемся | ШУРИК И ШАРИК",
      seconds: 59,
      views: "110 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "44SQyyAez1I",
      title: "ну пж) — ЛИЦО | ШУРИК И ШАРИК",
      seconds: 46,
      views: "113 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "whiJrv7GD_s",
      title: "ШУРИК И ШАРИК — 1 СЕРИЯ | Аниматик с комментариями авторов",
      seconds: 3307,
      views: "23 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "BKMeOayTVqk",
      title: "ШУРИК И ШАРИК — 2 СЕРИЯ | Аниматик с комментариями авторов",
      seconds: 3547,
      views: "20 тыс.",
      age: "1 г. назад",
      channel: "shurikisharik",
    },
    {
      id: "lsGVoOlXijI",
      title: "ЭТО новый цифровой цирк - ЗЛОДЕИ ОБЩИЙ СБОР",
      seconds: 1421,
      views: "104 тыс.",
      age: "1 дн. назад",
      channel: "DTV_Animation",
    },
    {
      id: "ZARUvq1MIjA",
      title: "БОЛЬ И УЖАС ЛЕДНИКОВОГО ПЕРИОДА 6...",
      seconds: 839,
      views: "114 тыс.",
      age: "8 дн. назад",
      channel: "DTV_Animation",
    },
    {
      id: "7dNSRy_J4XU",
      title: "ЭТО БУКВАЛЬНО GTA",
      seconds: 1355,
      views: "41 тыс.",
      age: "10 дн. назад",
      channel: "DTV_Animation",
    },
    {
      id: "fDNgErGyRZ4",
      title: "Новый КРИНЖ от DreamWorks",
      seconds: 1202,
      views: "152 тыс.",
      age: "2 нед. назад",
      channel: "DTV_Animation",
    },
    {
      id: "jwExFq9AgkA",
      title: "ВЕСЬ ФАНДОМ НЕНАВИДИТ СТОЛАСА",
      seconds: 1878,
      views: "232 тыс.",
      age: "3 нед. назад",
      channel: "DTV_Animation",
    },
    {
      id: "sy7tuW3Uxfo",
      title: "ДЕВУШКИ СПАСЛИ АНИМАЦИЮ",
      seconds: 1169,
      views: "161 тыс.",
      age: "4 нед. назад",
      channel: "DTV_Animation",
    },
    {
      id: "X9NHnF5Agbc",
      title: "ГОЛЕМ - Короткометражка (Анимация)",
      seconds: 100,
      views: "88 тыс.",
      age: "2 г. назад",
      channel: "DTV_Animation",
    },
    {
      id: "uDEojzKZszM",
      title: "МОЯ ЧЁРНАЯ ЖЕМЧУЖИНА: ВСЕ СЕРИИ 1-6",
      seconds: 3291,
      views: "205 тыс.",
      age: "3 г. назад",
      channel: "DTV_Animation",
    },
    {
      id: "pB-fOh_t1wY",
      title: "МОЯ ЧЁРНАЯ ЖЕМЧУЖИНА | Финал - 6 серия",
      seconds: 1163,
      views: "364 тыс.",
      age: "3 г. назад",
      channel: "DTV_Animation",
    },
    {
      id: "O0uW_ciqXJI",
      title: "МОЯ ЧЁРНАЯ ЖЕМЧУЖИНА | Сделка - 5 серия",
      seconds: 514,
      views: "305 тыс.",
      age: "4 г. назад",
      channel: "DTV_Animation",
    },
    {
      id: "_Sw67hUNPYQ",
      title: "МОЯ ЧЁРНАЯ ЖЕМЧУЖИНА | Иной разум - 4 серия",
      seconds: 564,
      views: "276 тыс.",
      age: "5 л. назад",
      channel: "DTV_Animation",
    },
    {
      id: "StoZVEcprOw",
      title: "Моя Чёрная Жемчужина 3 серия : ЗАПРЕТ (Анимация)",
      seconds: 732,
      views: "288 тыс.",
      age: "5 л. назад",
      channel: "DTV_Animation",
    },
    {
      id: "CMI-CsH_FzY",
      title: "Эти аниматоры РАЗОЗЛИЛИ весь интернет!",
      seconds: 1495,
      views: "121 тыс.",
      age: "10 мес. назад",
      channel: "DTV_Animation",
    },
  ],
};
const local_f090a36f = local_d5be3a2b;
const local_06661b6d = new Map(
  local_f090a36f.channels.map(({ handle: arg, name: arg_2 }) => [arg, arg_2]),
);
const local_8c41ab71 = local_f090a36f.videos
  .filter((arg) => !arg.off)
  .map((arg) => ({
    ...arg,
    channel: local_06661b6d.get(arg.channel) ?? arg.channel,
  }));
const local_a1e12a9e = new Map();
const local_7130ed90 = local_8c41ab71.map(({ channel: arg }) => {
  let local = local_a1e12a9e.get(arg) ?? 0;
  local_a1e12a9e.set(arg, local + 1);
  return local;
});
const local_45961ac2 = local_8c41ab71
  .map((arg, arg_2) => ({
    video: arg,
    place: local_7130ed90[arg_2],
  }))
  .sort((arg, arg_2) => arg.place - arg_2.place)
  .map(({ video: arg }) => arg);
const local_3c3cc74a = new Set(local_8c41ab71.map((arg) => arg.id));
const local_2293605f = (arg) => local_3c3cc74a.has(arg);
const local_d72aa3ff = (arg) => {
  if (local_3c3cc74a.has(arg)) {
    return `/events/reviews/posters/small/${arg}.webp`;
  }
  return `https://i.ytimg.com/vi/${arg}/mqdefault.jpg`;
};
function fn_0a0cdee9(arg) {
  let local = local_f090a36f.videos.find((arg) => arg.id === arg && !arg.off);
  if (!local) {
    return;
  }
  let local_2 = local_f090a36f.channels.find(
    ({ handle: arg }) => arg === local.channel,
  );
  return {
    title: local.title,
    channel: local_2?.name ?? local.channel,
    link: `/@${local.channel}`,
    avatar:
      local_2 && `/events/reviews/avatars/${local_2.handle.toLowerCase()}.webp`,
    subscribers: local_2?.subscribers,
    verified: local_2?.verified,
    views: /\d/.test(local.views) ? `${local.views} просмотров` : undefined,
    age: local.age,
    seconds: local.seconds,
    related: [],
  };
}
const local_5c89ac51 = "/_ne/api/reviews";
const local_f06debfc = 3000;
const local_f06debfc_2 = 540000;
class clazz_6a117776 extends Error {
  status;
  reason;
  constructor(arg, arg_2 = "") {
    super(`reviews: ${arg} ${arg_2}`);
    this.status = arg;
    this.reason = arg_2;
  }
}
async function fn_b9a68203(arg, arg_2, arg_3 = []) {
  let local = await fetch(
    local_5c89ac51 + arg,
    arg_2 === undefined
      ? undefined
      : {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(arg_2),
        },
  );
  if (!local.ok && !arg_3.includes(local.status)) {
    let local = await local.json().catch(() => ({}));
    throw new clazz_6a117776(local.status, local.error);
  }
  return local.json();
}
async function fn_3deae465(arg) {
  try {
    return await arg();
  } catch (error) {
    if (error instanceof clazz_6a117776 && error.status < 500) {
      throw error;
    }
    await new Promise((arg) => setTimeout(arg, local_f06debfc));
    return arg();
  }
}
let local_657db3b7_3;
function fn_c108c223() {
  if (local_657db3b7_3 && Date.now() - local_657db3b7_3.at < local_f06debfc_2) {
    return;
  }
  let local = fn_b9a68203("/session", {}).then(
    async ({ id: arg, challenge: arg_2, bits: arg_3 }) => ({
      session: arg,
      nonce: await fn_26b0fc0b(arg_2, arg_3),
    }),
  );
  local_657db3b7_3 = {
    at: Date.now(),
    value: local,
  };
  local.catch(() => (local_657db3b7_3 = undefined));
}
function fn_b5154b03() {
  fn_c108c223();
  let { value: local } = local_657db3b7_3;
  local_657db3b7_3 = undefined;
  return local;
}
const local_360a8e1c = (arg, arg_2 = 0, arg_3, arg_4 = 0) =>
  fn_b9a68203(
    `?${new URLSearchParams({
      v: arg,
      page: String(arg_2),
      ...(arg_3
        ? {
            r: arg_3,
          }
        : {}),
      ...(arg_4
        ? {
            stars: String(arg_4),
          }
        : {}),
    })}`,
  );
function fn_b6da58f7(arg) {
  let local = () => fn_b9a68203(`/video?v=${arg}`);
  let local_2 = fn_0a0cdee9(arg);
  if (!local_2) {
    return fn_3deae465(local);
  }
  return local().catch((arg) => {
    if (arg instanceof clazz_6a117776 && arg.status === 404) {
      throw arg;
    }
    return local_2;
  });
}
const local_45ecb1b2 = () => fn_3deae465(() => fn_b9a68203("/trends"));
async function fn_ef9b9acc(arg, arg_2, arg_3) {
  return fn_3deae465(async () => {
    try {
      return await fn_b9a68203("/vote", {
        v: arg,
        at: arg_2,
        ...(arg_3 ? {} : await fn_b5154b03()),
      });
    } catch (error) {
      if (error instanceof clazz_6a117776 && error.status === 409) {
        return fn_b9a68203("/vote", {
          v: arg,
          at: arg_2,
          ...(await fn_b5154b03()),
        });
      }
      throw error;
    }
  });
}
const local_ea22df15 = (arg, arg_2, arg_3) =>
  fn_3deae465(async () =>
    fn_b9a68203("", {
      v: arg,
      text: arg_2,
      face: arg_3,
      ...(await fn_b5154b03()),
    }),
  );
const local_f6b99e68 = () => fn_3deae465(() => fn_b9a68203("/faces"));
const local_7ee0c6be = (arg, arg_2) =>
  fn_3deae465(() =>
    fn_b9a68203(`/${arg}/report`, {
      reason: arg_2,
    }),
  );
const local_92627a4f = (arg, arg_2) =>
  fn_b9a68203(`/${arg}/like`, {
    on: arg_2,
  });
const local_41d862cb = (arg, arg_2, arg_3) =>
  fn_b9a68203("/moderation/ban", {
    id: arg,
    on: arg_2,
    hide: arg_3,
  });
const local_6823733e = (arg, arg_2) =>
  fn_b9a68203("/moderation", {
    id: arg,
    state: arg_2,
  });
const local_3e6f60be = (arg) => fn_b9a68203(`/scores?v=${arg.join(",")}`);
function fn_460b1066(arg, arg_2 = "", ...arg_3) {
  let local = document.createElement(arg);
  if (arg_2) {
    local.className = arg_2;
  }
  local.append(...arg_3);
  return local;
}
const local_85baf7a7 = "http://www.w3.org/2000/svg";
function fn_bebb22bf(arg, arg_2 = 24) {
  let local = document.createElementNS(local_85baf7a7, "svg");
  local.setAttribute("viewBox", "0 0 24 24");
  local.setAttribute("width", String(arg_2));
  local.setAttribute("height", String(arg_2));
  local.setAttribute("fill", "currentColor");
  let local_2 = document.createElementNS(local_85baf7a7, "path");
  local_2.setAttribute("d", arg);
  local.append(local_2);
  return local;
}
function fn_807f687d(arg, arg_2, ...arg_3) {
  let local = fn_460b1066("button", arg, ...arg_3);
  local.type = "button";
  local.setAttribute("aria-label", arg_2);
  return local;
}
const local_62cac851 = {
  star: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
  next: "M9.71 18.71l-1.42-1.42 5.3-5.29-5.3-5.29 1.42-1.42 6.7 6.71z",
  play: "M8 5v14l11-7z",
  share:
    "M15 5.63 20.66 12 15 18.37V14h-1c-3.96 0-7.14 1-9.75 3.09 1.84-4.07 5.11-6.4 9.89-7.1l.86-.13V5.63M14 3v6C6.22 10.13 3.11 15.33 2 21c2.78-3.97 6.44-6 12-6v6l8-9-8-9z",
  send: "M4.01,4.62l14.12,7.07l-3.06-0.66L4,8.64L4.01,4.62 M18.13,12.32L4.01,19.38L4,15.36l11.07-2.39L18.13,12.32 M3.01,3L3,9.44 L14.86,12L3,14.56L3.01,21L21,12L3.01,3L3.01,3z",
  like: "M9.221 1.795a1 1 0 011.109-.656l1.04.173a4 4 0 013.252 4.784L14 9h4.061a3.664 3.664 0 013.576 2.868A3.68 3.68 0 0121 14.85l.02.087A3.815 3.815 0 0120 18.5v.043l-.01.227a2.82 2.82 0 01-.135.663l-.106.282A3.754 3.754 0 0116.295 22h-3.606l-.392-.007a12.002 12.002 0 01-5.223-1.388l-.343-.189-.27-.154a2.005 2.005 0 00-.863-.26l-.13-.004H3.5a1.5 1.5 0 01-1.5-1.5V12.5A1.5 1.5 0 013.5 11h1.79l.157-.013a1 1 0 00.724-.512l.063-.145 2.987-8.535Zm-1.1 9.196A3 3 0 015.29 13H4v4.998h1.468a4 4 0 011.986.528l.27.155.285.157A10 10 0 0012.69 20h3.606c.754 0 1.424-.483 1.663-1.2l.03-.126a.819.819 0 00.012-.131v-.872l.587-.586c.388-.388.577-.927.523-1.465l-.038-.23-.02-.087-.21-.9.55-.744A1.663 1.663 0 0018.061 11H14a2.002 2.002 0 01-1.956-2.418l.623-2.904a2 2 0 00-1.626-2.392l-.21-.035-2.71 7.741Z",
  liked:
    "M9.221 1.795a1 1 0 011.109-.656l1.04.173a4 4 0 013.252 4.784L14 9h4.061a3.664 3.664 0 013.576 2.868A3.68 3.68 0 0121 14.85l.02.087A3.815 3.815 0 0120 18.5v.043l-.01.227a2.82 2.82 0 01-.135.663l-.106.282A3.754 3.754 0 0116.295 22h-3.606l-.392-.007a12.002 12.002 0 01-5.223-1.388l-.343-.189-.27-.154a2.005 2.005 0 00-.863-.26l-.13-.004H3.5a1.5 1.5 0 01-1.5-1.5V12.5A1.5 1.5 0 013.5 11h1.79l.157-.013a1 1 0 00.724-.512l.063-.145 2.987-8.535Z",
  flag: "m4 2.999-.146.073A1.55 1.55 0 003 4.454v16.545a1 1 0 102 0v-6.491a7.26 7.26 0 016.248.115l.752.376a8.94 8.94 0 008 0l.145-.073c.524-.262.855-.797.855-1.382V4.458a1.21 1.21 0 00-1.752-1.083 7.26 7.26 0 01-6.496 0L12 2.999a8.94 8.94 0 00-8 0Zm7.105 1.79v-.002l.752.376A9.26 9.26 0 0019 5.641v7.62a6.95 6.95 0 01-6.105-.052l-.752-.376A9.261 9.261 0 005 12.355v-7.62a6.94 6.94 0 016.105.054Z",
  flagged:
    "m4 2.999-.146.073A1.55 1.55 0 003 4.454v16.545a1 1 0 102 0v-6.491a7.26 7.26 0 016.248.115l.752.376a8.94 8.94 0 008 0l.145-.073c.524-.262.855-.797.855-1.382V4.458a1.21 1.21 0 00-1.752-1.083 7.26 7.26 0 01-6.496 0L12 2.999a8.94 8.94 0 00-8 0Z",
};
const local_139b9aa8 = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
function fn_2667a523(arg) {
  let local = Math.max(0, Math.round(arg));
  let [local_2, local_3, local_4] = [
    Math.floor(local / 3600),
    Math.floor(local / 60) % 60,
    local % 60,
  ];
  let local_5 = String(local_4).padStart(2, "0");
  if (local_2) {
    return `${local_2}:${String(local_3).padStart(2, "0")}:${local_5}`;
  }
  return `${local_3}:${local_5}`;
}
const local_7e9f1383 = (arg) => arg.toLocaleString("ru-RU");
const local_fde36742 = new Intl.PluralRules("ru-RU");
const local_a0e77ef6 = {
  one: "оценка",
  few: "оценки",
};
const local_501b7e76 = (arg) =>
  `${local_7e9f1383(arg)} ${local_a0e77ef6[local_fde36742.select(arg)] ?? "оценок"}`;
const local_c5115272 = (arg) => `${Math.round(arg)}%`;
const local_6020029a = new Intl.RelativeTimeFormat("ru-RU", {
  numeric: "auto",
});
const local_fd328c4c = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];
function fn_253feb9a(arg, arg_2 = Date.now()) {
  let local = (arg_2 - arg) / 1000;
  let [local_2, local_3] = local_fd328c4c.find(([, arg]) => local >= arg) ?? [];
  if (local_2 && local_3) {
    return local_6020029a.format(-Math.floor(local / local_3), local_2);
  }
  return "только что";
}
const local_29ae7c78 = /\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b/g;
function fn_b3b59047(arg, arg_2) {
  return [...arg.matchAll(local_29ae7c78)]
    .map((arg) => ({
      code: arg[0],
      index: arg.index,
      at: arg[0].split(":").reduce((arg, arg_2) => arg * 60 + Number(arg_2), 0),
    }))
    .filter(({ at: arg }) => arg <= arg_2);
}
function fn_3f5ba14e(arg, arg_2) {
  let local = `ne:${arg}`;
  let local_2 = arg_2;
  try {
    let local = JSON.parse(localStorage.getItem(local) ?? "null");
    if (local && typeof local === "object") {
      local_2 = local;
    }
  } catch {}
  return {
    get value() {
      return local_2;
    },
    set value(arg) {
      local_2 = arg;
    },
    save() {
      try {
        localStorage.setItem(local, JSON.stringify(local_2));
      } catch {}
    },
  };
}
const local_ee70dc1f = local_f6b99e68().catch(() => []);
const local_22ced0fb = fn_3f5ba14e("reviews-face", {});
function fn_799247e7(arg) {
  let local = fn_460b1066("span", arg);
  local.ariaHidden = "true";
  return local;
}
function fn_4d2a4374(arg, arg_2) {
  let local = fn_799247e7("ne-review-face");
  local_ee70dc1f.then((arg) => {
    local.textContent =
      arg ?? arg[parseInt(arg_2.slice(0, 8), 16) % arg.length] ?? "";
  });
  return local;
}
class clazz_80e5f26c {
  current = fn_799247e7("ne-face");
  toggle = fn_807f687d("ne-face-pick", "Эмодзи", this.current);
  list = fn_460b1066("div", "ne-face-list");
  face;
  constructor() {
    this.toggle.hidden = true;
    this.toggle.setAttribute("aria-expanded", "false");
    this.toggle.addEventListener("click", () =>
      this.open(this.toggle.getAttribute("aria-expanded") !== "true"),
    );
    local_ee70dc1f.then((arg) => this.fill(arg));
  }
  fill(arg) {
    if (!arg.length) {
      return;
    }
    let local = local_22ced0fb.value.face;
    this.choose(
      local && arg.includes(local)
        ? local
        : arg[Math.floor(Math.random() * arg.length)],
    );
    let local_2 = fn_460b1066("div", "ne-face-grid");
    for (let local of arg) {
      let local = fn_799247e7("ne-face");
      local.textContent = local;
      let local_2 = fn_807f687d("ne-face-option", local, local);
      local_2.dataset.face = local;
      local_2.setAttribute("aria-pressed", String(local === this.face));
      local_2.addEventListener("click", () => {
        this.choose(local);
        this.open(false);
      });
      local_2.append(local_2);
    }
    this.list.append(local_2);
    this.toggle.hidden = false;
  }
  choose(arg) {
    this.face = arg;
    this.current.textContent = arg;
    local_22ced0fb.value = {
      face: arg,
    };
    local_22ced0fb.save();
    for (let local of this.list.querySelectorAll("[data-face]")) {
      local.setAttribute("aria-pressed", String(local.dataset.face === arg));
    }
    if (!local_139b9aa8()) {
      this.current.animate(
        [
          {
            scale: 0.8,
            opacity: 0.4,
          },
          {
            scale: 1,
            opacity: 1,
          },
        ],
        {
          duration: 200,
          easing: "ease-out",
        },
      );
    }
  }
  open(arg) {
    this.toggle.setAttribute("aria-expanded", String(arg));
    this.list.toggleAttribute("data-open", arg);
  }
}
function fn_907924ce(arg, arg_2) {
  let local = fn_460b1066("img", arg);
  local.referrerPolicy = "no-referrer";
  local.alt = "";
  local.src = arg_2;
  return local;
}
const local_b7a4d608 = ["maxresdefault", "hq720", "hqdefault"];
function fn_165667a8(arg) {
  let local = new Image();
  local.referrerPolicy = "no-referrer";
  return new Promise((arg) => {
    local.onload = () => arg(local.naturalWidth > 120);
    local.onerror = () => arg(false);
    local.src = arg;
  });
}
async function fn_057b8408(arg) {
  for (let local of local_b7a4d608) {
    let local = `https://i.ytimg.com/vi/${arg}/${local}.jpg`;
    if (await fn_165667a8(local)) {
      return local;
    }
  }
}
function fn_9808dd8b(arg, arg_2, arg_3, arg_4) {
  arg.addEventListener("dragstart", (arg) => arg.preventDefault());
  arg.addEventListener("pointerdown", (arg) => {
    if (arg.button || !arg_2(arg)) {
      return;
    }
    let local = 0;
    let local_2 = false;
    let local_3 = (arg) => {
      local = arg.clientX - arg.clientX;
      if (!local_2 && Math.abs(local) > 6) {
        local_2 = true;
        arg.setPointerCapture(arg.pointerId);
        arg.setAttribute("data-dragging", "");
      }
      if (local_2) {
        arg_3(local);
      }
    };
    let local_4 = () => {
      arg.removeEventListener("pointermove", local_3);
      removeEventListener("pointerup", local_4);
      removeEventListener("pointercancel", local_4);
      arg.removeAttribute("data-dragging");
      if (!local_2) {
        return;
      }
      arg_4(local);
      let local = (arg) => {
        arg.preventDefault();
        arg.stopPropagation();
      };
      arg.addEventListener("click", local, {
        capture: true,
        once: true,
      });
      setTimeout(() =>
        arg.removeEventListener("click", local, {
          capture: true,
        }),
      );
    };
    arg.addEventListener("pointermove", local_3);
    addEventListener("pointerup", local_4);
    addEventListener("pointercancel", local_4);
  });
}
function fn_c9ddfc04(arg) {
  let local = 0;
  fn_9808dd8b(
    arg,
    (arg) => arg.pointerType === "mouse",
    (arg) => {
      if (!arg.hasAttribute("data-dragged")) {
        local = arg.scrollLeft;
        arg.setAttribute("data-dragged", "");
      }
      arg.scrollLeft = local - arg;
    },
    (arg) => {
      let local =
        (arg.firstElementChild?.offsetWidth ?? arg.clientWidth) +
        parseFloat(getComputedStyle(arg).columnGap || "0");
      let local_2 = arg.scrollLeft / local;
      arg.scrollTo({
        left: (arg < 0 ? Math.ceil(local_2) : Math.floor(local_2)) * local,
        behavior: "smooth",
      });
      let local_3 = () => arg.removeAttribute("data-dragged");
      arg.addEventListener("scrollend", local_3, {
        once: true,
      });
      setTimeout(local_3, 600);
    },
  );
}
function fn_e354b3cb(arg, arg_2) {
  fn_9808dd8b(
    arg,
    () => true,
    () => {},
    (arg) => Math.abs(arg) >= 48 && arg_2(arg < 0 ? 1 : -1),
  );
}
const local_cd5f4369 =
  "M14.29 18.71 7.59 12l6.7-6.71 1.42 1.42L10.41 12l5.3 5.29z";
const local_9eda629c = "Все";
const local_e652a109 = "Свернуть";
const local_ab9dc36a = (arg, arg_2) =>
  fn_807f687d(
    arg,
    arg_2 ? "Вперёд" : "Назад",
    fn_bebb22bf(arg_2 ? local_62cac851.next : local_cd5f4369),
  );
function fn_2d936719(arg, arg_2, arg_3) {
  let local = fn_460b1066("div", `ne-rail ne-rail-${arg_3}`, ...arg_2);
  let local_2 = local_ab9dc36a("ne-rail-arrow", false);
  let local_3 = local_ab9dc36a("ne-rail-arrow", true);
  local_2.dataset.side = "prev";
  let local_4 = fn_807f687d("ne-shelf-all", local_9eda629c, local_9eda629c);
  let local_5 = fn_460b1066(
    "section",
    "ne-shelf",
    fn_460b1066("header", "ne-shelf-head", arg, local_4),
    fn_460b1066("div", "ne-shelf-body", local, local_2, local_3),
  );
  let local_6 = () => {
    let local = local_5.hasAttribute("data-all");
    let local_2 = local.scrollWidth - local.clientWidth;
    local_2.hidden = local || local.scrollLeft < 4;
    local_3.hidden = local || local.scrollLeft > local_2 - 4;
    local_4.hidden = !local && local_2 < 4;
    let local_3 = local.querySelector(".ne-card-thumb, img");
    if (local_3) {
      local_5.style.setProperty(
        "--ne-arrow-y",
        `${local_3.offsetTop + local_3.offsetHeight / 2}px`,
      );
    }
  };
  let local_7 = (arg) =>
    local.scrollBy({
      left: arg * local.clientWidth,
      behavior: "smooth",
    });
  local_2.addEventListener("click", () => local_7(-1));
  local_3.addEventListener("click", () => local_7(1));
  local_4.addEventListener("click", () => {
    let local = local_5.toggleAttribute("data-all");
    local_4.textContent = local ? local_e652a109 : local_9eda629c;
    local_4.setAttribute("aria-label", local_4.textContent);
    local.scrollLeft = 0;
    local_6();
  });
  local.addEventListener("scroll", local_6, {
    passive: true,
  });
  fn_c9ddfc04(local);
  new ResizeObserver(local_6).observe(local);
  return local_5;
}
const local_f06debfc_3 = 5;
const local_62ef9883 = 100 / local_f06debfc_3;
const local_f06debfc_4 = 70;
const local_395936d7 = [
  "",
  "Ужасно",
  "Плохо",
  "Нормально",
  "Хорошо",
  "Отлично",
];
const local_e705b6fe = "Поставьте оценку";
const local_143e36f9 = (arg) => arg * local_62ef9883;
const local_829a5f06 = (arg) =>
  Math.min(
    Math.max(Math.floor((arg + 10) / local_62ef9883), 1),
    local_f06debfc_3,
  );
function fn_99d620c5(arg, arg_2) {
  let local = (arg) =>
    fn_460b1066(
      "span",
      arg,
      ...Array.from(
        {
          length: local_f06debfc_3,
        },
        () => fn_bebb22bf(local_62cac851.star, arg_2),
      ),
    );
  let local_2 = fn_460b1066(
    "span",
    "ne-star-row",
    local("ne-star-row-back"),
    local("ne-star-row-front"),
  );
  local_2.style.setProperty("--at", `${arg}%`);
  return local_2;
}
function fn_55d5fdb2(arg) {
  if (local_139b9aa8()) {
    return;
  }
  arg.animate(
    [
      {
        transform: "scale(0.8)",
      },
      {
        transform: "scale(1.25)",
        offset: 0.4,
      },
      {
        transform: "scale(0.96)",
        offset: 0.75,
      },
      {
        transform: "none",
      },
    ],
    {
      duration: 420,
      easing: "cubic-bezier(0.33, 1, 0.68, 1)",
    },
  );
}
class clazz_afb3254d {
  element = fn_460b1066("div", "ne-stars");
  word = fn_460b1066("span", "ne-stars-word", local_e705b6fe);
  stars;
  chosen = 0;
  constructor(arg) {
    this.stars = Array.from(
      {
        length: local_f06debfc_3,
      },
      (arg, arg_2) =>
        fn_807f687d(
          "ne-star",
          `${arg_2 + 1} из ${local_f06debfc_3}`,
          fn_bebb22bf(local_62cac851.star, 36),
        ),
    );
    this.element.append(...this.stars);
    this.stars.forEach((arg, arg_2) => {
      arg.addEventListener("click", () => {
        this.show(local_143e36f9(arg_2 + 1));
        fn_55d5fdb2(arg.firstElementChild);
        arg(arg_2 + 1);
      });
      arg.addEventListener(
        "pointerenter",
        (arg) =>
          arg.pointerType === "mouse" && this.mark("data-hover", arg_2 + 1),
      );
    });
    this.element.addEventListener("pointerleave", () =>
      this.mark("data-hover", 0),
    );
    this.word.setAttribute("aria-live", "polite");
  }
  mark(arg, arg_2) {
    this.stars.forEach((arg, arg_2) => {
      arg.toggleAttribute(arg, arg_2 < arg_2);
      if (arg === "data-hover") {
        arg.toggleAttribute("data-pointed", arg_2 === arg_2 - 1);
      }
    });
    this.element.toggleAttribute(arg, arg_2 > 0);
    let local = arg === "data-hover" && arg_2 ? arg_2 : this.chosen;
    this.word.textContent = local_395936d7[local] || local_e705b6fe;
    this.word.dataset.stars = String(local);
  }
  show(arg) {
    this.chosen = arg === null ? 0 : Math.round(arg / local_62ef9883);
    this.mark("data-on", this.chosen);
  }
  wave() {
    this.stars.forEach((arg, arg_2) =>
      arg.firstElementChild.animate(
        [
          {
            color: "var(--ne-star-off)",
            scale: 1,
          },
          {
            color: "var(--ne-star)",
            scale: 1.12,
          },
          {
            color: "var(--ne-star-off)",
            scale: 1,
          },
        ],
        {
          duration: 560,
          delay: arg_2 * local_f06debfc_4,
          easing: "ease-in-out",
        },
      ),
    );
  }
}
class clazz_45308e4f {
  onPick;
  element = fn_460b1066("div", "ne-bars");
  rows = Array.from(
    {
      length: local_f06debfc_3,
    },
    (arg, arg_2) => {
      let local = fn_460b1066("span", "ne-bar-fill");
      let local_2 = fn_460b1066("span", "ne-bar-count");
      let local_3 = fn_807f687d(
        "ne-bar",
        `Рецензии на ${arg_2 + 1} из ${local_f06debfc_3}`,
        local_2,
        fn_460b1066("span", "ne-bar-track", local),
        fn_460b1066(
          "span",
          "ne-bar-label",
          String(arg_2 + 1),
          fn_bebb22bf(local_62cac851.star, 12),
        ),
      );
      local_3.setAttribute("aria-pressed", "false");
      local_3.addEventListener("click", () => this.onPick(arg_2 + 1));
      this.element.append(local_3);
      return {
        row: local_3,
        fill: local,
        count: local_2,
      };
    },
  );
  constructor(arg) {
    this.onPick = arg;
  }
  pick(arg) {
    this.rows.forEach(({ row: arg }, arg_2) =>
      arg.setAttribute("aria-pressed", String(arg_2 + 1 === arg)),
    );
    this.element.toggleAttribute("data-picked", arg > 0);
  }
  show(arg) {
    let local = Math.max(1, ...arg);
    this.rows.forEach(({ fill: arg, count: arg_2 }, arg_3) => {
      arg.style.setProperty("--share", String((arg[arg_3] ?? 0) / local));
      arg_2.textContent = local_7e9f1383(arg[arg_3] ?? 0);
    });
  }
}
const local_a42174c8 = "Рецензия дня";
const local_f72026d6 = "Смотреть";
const local_1d2babd0 = "Зритель";
const local_f06debfc_5 = 7000;
function fn_0846c718(arg) {
  let local = fn_907924ce(
    "",
    local_2293605f(arg)
      ? `/events/reviews/posters/${arg}.webp`
      : local_d72aa3ff(arg),
  );
  if (!local_2293605f(arg)) {
    fn_057b8408(arg).then((arg) => arg && (local.src = arg));
  }
  return local;
}
function fn_992cadba(arg) {
  let local = arg.author
    ? [arg.author.name, arg.author.emoji].filter(Boolean).join("./entry-31.js")
    : local_1d2babd0;
  let local_2 = fn_460b1066("time", "", fn_253feb9a(arg.created));
  local_2.dateTime = new Date(arg.created).toISOString();
  return fn_460b1066(
    "span",
    "ne-reviewer",
    fn_4d2a4374(arg.face, arg.id),
    fn_460b1066("span", "", fn_460b1066("b", "", local), local_2),
  );
}
function fn_d8ea5174(arg) {
  let local = `/watch?v=${arg.id}`;
  let local_2 = fn_460b1066("a", "ne-hero-frame", fn_0846c718(arg.id));
  let local_3 = fn_460b1066("a", "ne-hero-title", arg.title);
  let local_4 = fn_460b1066(
    "a",
    "ne-hero-quote",
    fn_460b1066(
      "span",
      "ne-hero-quote-head",
      fn_992cadba(arg.review),
      fn_99d620c5(arg.review.at, 16),
    ),
    fn_460b1066("q", "", arg.review.text),
  );
  let local_5 = fn_460b1066(
    "a",
    "ne-hero-watch",
    fn_bebb22bf(local_62cac851.play, 24),
    local_f72026d6,
  );
  for (let local of [local_2, local_3, local_5]) {
    local.href = local;
    local.target = "_blank";
  }
  local_4.href = `${local}&r=${arg.review.id}`;
  local_4.target = "_blank";
  let local_6 = fn_460b1066(
    "span",
    "ne-hero-meta",
    arg.channel,
    fn_460b1066("span", "", "·"),
    fn_460b1066(
      "span",
      "ne-grade",
      fn_bebb22bf(local_62cac851.star, 16),
      local_c5115272(arg.score),
    ),
    fn_460b1066("span", "", "·"),
    local_501b7e76(arg.votes),
  );
  let local_7 = fn_460b1066(
    "div",
    "ne-hero-copy",
    fn_460b1066(
      "span",
      "ne-hero-label",
      fn_bebb22bf(local_62cac851.star, 18),
      local_a42174c8,
    ),
    local_3,
    local_6,
    local_4,
    local_5,
  );
  return fn_460b1066(
    "div",
    "ne-hero-slide",
    local_2,
    fn_460b1066("div", "ne-hero-veil"),
    local_7,
  );
}
function fn_4820a1c5(arg) {
  let local = arg.map((arg) => fn_d8ea5174(arg));
  let local_2 = local.map((arg, arg_2) => {
    let local = fn_460b1066("button", "ne-hero-bar", fn_460b1066("i"));
    local.type = "button";
    local.setAttribute("aria-label", `${local_a42174c8} ${arg_2 + 1}`);
    return local;
  });
  let local_3 = local_ab9dc36a("ne-hero-arrow", false);
  let local_4 = local_ab9dc36a("ne-hero-arrow", true);
  let local_5 = fn_460b1066(
    "div",
    "ne-hero-pager",
    ...local_2,
    fn_460b1066("span", "ne-hero-arrows", local_3, local_4),
  );
  local_5.hidden = local.length < 2;
  let local_6 = fn_460b1066("section", "ne-hero", ...local, local_5);
  let local_7 = 0;
  let local_8;
  let local_9 = (arg) => {
    local_7 = (arg + local.length) % local.length;
    local.forEach((arg, arg_2) =>
      arg.toggleAttribute("data-on", arg_2 === local_7),
    );
    local_2.forEach((arg, arg_2) => {
      arg.toggleAttribute("data-on", arg_2 === local_7);
      arg.toggleAttribute("data-done", arg_2 < local_7);
    });
    local_8?.cancel();
    if (local_139b9aa8() || local.length < 2) {
      return;
    }
    local_8 = local_2[local_7].firstElementChild.animate(
      [
        {
          width: "0",
        },
        {
          width: "100%",
        },
      ],
      {
        duration: local_f06debfc_5,
      },
    );
    local_8.onfinish = () => {
      if (local_6.isConnected && local_6.offsetParent) {
        return local_9(local_7 + 1);
      }
      return local_8?.play();
    };
  };
  local_2.forEach((arg, arg_2) =>
    arg.addEventListener("click", () => local_9(arg_2)),
  );
  local_3.addEventListener("click", () => local_9(local_7 - 1));
  local_4.addEventListener("click", () => local_9(local_7 + 1));
  if (local.length > 1) {
    fn_e354b3cb(local_6, (arg) => local_9(local_7 + arg));
  }
  local_6.addEventListener("pointerenter", () => local_8?.pause());
  local_6.addEventListener("pointerleave", () => local_8?.play());
  if (local.length) {
    local_9(0);
  }
  return local_6;
}
const local_78d0027b = (arg) => arg.filter((arg) => Boolean(arg.review));
function fn_03ffd33b(arg) {
  let local = new Map();
  for (let { channel: local, score: local_2, votes: local_3 } of arg) {
    let local = local.get(local) ?? {
      points: 0,
      votes: 0,
    };
    local.set(local, {
      points: local.points + local_2 * local_3,
      votes: local.votes + local_3,
    });
  }
  return [...local]
    .map(([arg, { points: arg_2, votes: arg_3 }]) => ({
      name: arg,
      score: Math.round(arg_2 / arg_3),
      votes: arg_3,
    }))
    .sort((arg, arg_2) => arg_2.votes - arg.votes);
}
function fn_63192336(arg) {
  let local = local_78d0027b(arg);
  return {
    hero: local.slice(0, 4),
    top: arg.slice(0, 5),
    fresh: [...local].sort(
      (arg, arg_2) => arg_2.review.created - arg.review.created,
    ),
    best: arg
      .filter(({ score: arg }) => arg >= 80)
      .sort((arg, arg_2) => arg_2.score - arg.score || arg_2.votes - arg.votes),
    panned: local
      .filter(({ score: arg, review: arg_2 }) => arg_2.at <= 40 || arg < 50)
      .slice(0, 4),
    channels: fn_03ffd33b(arg),
  };
}
const local_fd2c138f = Date.parse("2027-03-01T00:00:00+03:00");
const local_d55aef57 =
  "https://yatz.ru/?utm_source=neyoutube&utm_medium=easter-egg&utm_campaign=";
function fn_c9f8eb56(arg = "watch") {
  if (Date.now() >= local_fd2c138f) {
    return;
  }
  let local = fn_460b1066("img", "ne-yatz-logo");
  local.src = "./assets/logo-white.svg";
  local.alt = "YATZ";
  let local_2 = fn_460b1066(
    "a",
    "ne-yatz",
    fn_460b1066("span", "ne-yatz-picture", local),
    fn_460b1066(
      "span",
      "ne-yatz-text",
      fn_460b1066("b", "", "Премия YATZ 2026"),
      fn_460b1066("span", "", "Реклама · yatz.ru"),
    ),
  );
  local_2.href = local_d55aef57 + arg;
  local_2.target = "_blank";
  local_2.rel = "noopener";
  return local_2;
}
const local_568dc09e = "M4 10v11h6v-7h4v7h6V10l-8-7z";
const local_a5b63d51 =
  "M15.97 2.615 12 4.998 8.03 2.615a2 2 0 00-2.06 0l-5 3A2 2 0 000 7.33v7.34a2 2 0 00.97 1.715l10 6c.634.38 1.426.38 2.06 0l10-6A1.998 1.998 0 0024 14.67V7.33a2 2 0 00-.97-1.715l-5-3a2 2 0 00-2.06 0ZM12 7.33l5-3 5 3v7.34l-10 6-10-6V7.33l5-3 5 3ZM7 7.5a1 1 0 00-1 1v1.502H4.5a1 1 0 000 2H6V13.5a1 1 0 102 0v-1.498h1.5a1 1 0 000-2H8V8.5a1 1 0 00-1-1Zm11.5 1.502a1.5 1.5 0 100 3 1.5 1.5 0 000-3Zm-4 2a1.5 1.5 0 100 3 1.5 1.5 0 000-3Z";
const local_436789e6 =
  "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 19a9 9 0 1 1 0-18 9 9 0 0 1 0 18zm.5-14H11v6l5.2 3.2.8-1.3-4.5-2.7V7z";
const local_8a1fb1aa = "Королевская битва";
const local_5ab7e702 = [
  ["fresh", "Свежие рецензии", local_436789e6],
  ["best", "Высокие оценки", local_62cac851.star],
  ["panned", "Не зашло", local_62cac851.like],
  ["more", "Ещё ролики", local_62cac851.play],
];
const local_61408e8c = (arg, arg_2, arg_3 = arg) =>
  fn_807f687d(
    "ne-guide-item",
    arg,
    arg_2,
    fn_460b1066("span", "ne-guide-label", arg),
    fn_460b1066("span", "ne-guide-short", arg_3),
  );
const local_cca319c9 = (arg, arg_2) => {
  if (arg_2) {
    return arg.setAttribute("aria-current", "page");
  }
  return arg.removeAttribute("aria-current");
};
class clazz_8d79eade {
  element = fn_460b1066("nav", "ne-guide");
  home;
  parts = new Map();
  channel;
  constructor(arg) {
    this.home = local_61408e8c("Главная", fn_bebb22bf(local_568dc09e));
    this.home.addEventListener("click", arg.home);
    let local = local_5ab7e702.map(([arg, arg_2, arg_3]) => {
      let local = fn_bebb22bf(arg_3);
      if (arg === "panned") {
        local.classList.add("ne-guide-down");
      }
      let local_2 = local_61408e8c(
        arg_2,
        local,
        arg_2.split("./entry-31.js")[0],
      );
      local_2.addEventListener("click", () => arg.jump(arg));
      this.parts.set(arg, local_2);
      return local_2;
    });
    let local_2 = fn_460b1066(
      "a",
      "ne-guide-item",
      fn_bebb22bf(local_a5b63d51),
      fn_460b1066("span", "ne-guide-label", local_8a1fb1aa),
      fn_460b1066("span", "ne-guide-short", "Битва"),
    );
    local_2.href = "./site/index.html";
    let local_3 = fn_c9f8eb56("guide");
    this.element.append(
      this.home,
      ...local,
      local_2,
      ...(local_3
        ? [fn_460b1066("div", "ne-guide-rest", fn_460b1066("hr"), local_3)]
        : []),
    );
  }
  show(arg, arg_2) {
    this.channel = arg;
    for (let [local, local_2] of this.parts) {
      local_2.hidden = !arg_2.has(local);
    }
    this.at(undefined);
  }
  at(arg) {
    local_cca319c9(this.home, !this.channel && !arg);
    for (let [local, local_2] of this.parts) {
      local_cca319c9(local_2, local === arg);
    }
  }
}
const local_6060c673 = "./site/feed/trending.html";
const local_f06debfc_6 = 24;
const local_9403ca75 = "Главная";
const local_ec999ec5 = {
  offline: "Нет соединения",
  all: "Все",
  top: "Сейчас в топе",
  fresh: "Свежие рецензии",
  best: "Высокие оценки",
  panned: "Не зашло",
  channels: "Каналы",
  more: "Ещё ролики",
  first: "Оцените первым",
  unrated: "Пока без оценок",
};
const local_b2dac648 = new Map(
  local_d5be3a2b.channels.flatMap(({ handle: arg, name: arg_2 }) =>
    [arg_2, arg].map((arg) => [
      arg,
      `/events/reviews/avatars/${arg.toLowerCase()}.webp`,
    ]),
  ),
);
function fn_0c1cabed(arg, arg_2 = 16) {
  let local = fn_460b1066(
    "span",
    "ne-grade",
    fn_bebb22bf(local_62cac851.star, arg_2),
    local_c5115272(arg),
  );
  local.toggleAttribute("data-low", arg < 50);
  return local;
}
function fn_9a540609(arg, arg_2) {
  let local = fn_907924ce("", local_d72aa3ff(arg.id));
  local.loading = "lazy";
  local.decoding = "async";
  let local_2 = fn_460b1066("span", "ne-card-thumb", local);
  if (arg_2 && arg.score !== undefined) {
    local_2.append(fn_0c1cabed(arg.score, 18));
  }
  if (arg.seconds) {
    local_2.append(
      fn_460b1066("span", "ne-card-time", fn_2667a523(arg.seconds)),
    );
  }
  return local_2;
}
const local_2c4cc3ff = (arg, ...arg_2) => fn_460b1066("a", arg, ...arg_2);
function fn_ed0b4842(arg) {
  let local = fn_9a540609(arg, true);
  let local_2 = fn_460b1066(
    "span",
    "ne-trend-meta",
    arg.channel,
    arg.votes ? ` · ${local_501b7e76(arg.votes)}` : "",
  );
  let local_3 = local_2c4cc3ff(
    "ne-trend",
    local,
    fn_460b1066("span", "ne-trend-title", arg.title),
    local_2,
  );
  if (arg.score === undefined) {
    local_3.append(
      fn_460b1066(
        "span",
        "ne-trend-first",
        fn_99d620c5(0, 18),
        local_ec999ec5.first,
      ),
    );
  }
  local_3.href = `/watch?v=${arg.id}`;
  local_3.target = "_blank";
  return local_3;
}
function fn_46953983(arg, arg_2) {
  let local = fn_9a540609(arg, arg_2 === "ne-panned");
  let local_2 = local_2c4cc3ff(
    arg_2,
    local,
    fn_460b1066(
      "span",
      "ne-review-card-head",
      fn_992cadba(arg.review),
      fn_99d620c5(arg.review.at, 16),
    ),
    fn_460b1066("span", "ne-review-card-text", arg.review.text),
    fn_460b1066("span", "ne-review-card-video", arg.title),
  );
  local_2.href = `/watch?v=${arg.id}&r=${arg.review.id}`;
  local_2.target = "_blank";
  return local_2;
}
function fn_8847af2b(arg) {
  let local = arg.map((arg, arg_2) => {
    let local = fn_9a540609(arg, false);
    let local_2 = fn_460b1066("span", "ne-top-n", String(arg_2 + 1));
    let local_3 = fn_460b1066(
      "span",
      "ne-top-about",
      fn_460b1066("span", "ne-trend-title", arg.title),
      fn_460b1066(
        "span",
        "ne-trend-meta",
        fn_0c1cabed(arg.score, 14),
        fn_460b1066("span", "", "·"),
        local_501b7e76(arg.votes),
      ),
    );
    let local_4 = arg_2
      ? local_2c4cc3ff("ne-top-row", local_2, local, local_3)
      : local_2c4cc3ff("ne-top-lead", local);
    if (!arg_2) {
      local.append(fn_460b1066("span", "ne-top-lead-copy", local_2, local_3));
    }
    local_4.href = `/watch?v=${arg.id}`;
    local_4.target = "_blank";
    return local_4;
  });
  return fn_460b1066(
    "section",
    "ne-top",
    fn_460b1066("h2", "", local_ec999ec5.top),
    ...local,
  );
}
function fn_5a0887ad(arg, arg_2) {
  let local = local_b2dac648.get(arg.name);
  let local_2 = local
    ? fn_907924ce("ne-channel-face", local)
    : fn_460b1066(
        "span",
        "ne-channel-face",
        arg.name.trim()[0]?.toUpperCase() ?? "",
      );
  let local_3 = fn_807f687d(
    "ne-channel-card",
    arg.name,
    local_2,
    fn_460b1066("b", "", arg.name),
    fn_0c1cabed(arg.score),
    fn_460b1066("span", "ne-trend-meta", local_501b7e76(arg.votes)),
  );
  local_3.addEventListener("click", () => arg_2(arg.name));
  return local_3;
}
const local_aa9263b3 = (arg, arg_2, arg_3 = "") =>
  fn_460b1066(
    "h2",
    arg_3,
    arg,
    ...(arg_2 ? [fn_460b1066("span", "ne-shelf-count", String(arg_2))] : []),
  );
async function fn_8c799690() {
  document.title = local_136a9cb9(local_9403ca75);
  document.documentElement.setAttribute("data-ne-show", "");
  fn_0f63795c(false);
  let local = fn_460b1066("div", "ne-chips");
  let local_2 = fn_460b1066(
    "div",
    "ne-home",
    fn_460b1066("div", "ne-home-skeleton"),
  );
  let local_3 = fn_460b1066("div", "ne-trends-body", local, local_2);
  let local_4 = fn_460b1066(
    "main",
    "ne-show ne-trends",
    fn_460b1066("div", "ne-show-backdrop"),
    local_3,
  );
  document.querySelector("#page-manager").append(local_4);
  let local_5 = await local_45ecb1b2().catch(() => {});
  if (!local_5) {
    return fn_02908f21(local_ec999ec5.offline);
  }
  for (let { channel: local, avatar: local_2 } of local_5.videos) {
    if (local_2 && !local_b2dac648.has(local)) {
      local_b2dac648.set(local, local_2);
    }
  }
  let local_6 = new Set([
    ...local_5.videos.map((arg) => arg.id),
    ...local_5.blocked,
  ]);
  let local_7 = local_45961ac2.filter((arg) => !local_6.has(arg.id));
  let local_8 = [
    ...new Set([
      ...fn_63192336(local_5.videos).channels.map(({ name: arg }) => arg),
      ...local_7.map(({ channel: arg }) => arg),
    ]),
  ];
  let local_9 = [local_ec999ec5.all, ...local_8].map((arg, arg_2) => {
    let local = fn_807f687d("ne-chip", arg, arg);
    local.setAttribute("aria-pressed", String(arg_2 === 0));
    local.addEventListener("click", () => fn(arg_2 ? arg : undefined));
    return local;
  });
  local.append(...local_9);
  let local_10 = new clazz_8d79eade({
    home: () => {
      fn(undefined);
      scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
    jump: (arg) =>
      local_2.querySelector(`[data-part="${arg}"]`)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      }),
  });
  local_4.insertBefore(local_10.element, local_3);
  let local_11 = () => {
    let local = [...local_2.querySelectorAll("[data-part]")].filter(
      (arg) => arg.getBoundingClientRect().top <= innerHeight / 3,
    );
    local_10.at(local.at(-1)?.dataset.part);
  };
  addEventListener("scroll", local_11, {
    passive: true,
  });
  let local_12;
  function fn(arg) {
    for (let local of local_9) {
      local.setAttribute(
        "aria-pressed",
        String(local.textContent === (arg ?? local_ec999ec5.all)),
      );
    }
    if (arg) {
      local_9
        .find((arg) => arg.textContent === arg)
        ?.scrollIntoView({
          block: "nearest",
          inline: "center",
        });
    }
    let local = fn_63192336(
      arg
        ? local_5.videos.filter((arg) => arg.channel === arg)
        : local_5.videos,
    );
    let local_2 = [];
    let local_3 = (arg, arg_2) => {
      arg_2.dataset.part = arg;
      local_2.push(arg_2);
    };
    if (local.hero.length || local.top.length) {
      local_2.push(
        fn_460b1066(
          "div",
          "ne-home-top",
          ...(local.hero.length ? [fn_4820a1c5(local.hero)] : []),
          fn_8847af2b(local.top),
        ),
      );
    }
    if (local.fresh.length) {
      local_3(
        "fresh",
        fn_2d936719(
          local_aa9263b3(
            local_ec999ec5.fresh,
            local.fresh.length,
            "ne-trends-title",
          ),
          local.fresh.map((arg) => fn_46953983(arg, "ne-review-card")),
          "reviews",
        ),
      );
    }
    if (local.best.length) {
      local_3(
        "best",
        fn_2d936719(
          local_aa9263b3(local_ec999ec5.best, local.best.length),
          local.best.map((arg) => fn_ed0b4842(arg)),
          "videos",
        ),
      );
    }
    if (local.panned.length) {
      local_3(
        "panned",
        fn_460b1066(
          "section",
          "ne-panned-list",
          local_aa9263b3(local_ec999ec5.panned),
          fn_460b1066(
            "div",
            "",
            ...local.panned.map((arg) => fn_46953983(arg, "ne-panned")),
          ),
        ),
      );
    }
    if (!arg && local.channels.length) {
      local_2.push(
        fn_2d936719(
          local_aa9263b3(local_ec999ec5.channels),
          local.channels.map((arg) => fn_5a0887ad(arg, fn)),
          "channels",
        ),
      );
    }
    let local_4 = arg ? local_7.filter((arg) => arg.channel === arg) : local_7;
    let local_5 = fn_460b1066("div", "ne-trends-grid");
    if (local_4.length) {
      local_3(
        "more",
        fn_460b1066(
          "section",
          "",
          local_aa9263b3(local_ec999ec5.more),
          local_5,
        ),
      );
    }
    let local_6 = fn_460b1066("div", "ne-trends-end");
    local_2.replaceChildren(...local_2, local_6);
    local_10.show(
      arg,
      new Set(local_2.map((arg) => arg.dataset.part).filter(Boolean)),
    );
    local_12?.disconnect();
    let local_7 = 0;
    let local_8 = false;
    let local_9 = async () => {
      if (local_8 || local_7 >= local_4.length) {
        return;
      }
      local_8 = true;
      let local = local_4.slice(local_7, local_7 + local_f06debfc_6);
      let local_2 = await local_3e6f60be(local.map((arg) => arg.id)).catch(
        () => ({}),
      );
      local_5.append(
        ...local.map((arg) =>
          fn_ed0b4842({
            ...arg,
            score: local_2[arg.id],
          }),
        ),
      );
      local_7 += local.length;
      local_8 = false;
      if (local_7 >= local_4.length) {
        local_12?.disconnect();
      } else if (local_6.getBoundingClientRect().top < innerHeight * 2) {
        local_9();
      }
    };
    local_12 = new IntersectionObserver(
      (arg) => arg.some((arg) => arg.isIntersecting) && void local_9(),
      {
        rootMargin: "100% 0px",
      },
    );
    local_12.observe(local_6);
    local_9();
  }
  fn(undefined);
}
const local_4786b1b2 = "Рецензии, powered by ИТД";
const local_f06debfc_7 = 300;
function fn_0f63795c(arg) {
  let local = document.querySelector("ytd-masthead #start > #logo");
  if (!local) {
    return;
  }
  let local_2 = fn_460b1066("img", "ne-brand-itd");
  local_2.src = "./assets/itd-logo.svg";
  local_2.alt = "ИТД";
  let local_3 = fn_460b1066(
    "a",
    "ne-brand",
    fn_460b1066("span", "ne-brand-word", "Рецензии"),
    fn_460b1066("span", "ne-brand-by", "powered by", local_2),
  );
  local_3.ariaLabel = local_4786b1b2;
  local_3.href = local_6060c673;
  let local_4 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#fc0" d="${local_62cac851.star}"/></svg>`;
  for (let local of document.querySelectorAll("link[rel~=icon]")) {
    local.remove();
  }
  let local_5 = fn_460b1066("link");
  local_5.rel = "icon";
  local_5.href = `data:image/svg+xml,${encodeURIComponent(local_4)}`;
  document.head.append(local_5);
  let local_6 = () => {
    local.after(local_3);
    document.documentElement.setAttribute("data-ne-brand", "");
    if (arg) {
      local_3.animate(
        [
          {
            opacity: 0,
          },
          {
            opacity: 1,
          },
        ],
        {
          duration: local_f06debfc_7,
          easing: "ease-out",
        },
      );
    }
  };
  if (!arg) {
    return local_6();
  }
  let local_7 = [
    ...document.querySelectorAll(
      "ytd-masthead :is(#start > *, #voice-search-button, #end #buttons > *)",
    ),
  ].map((arg) =>
    arg.animate(
      [
        {
          opacity: 1,
        },
        {
          opacity: 0,
        },
      ],
      {
        duration: local_f06debfc_7,
        easing: "ease-out",
        fill: "forwards",
      },
    ),
  );
  Promise.all(local_7.map(({ finished: arg }) => arg)).then(() => {
    local_6();
    for (let local of local_7) {
      local.cancel();
    }
  });
}
var local_136a9cb9 = (arg) => `${arg} - ${local_4786b1b2}`;
const local_f06debfc_8 = 100;
const local_f06debfc_9 = 300;
const local_f06debfc_10 = 250;
const local_5eb1c810 = "Опубликовать";
class clazz_98b7e63c {
  element = fn_460b1066("form", "ne-composer");
  field = fn_460b1066("textarea");
  left = fn_460b1066("span", "ne-composer-left");
  submit = fn_807f687d("ne-composer-send", local_5eb1c810, local_5eb1c810);
  picker = new clazz_80e5f26c();
  constructor(arg) {
    this.field.placeholder = "Что скажете о ролике? От 100 символов";
    this.field.rows = 1;
    this.field.maxLength = local_f06debfc_9;
    this.field.enterKeyHint = "send";
    this.submit.type = "submit";
    this.element.append(
      this.picker.toggle,
      this.field,
      this.left,
      this.submit,
      this.picker.list,
    );
    this.field.addEventListener("focus", () => this.picker.open(false));
    this.field.addEventListener("input", () => this.draw());
    for (let local of ["keydown", "keypress", "keyup"]) {
      this.field.addEventListener(local, (arg) => arg.stopPropagation());
    }
    this.field.addEventListener("keydown", (arg) => {
      if (arg.key !== "Enter" || arg.isComposing) {
        return;
      }
      arg.preventDefault();
      this.element.requestSubmit();
    });
    this.element.addEventListener("submit", (arg) => {
      arg.preventDefault();
      if (this.length >= local_f06debfc_8) {
        this.send(arg);
      }
    });
    this.element.hidden = true;
    this.draw();
  }
  get text() {
    return this.field.value.trim();
  }
  get length() {
    return [...this.text.replace(/\s+/g, "./entry-31.js")].length;
  }
  async send(arg) {
    if (this.element.hasAttribute("data-busy")) {
      return;
    }
    this.element.toggleAttribute("data-busy", true);
    let local = await arg(this.text, this.picker.face);
    this.element.removeAttribute("data-busy");
    if (!local) {
      return;
    }
    this.field.value = "";
    this.draw();
    this.element.hidden = true;
  }
  draw() {
    let { length: local } = this;
    this.left.textContent =
      local && local < local_f06debfc_8
        ? `ещё ${local_f06debfc_8 - local}`
        : local >= local_f06debfc_10
          ? `${local_f06debfc_9 - local}`
          : "";
    this.submit.disabled = local < local_f06debfc_8;
    this.field.style.height = "auto";
    if (this.field.scrollHeight) {
      this.field.style.height = `${this.field.scrollHeight}px`;
    }
  }
}
const local_1408e4e6 = "ne:reviews-demo";
function fn_ea0b6230() {
  try {
    if (sessionStorage.getItem(local_1408e4e6)) {
      return false;
    }
    sessionStorage.setItem(local_1408e4e6, "1");
  } catch {}
  return true;
}
async function fn_c4af7cbf(arg) {
  if (local_139b9aa8() || !fn_ea0b6230()) {
    return;
  }
  let local = new AbortController();
  for (let local of ["pointerdown", "keydown", "wheel"]) {
    document.addEventListener(local, () => local.abort(), {
      capture: true,
      passive: true,
      signal: local.signal,
    });
  }
  await new Promise((arg) => setTimeout(arg, 900));
  if (!local.signal.aborted) {
    arg();
  }
  local.abort();
}
const local_b9e453af = "Нравится";
const local_f06debfc_11 = 6;
const local_46719457 = "cubic-bezier(0.2, 0, 0, 1)";
class clazz_ff919953 {
  element;
  thumb = fn_460b1066(
    "span",
    "ne-like-thumb",
    fn_bebb22bf(local_62cac851.like, 20),
    fn_bebb22bf(local_62cac851.liked, 20),
  );
  count = fn_460b1066("span", "ne-like-count");
  burst = fn_460b1066("span", "ne-like-burst");
  shown;
  constructor(arg) {
    for (let local = 0; local < local_f06debfc_11; local++) {
      this.burst.append(fn_460b1066("i"));
    }
    this.burst.ariaHidden = "true";
    this.element = fn_807f687d(
      "ne-like",
      local_b9e453af,
      this.thumb,
      this.burst,
      this.count,
    );
    this.element.setAttribute("aria-pressed", "false");
    this.element.addEventListener("click", arg);
  }
  show(arg, arg_2) {
    let local = arg_2 === "in" && !!arg.liked;
    let local_2 = this.shown;
    this.shown = {
      isLiked: local,
      likes: arg.likes,
    };
    this.element.hidden = arg_2 === "off";
    this.element.disabled = arg_2 === "in" && !!arg.own;
    this.element.setAttribute("aria-pressed", String(local));
    this.count.textContent = arg.likes ? local_7e9f1383(arg.likes) : "";
    if (!local_2 || local_139b9aa8() || this.element.hidden) {
      return;
    }
    if (local !== local_2.isLiked) {
      this.play(local);
    }
    if (arg.likes !== local_2.likes) {
      this.roll(arg.likes > local_2.likes);
    }
  }
  play(arg) {
    if (!arg) {
      this.thumb.animate(
        [
          {
            transform: "scale(0.85)",
          },
          {
            transform: "none",
          },
        ],
        {
          duration: 200,
          easing: local_46719457,
        },
      );
      return;
    }
    this.thumb.animate(
      [
        {
          transform: "none",
        },
        {
          transform: "rotate(-22deg) scale(1.3)",
          offset: 0.35,
        },
        {
          transform: "rotate(6deg) scale(0.95)",
          offset: 0.7,
        },
        {
          transform: "none",
        },
      ],
      {
        duration: 480,
        easing: "ease-out",
      },
    );
    [...this.burst.children].forEach((arg, arg_2) => {
      let local = (arg_2 / local_f06debfc_11) * Math.PI * 2 - Math.PI / 2;
      let [local_2, local_3] = [Math.cos(local) * 18, Math.sin(local) * 18];
      arg.animate(
        [
          {
            transform: "translate(0, 0) scale(0.4)",
            opacity: 0,
          },
          {
            transform: `translate(${local_2 * 0.6}px, ${local_3 * 0.6}px) scale(1)`,
            opacity: 1,
            offset: 0.3,
          },
          {
            transform: `translate(${local_2}px, ${local_3}px) scale(0.2)`,
            opacity: 0,
          },
        ],
        {
          duration: 450,
          delay: 60,
          easing: local_46719457,
        },
      );
    });
  }
  roll(arg) {
    let local = arg ? 10 : -10;
    this.count.animate(
      [
        {
          transform: `translateY(${local}px)`,
          opacity: 0,
        },
        {
          transform: "none",
          opacity: 1,
        },
      ],
      {
        duration: 220,
        easing: local_46719457,
      },
    );
  }
}
const local_e4000c6e = {
  spam: "Спам",
  insult: "Оскорбление",
  ads: "Реклама",
  adult: "18+",
  other: "Другое",
};
const local_f06debfc_12 = 4;
class clazz_e4691c29 {
  element = fn_460b1066("div", "ne-report-menu");
  pick;
  constructor() {
    this.element.popover = "auto";
    this.element.setAttribute("role", "menu");
    this.element.append(fn_460b1066("p", "ne-report-title", "Пожаловаться"));
    for (let [local, local_2] of Object.entries(local_e4000c6e)) {
      let local = fn_460b1066("button", "ne-report-item", local_2);
      local.type = "button";
      local.setAttribute("role", "menuitem");
      local.addEventListener("click", () => {
        this.element.hidePopover();
        this.pick?.(local);
      });
      this.element.append(local);
    }
    this.element.addEventListener("toggle", (arg) => {
      if (arg.newState === "closed") {
        this.pick = undefined;
      }
    });
    addEventListener(
      "scroll",
      () => this.element.matches(":popover-open") && this.element.hidePopover(),
      {
        passive: true,
      },
    );
    document.body.append(this.element);
  }
  open(arg, arg_2) {
    this.pick = arg_2;
    this.element.showPopover();
    let local = arg.getBoundingClientRect();
    let { offsetWidth: local_2, offsetHeight: local_3 } = this.element;
    let local_4 =
      local.bottom + local_f06debfc_12 + local_3 <= innerHeight
        ? local.bottom + local_f06debfc_12
        : local.top - local_f06debfc_12 - local_3;
    this.element.style.top = `${Math.max(local_f06debfc_12, local_4)}px`;
    this.element.style.left = `${Math.max(local_f06debfc_12, local.right - local_2)}px`;
    this.element.querySelector(".ne-report-item")?.focus();
  }
}
let local_657db3b7_4;
const local_21759739 = () => (local_657db3b7_4 ??= new clazz_e4691c29());
const local_41c79988 =
  '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="m12.71 12 8.15 8.15-.71.71L12 12.71l-8.15 8.15-.71-.71L11.29 12 3.15 3.85l.71-.71L12 11.29l8.15-8.15.71.71L12.71 12z"/></svg>';
function fn_452a37f5(arg) {
  let local = document.createElement("dialog");
  local.className = "ne-dialog";
  local.dataset.size = arg.size ?? "default";
  local.setAttribute("aria-label", arg.label);
  if (arg.heading !== false && arg.size !== "plain") {
    let local = document.createElement("h2");
    local.className = "ne-dialog-title";
    local.textContent = arg.label;
    local.append(local);
  }
  if (arg.dismissible !== false) {
    let local = document.createElement("button");
    local.type = "button";
    local.className = "ne-dialog-close";
    local.setAttribute("aria-label", "Закрыть");
    local.innerHTML = local_41c79988;
    local.addEventListener("click", () => local_3());
    local.append(local);
  }
  local.append(arg.content);
  document.body.append(local);
  let local_2 = false;
  let local_3 = () => {
    if (local_2) {
      return;
    }
    local_2 = true;
    local.removeAttribute("data-open");
    let local = () => {
      local.close();
      local.remove();
      document.documentElement.style.removeProperty("overflow");
      arg.onClose?.();
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      local();
    } else {
      setTimeout(local, 130);
    }
  };
  local.addEventListener("cancel", (arg) => {
    arg.preventDefault();
    if (arg.dismissible !== false) {
      local_3();
    }
  });
  local.addEventListener("click", (arg) => {
    if (arg.target === local && arg.dismissible !== false) {
      local_3();
    }
  });
  document.documentElement.style.overflow = "hidden";
  local.showModal();
  requestAnimationFrame(() => local.setAttribute("data-open", ""));
  return {
    element: local,
    close: local_3,
  };
}
const local_1c831324 = {
  hint: "Рецензии пишут после входа",
  lead: "Войти через",
  button: "Войти через ИТД",
  out: "Выйти",
  nameless: "Пользователь ИТД",
  likeTitle: "Войдите, чтобы ставить лайки",
  likeBody: "Лайкать рецензии можно только с аккаунтом ИТД.",
};
function fn_6aaf1aa7() {
  let local = fn_460b1066("form", "ne-signin-form");
  local.method = "post";
  local.action = "/auth/itd/start";
  let local_2 = fn_460b1066("input");
  local_2.type = "hidden";
  local_2.name = "return";
  let local_3 = fn_460b1066("span", "ne-itd-logo");
  local_3.ariaHidden = "true";
  let local_4 = fn_460b1066(
    "button",
    "ne-signin-button",
    local_1c831324.lead,
    local_3,
  );
  local_4.setAttribute("aria-label", local_1c831324.button);
  local.append(local_2, local_4);
  local.addEventListener(
    "submit",
    () => (local_2.value = location.pathname + location.search),
  );
  return local;
}
function fn_7717dd8d() {
  let local = /^#itd-(in|error|cancel)$/.exec(location.hash);
  if (!local) {
    return;
  }
  history.replaceState(history.state, "", location.pathname + location.search);
  return local[1];
}
const local_ae2e39d3 = (arg) => {
  if (arg) {
    return `@${arg}`;
  }
  return local_1c831324.nameless;
};
class clazz_f6e48c78 {
  element = fn_460b1066("div", "ne-signin");
  ask = fn_460b1066("div", "ne-signin-ask");
  name = fn_460b1066("span", "ne-signin-name");
  emoji = fn_460b1066("span", "ne-signin-emoji");
  out = fn_460b1066("button", "ne-signin-out", local_1c831324.out);
  who = fn_460b1066("p", "ne-signin-who", this.name, this.emoji, this.out);
  constructor(arg) {
    this.ask.append(
      fn_460b1066("span", "ne-signin-hint", local_1c831324.hint),
      fn_6aaf1aa7(),
    );
    this.out.type = "button";
    this.out.addEventListener("click", () => {
      this.out.disabled = true;
      fetch("/auth/itd/logout", {
        method: "POST",
      })
        .then(arg, () => {})
        .finally(() => (this.out.disabled = false));
    });
    this.element.append(this.ask, this.who);
    this.element.hidden = true;
  }
  askForLike() {
    let local = fn_6aaf1aa7();
    let local_2 = fn_460b1066(
      "div",
      "ne-signin-dialog",
      fn_460b1066("p", "ne-signin-dialog-body", local_1c831324.likeBody),
      local,
    );
    fn_452a37f5({
      label: local_1c831324.likeTitle,
      content: local_2,
    });
    local.querySelector("button").focus();
  }
  show(arg, arg_2) {
    this.element.hidden = !arg || (!arg.signedIn && !arg_2);
    if (!arg) {
      return;
    }
    this.ask.hidden = arg.signedIn;
    this.who.hidden = !arg.signedIn;
    this.name.textContent = local_ae2e39d3(arg.name);
    this.emoji.textContent = arg.emoji ?? "";
  }
}
const local_86a5bcbf = "Пожаловаться";
const local_378907e7 = "Жалоба отправлена";
const local_f06debfc_13 = 90;
const local_fac3e1fe = "На проверке";
const local_e6ec78eb = "Не прошла проверку";
const local_614a2800 = {
  unread: "Новая",
  approved: "Одобрена",
  hidden: "Скрыта",
};
const local_8476f8b1 = [
  ["approved", "Одобрить"],
  ["hidden", "Скрыть"],
];
const local_cf1cbc2c = "Забанить автора";
const local_dd327aff = "Забанить и скрыть все";
const local_801db0ab = "Разбанить автора";
const local_57c4f5fd = "автор забанен";
class clazz_4538c52c {
  element = fn_460b1066("div", "ne-review-mod");
  label = fn_460b1066("span", "ne-review-mod-state");
  buttons = local_8476f8b1.map(([arg, arg_2]) => {
    let local = fn_460b1066("button", "ne-review-mod-act", arg_2);
    local.type = "button";
    local.dataset.state = arg;
    return local;
  });
  ban = fn_460b1066("button", "ne-review-mod-act");
  banHide = fn_460b1066("button", "ne-review-mod-act", local_dd327aff);
  banned = false;
  constructor(arg, arg_2) {
    this.ban.type = "button";
    this.banHide.type = "button";
    this.element.append(this.label, ...this.buttons, this.ban, this.banHide);
    for (let local of this.buttons) {
      local.addEventListener("click", () => arg(local.dataset.state));
    }
    this.ban.addEventListener("click", () => arg_2(!this.banned, false));
    this.banHide.addEventListener("click", () => arg_2(true, true));
  }
  show({ state: arg = "unread", reports: arg_2 = 0, banned: arg_3 }) {
    this.label.textContent = [
      local_614a2800[arg],
      arg_2 > 0 && `жалобы: ${local_7e9f1383(arg_2)}`,
      arg_3 && local_57c4f5fd,
    ]
      .filter(Boolean)
      .join(" · ");
    for (let local of this.buttons) {
      local.disabled = local.dataset.state === arg;
    }
    this.banned = arg_3 === true;
    this.ban.hidden = arg_3 === undefined;
    this.ban.textContent = this.banned ? local_801db0ab : local_cf1cbc2c;
    this.banHide.hidden = arg_3 !== false;
  }
}
function fn_eff32870(arg, { id: arg_2, seconds: arg_3 }) {
  let local = [];
  let local_2 = 0;
  for (let { code: local, index: local_2, at: local_3 } of fn_b3b59047(
    arg,
    arg_3,
  )) {
    let local = fn_460b1066("a", "ne-review-moment", local);
    local.href = `https://www.youtube.com/watch?v=${arg_2}&t=${local_3}s`;
    local.rel = "noreferrer";
    local.target = "_blank";
    local.push(arg.slice(local_2, local_2), local);
    local_2 = local_2 + local.length;
  }
  return [...local, arg.slice(local_2)];
}
class clazz_8e106c1e {
  onJudge;
  onBan;
  video;
  element = fn_460b1066("article", "ne-review");
  text = fn_460b1066("span", "ne-review-text");
  tip = fn_460b1066("span", "ne-review-tip", local_86a5bcbf);
  report = fn_807f687d(
    "ne-review-report",
    local_86a5bcbf,
    fn_bebb22bf(local_62cac851.flag, 20),
    fn_bebb22bf(local_62cac851.flagged, 20),
    this.tip,
  );
  review;
  stars = fn_99d620c5(0, 18);
  word = fn_460b1066("span", "ne-review-word");
  same = fn_460b1066("span", "ne-review-same");
  when = fn_460b1066("time", "ne-review-when");
  author = fn_460b1066("span", "ne-review-author");
  like;
  likeMode;
  judging;
  constructor(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    this.onJudge = arg_4;
    this.onBan = arg_5;
    this.video = arg_6;
    this.review = arg;
    this.likeMode = arg_2;
    this.like = new clazz_ff919953(() => arg_3(this.review));
    let local = fn_460b1066(
      "span",
      "ne-review-head",
      this.stars,
      this.word,
      this.same,
      this.when,
    );
    this.element.append(
      local,
      this.text,
      fn_460b1066(
        "div",
        "ne-review-acts",
        fn_4d2a4374(arg.face, arg.id),
        this.author,
        this.like.element,
        this.report,
      ),
    );
    this.tip.ariaHidden = "true";
    this.report.setAttribute("aria-haspopup", "menu");
    this.update(arg);
  }
  update(arg) {
    this.review = arg;
    this.stars.style.setProperty("--at", `${arg.at}%`);
    this.element.dataset.star = String(local_829a5f06(arg.at));
    this.word.textContent = local_395936d7[local_829a5f06(arg.at)];
    this.when.textContent = arg.created ? fn_253feb9a(arg.created) : "";
    if (arg.created) {
      this.when.dateTime = new Date(arg.created).toISOString();
    }
    let local = arg.state !== undefined;
    this.same.textContent =
      !local && arg.refused
        ? local_e6ec78eb
        : !local && arg.pending
          ? local_fac3e1fe
          : arg.same > 1
            ? `×${local_7e9f1383(arg.same)}`
            : "";
    if (local && !this.judging) {
      this.judging = new clazz_4538c52c(
        (arg) => this.onJudge(this.review, arg),
        (arg, arg_2) => this.onBan(this.review, arg, arg_2),
      );
      this.element.append(this.judging.element);
    }
    this.judging?.show(arg);
    this.element.toggleAttribute("data-hidden", arg.state === "hidden");
    let { text: local_2 } = arg;
    if (this.text.textContent !== local_2) {
      this.text.replaceChildren(...fn_eff32870(local_2, this.video));
    }
    this.element.toggleAttribute(
      "data-long",
      local_2.length > local_f06debfc_13,
    );
    this.author.textContent = arg.author
      ? [local_ae2e39d3(arg.author.name), arg.author.emoji]
          .filter(Boolean)
          .join("./entry-31.js")
      : local_1d2babd0;
    this.like.show(arg, this.likeMode);
    this.drawReported();
  }
  drawReported() {
    let local = this.review.reported ? local_378907e7 : local_86a5bcbf;
    this.report.toggleAttribute("data-sent", !!this.review.reported);
    this.report.setAttribute("aria-disabled", String(!!this.review.reported));
    this.report.setAttribute("aria-label", local);
    this.tip.textContent = local;
  }
}
class clazz_c39c7463 {
  element = fn_460b1066("div", "ne-feed");
  rows = new Map();
  end = fn_460b1066("div", "ne-feed-end");
  events;
  empty = fn_460b1066("p", "ne-feed-empty");
  next = null;
  raised;
  stars = 0;
  likeMode = "off";
  constructor(arg) {
    this.events = arg;
    this.element.append(this.end);
    new IntersectionObserver((arg) => {
      if (!arg.some((arg) => arg.isIntersecting) || this.next === null) {
        return;
      }
      let local = this.next;
      this.next = null;
      this.events.onMore(local);
    }).observe(this.end);
  }
  get isEmpty() {
    return this.rows.size === 0;
  }
  get top() {
    let local = this.element.querySelector(".ne-review");
    if (local?.dataset.id) {
      return this.rows.get(local.dataset.id)?.review;
    }
  }
  row(arg) {
    let local = this.rows.get(arg.id);
    if (local) {
      local.update(arg);
      return local;
    }
    local = new clazz_8e106c1e(
      arg,
      this.likeMode,
      this.events.onLike,
      this.events.onJudge,
      this.events.onBan,
      this.events.video,
    );
    local.element.dataset.id = arg.id;
    let local_2 = local;
    local.report.addEventListener(
      "click",
      () =>
        !local_2.review.reported &&
        local_21759739().open(local_2.report, (arg) =>
          this.events.onReport(local_2.review, arg),
        ),
    );
    this.rows.set(arg.id, local);
    return local;
  }
  add(arg, arg_2) {
    let local = arg.map((arg) => this.row(arg));
    this.end.before(
      ...local
        .filter((arg) => !arg.element.isConnected)
        .map((arg) => arg.element),
    );
    this.next = arg_2;
    this.end.hidden = arg_2 === null;
    this.check();
  }
  filter(arg) {
    this.stars = arg;
    this.check();
  }
  check() {
    let local = false;
    for (let local of this.rows.values()) {
      let local =
        this.stars > 0 &&
        local.element.dataset.star !== String(this.stars) &&
        this.element.contains(local.element);
      local.element.toggleAttribute("data-off", local);
      local ||= this.element.contains(local.element) && !local;
    }
    this.empty.hidden = local;
    this.empty.textContent = this.stars
      ? `С оценкой ${this.stars} ★ рецензий нет`
      : "Рецензий пока нет";
  }
  refresh(arg, arg_2) {
    let local = this.isEmpty;
    let local_2 = arg.map((arg) => this.row(arg));
    this.reorder(() => {
      let local = this.raised ? this.rows.get(this.raised) : undefined;
      let local_2 = (arg) =>
        !arg.element.isConnected || this.element.contains(arg.element);
      let local_3 = this.element.firstElementChild;
      for (let { element: local } of new Set(
        [...(local ? [local] : []), ...local_2].filter(local_2),
      )) {
        if (local_3 === local) {
          local_3 = local.nextElementSibling;
        } else {
          this.element.insertBefore(local, local_3);
        }
      }
    });
    if (local) {
      this.next = arg_2;
      this.end.hidden = arg_2 === null;
      this.element.append(this.end);
    }
    this.check();
  }
  raise(arg) {
    this.raised = arg.id;
    let local = this.row(arg);
    this.reorder(() => this.element.prepend(local.element));
    this.element.scrollLeft = 0;
    this.check();
    if (!local_139b9aa8()) {
      local.element.animate(
        [
          {
            opacity: 0,
          },
          {
            opacity: 1,
          },
        ],
        {
          duration: 200,
          easing: "ease-out",
        },
      );
    }
  }
  reorder(arg) {
    let local = new Map(
      [...this.rows.values()]
        .filter((arg) => arg.element.isConnected)
        .map((arg) => [arg, arg.element.getBoundingClientRect()]),
    );
    arg();
    if (local_139b9aa8()) {
      return;
    }
    for (let [local, local_2] of local) {
      let local = local.element.getBoundingClientRect();
      let local_2 = local_2.left - local.left;
      let local_3 = local_2.top - local.top;
      if (
        Math.hypot(local_2, local_3) < 1 ||
        !this.element.contains(local.element) ||
        local.top > innerHeight
      ) {
        continue;
      }
      local.element.animate(
        [
          {
            transform: `translate(${local_2}px, ${local_3}px)`,
          },
          {
            transform: "none",
          },
        ],
        {
          duration: 280,
          easing: "cubic-bezier(0.2, 0, 0, 1)",
        },
      );
    }
  }
  setLikeMode(arg) {
    if (arg === this.likeMode) {
      return;
    }
    this.likeMode = arg;
    for (let local of this.rows.values()) {
      local.likeMode = arg;
      local.update(local.review);
    }
  }
  setLike(arg, arg_2, arg_3) {
    let local = this.rows.get(arg);
    if (local) {
      local.update({
        ...local.review,
        liked: arg_2,
        likes: arg_3,
      });
    }
  }
  setState(arg, arg_2) {
    let local = this.rows.get(arg);
    if (local) {
      local.update({
        ...local.review,
        state: arg_2,
      });
    }
  }
  setBanned(arg, arg_2) {
    let local = this.rows.get(arg);
    if (local) {
      local.update({
        ...local.review,
        banned: arg_2,
      });
    }
  }
  setReported(arg, arg_2) {
    let local = this.rows.get(arg);
    if (local) {
      local.update({
        ...local.review,
        reported: arg_2,
      });
    }
  }
}
const local_1f852e51 =
  "M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1Zm5.707 7.293a1 1 0 010 1.414L10 17.414l-3.707-3.707a1 1 0 111.414-1.414L10 14.586l6.293-6.293a1 1 0 011.414 0Z";
const local_1ad3d4b4 =
  "M9.03 2.242 8.272 3H7.2A4.2 4.2 0 003 7.2v1.072l-.758.758a4.2 4.2 0 000 5.94l.758.758V16.8A4.2 4.2 0 007.2 21h1.072l.758.758a4.2 4.2 0 005.94 0l.758-.758H16.8a4.2 4.2 0 004.2-4.2v-1.072l.758-.758a4.2 4.2 0 000-5.94L21 8.272V7.2A4.2 4.2 0 0016.8 3h-1.072l-.758-.758a4.2 4.2 0 00-5.94 0Zm7.73 6.638a.5.5 0 01.241.427v1.743a.256.256 0 01-.386.219L14.001 9.7v4.55a2.75 2.75 0 11-2-2.646V6.888a.5.5 0 01.759-.428l4 2.42Z";
const local_dbd0ac79 =
  "M5.5 1.383V6.88a2.25 2.25 0 101 1.871V4.6l2.743 1.647a.5.5 0 00.757-.43V3.485a.5.5 0 00-.243-.429l-3.5-2.1a.5.5 0 00-.757.427Z";
const local_f06debfc_14 = 8;
const local_ae3d37c7 =
  "M19 2H5a2 2 0 00-2 2v16.887c0 1.266 1.382 2.048 2.469 1.399L12 18.366l6.531 3.919c1.087.652 2.469-.131 2.469-1.397V4a2 2 0 00-2-2ZM5 20.233V4h14v16.233l-6.485-3.89-.515-.309-.515.309L5 20.233Z";
const local_71e4de44 =
  "M5 4.623v14.755a1.5 1.5 0 002.261 1.294l12.766-7.51L22 12.002l-1.973-1.162L7.26 3.33A1.5 1.5 0 005 4.623Zm2 13.88V5.497L18.056 12 7 18.503Z";
const local_442ed1b3 = (arg) =>
  arg
    .replace(/(лет|года|год) /, "л. ")
    .replace(/(месяцев|месяца|месяц) /, "мес. ")
    .replace(/(недель|недели|неделю|неделя) /, "нед. ")
    .replace(/(дней|дня|день) /, "дн. ")
    .replace(/(часов|часа|час) /, "ч ")
    .replace(/(минуты|минуту|минут) /, "мин. ");
function fn_9dda0014(arg) {
  let local = document.querySelector(arg);
  if (!local) {
    throw Error(`reviews: the template has no ${arg}`);
  }
  return local;
}
const local_9999dce3 = (arg, arg_2 = false) => {
  let local = fn_bebb22bf(arg_2 ? local_1ad3d4b4 : local_1f852e51, arg);
  local.classList.add("ne-verified");
  return local;
};
const local_a50cdb15 = () => {
  let local = fn_bebb22bf(local_dbd0ac79, 12);
  local.setAttribute("viewBox", "0 0 12 12");
  return local;
};
class clazz_5cf9a540 {
  root = fn_9dda0014("ytd-watch-flexy");
  manager = fn_9dda0014("#page-manager");
  player = fn_9dda0014("#movie_player");
  title = fn_9dda0014("ytd-watch-metadata h1 yt-formatted-string");
  avatar = fn_9dda0014("#owner img");
  channel = fn_9dda0014("#owner #channel-name #text");
  time = fn_9dda0014("#movie_player .ytp-time-display");
  related = fn_9dda0014("#related");
  constructor() {
    let local = () =>
      fn_460b1066(
        "span",
        "ne-card ne-card-empty",
        fn_460b1066("span", "ne-card-thumb"),
        fn_460b1066("span", "ne-card-text", fn_460b1066("i"), fn_460b1066("i")),
      );
    let local_2 = fn_9dda0014(
      "#top-level-buttons-computed > yt-button-view-model",
    ).cloneNode(true);
    local_2.querySelector("path").setAttribute("d", local_ae3d37c7);
    fn_9dda0014("#flexible-item-buttons").append(local_2);
    this.related.append(
      ...Array.from(
        {
          length: local_f06debfc_14,
        },
        local,
      ),
    );
    fn_9dda0014("#movie_player .ytp-time-current").textContent = fn_2667a523(0);
    this.time.style.visibility = "hidden";
  }
  showPoster(arg) {
    this.player.prepend(fn_907924ce("ne-poster", arg));
  }
  fill(arg) {
    document.title = `${arg.title} - YouTube`;
    this.title.textContent = arg.title;
    fn_9dda0014("#movie_player .ytp-time-duration").textContent = arg.seconds
      ? fn_2667a523(arg.seconds)
      : "";
    this.time.style.visibility = arg.seconds ? "" : "hidden";
    if (arg.avatar) {
      this.avatar.src = arg.avatar;
    }
    this.channel.append(
      fn_460b1066(
        "span",
        "ne-channel",
        arg.channel,
        ...(arg.verified ? [local_9999dce3(14, arg.artist)] : []),
      ),
    );
    fn_9dda0014("#owner #owner-sub-count").textContent = arg.subscribers ?? "";
    let local = fn_9dda0014("like-button-view-model button > div:nth-child(2)");
    if (arg.likes) {
      local.textContent = arg.likes;
    }
    let local_2 = fn_460b1066(
      "b",
      "",
      [arg.views, arg.age && local_442ed1b3(arg.age)]
        .filter(Boolean)
        .join("./entry-31.js"),
      ...(arg.tags?.length
        ? [fn_460b1066("span", "", `  ${arg.tags.join("./entry-31.js")}`)]
        : []),
    );
    this.title
      .closest("ytd-watch-metadata")
      .append(
        fn_460b1066(
          "div",
          "ne-about",
          local_2,
          ...(arg.description ? [this.description(arg.description)] : []),
        ),
      );
    fn_9dda0014("#below #comments").append(fn_460b1066("div", "ne-comments"));
    this.related.replaceChildren(
      ...arg.related.map((arg) =>
        fn_460b1066(
          "span",
          "ne-card",
          fn_460b1066(
            "span",
            "ne-card-thumb",
            fn_907924ce("", local_d72aa3ff(arg.id)),
            fn_460b1066(
              "span",
              "ne-card-time",
              ...(arg.music ? [local_a50cdb15()] : []),
              arg.time,
            ),
          ),
          fn_460b1066(
            "span",
            "ne-card-text",
            fn_460b1066("span", "ne-card-title", arg.title),
            fn_460b1066(
              "span",
              "ne-card-meta ne-card-by",
              fn_460b1066("span", "", arg.channel),
              ...(arg.mark ? [local_9999dce3(14, arg.mark === "artist")] : []),
            ),
            fn_460b1066(
              "span",
              "ne-card-meta ne-card-facts",
              fn_bebb22bf(local_71e4de44, 12),
              fn_460b1066("span", "", arg.views),
              fn_460b1066("span", "", local_442ed1b3(arg.age)),
            ),
          ),
        ),
      ),
    );
  }
  description(arg) {
    let local = fn_460b1066("p", "", arg);
    let local_2 = fn_460b1066("span", "", "ещё");
    let local_3 = fn_460b1066("div", "ne-about-text", local, local_2);
    requestAnimationFrame(() => {
      if (local.scrollHeight <= local.clientHeight + 1) {
        return local_2.remove();
      }
      let local = document.createRange();
      local.selectNodeContents(local);
      let local_2 = local.getBoundingClientRect();
      let local_3 = [...local.getClientRects()]
        .filter(
          ({ bottom: arg, width: arg_2 }) =>
            arg_2 > 1 && arg <= local_2.bottom + 2,
        )
        .at(-1);
      let local_4 =
        local_3 && local_3.bottom > local_2.bottom - 12
          ? local_3.right - local_2.left
          : 0;
      local_2.style.left = `${Math.min(local_4 + 8, local_2.width - local_2.offsetWidth)}px`;
    });
    return local_3;
  }
  get leaving() {
    return [
      ...this.related.querySelectorAll(".ne-card"),
      ...this.root.querySelectorAll(
        "#top-row #subscribe-button, #top-row #actions, .ne-about, .ne-comments, #owner-sub-count, #cinematics, #movie_player .ytp-chrome-bottom",
      ),
    ];
  }
}
const local_9c0df857 = {
  tick: new Audio("./assets/tick.mp3"),
};
local_9c0df857.tick.volume = 0.25;
for (let local of Object.values(local_9c0df857)) {
  local.preload = "none";
}
let local_f06debfc_15 = 0;
function fn_43ecd72f(arg) {
  if (performance.now() - local_f06debfc_15 < 60) {
    return;
  }
  local_f06debfc_15 = performance.now();
  local_9c0df857[arg].currentTime = 0;
  local_9c0df857[arg].play().catch(() => {});
}
const local_f06debfc_16 = 100;
async function fn_c0745fc5(arg) {
  let local = [...arg.keys()];
  for (let local = 0; local < local.length; local += local_f06debfc_16) {
    for (let [local, local_2] of Object.entries(
      await local_3e6f60be(local.slice(local, local + local_f06debfc_16)),
    )) {
      arg
        .get(local)
        ?.append(
          fn_460b1066(
            "span",
            "ne-score",
            fn_bebb22bf(local_62cac851.star, 14),
            local_c5115272(local_2),
          ),
        );
    }
  }
}
const local_faca4bec = "https://www.youtube.com";
const local_98688118 = {
  share: "Поделиться",
  watch: "Смотреть",
  related: "Похожие",
};
const local_f06debfc_17 = 6;
function fn_bda3ea47(arg, arg_2) {
  let local = arg_2.related.filter((arg) => local_2293605f(arg.id));
  let local_2 = local_45961ac2.map((arg) => ({
    id: arg.id,
    title: arg.title,
    channel: arg.channel,
    views: arg.views,
    time: fn_2667a523(arg.seconds),
  }));
  let local_3 = new Set([arg]);
  return [...local, ...local_2]
    .filter((arg) => !local_3.has(arg.id) && local_3.add(arg.id))
    .slice(0, local_f06debfc_17);
}
function fn_ed1d4eab(arg) {
  if (!arg.length) {
    return;
  }
  let local = new Map();
  let local_2 = arg.map((arg) => {
    let local = fn_460b1066(
      "span",
      "ne-related-thumb",
      fn_907924ce("", local_d72aa3ff(arg.id)),
      fn_460b1066("span", "ne-card-time", arg.time),
    );
    local.set(arg.id, local);
    let local_2 = fn_460b1066(
      "a",
      "ne-related-item",
      local,
      fn_460b1066(
        "span",
        "ne-related-text",
        fn_460b1066("b", "", arg.title),
        fn_460b1066("span", "", arg.channel),
        ...(/\d/.test(arg.views) ? [fn_460b1066("span", "", arg.views)] : []),
      ),
    );
    local_2.href = `/watch?v=${arg.id}`;
    local_2.target = "_blank";
    return local_2;
  });
  fn_c0745fc5(local).catch(() => {});
  return fn_460b1066(
    "section",
    "ne-related",
    fn_460b1066("h2", "", local_98688118.related),
    ...local_2,
  );
}
class clazz_a01d1f26 {
  id;
  about;
  picture;
  title;
  avatar;
  channel;
  share = fn_460b1066(
    "button",
    "ne-show-share",
    fn_bebb22bf(local_62cac851.share, 24),
    local_98688118.share,
  );
  backdrop = fn_460b1066("div", "ne-show-backdrop");
  home = fn_460b1066(
    "a",
    "ne-show-home",
    fn_bebb22bf(local_62cac851.next),
    local_9403ca75,
  );
  facts;
  time = fn_460b1066("span", "ne-card-time");
  play = fn_460b1066(
    "a",
    "ne-show-play",
    fn_bebb22bf(local_62cac851.play, 20),
    local_98688118.watch,
  );
  moments = fn_460b1066("div", "ne-moments");
  panel;
  element;
  yatz = fn_c9f8eb56();
  related;
  constructor(arg, arg_2, arg_3, arg_4) {
    this.id = arg;
    this.about = arg_2;
    this.panel = arg_4;
    this.share.type = "button";
    if (arg_3) {
      this.backdrop.append(fn_907924ce("", arg_3));
    }
    this.home.href = local_6060c673;
    let local = fn_460b1066(
      "a",
      "ne-show-watch",
      ...(arg_3 ? [fn_907924ce("", arg_3)] : []),
    );
    if (arg_2.seconds) {
      local.append(this.time);
    }
    this.time.textContent = fn_2667a523(arg_2.seconds ?? 0);
    local.href = `${local_faca4bec}/watch?v=${arg}`;
    local.ariaLabel = arg_2.title;
    local.rel = "noreferrer";
    local.target = "_blank";
    this.play.href = local.href;
    this.play.rel = "noreferrer";
    this.play.target = "_blank";
    this.picture = fn_460b1066("div", "ne-show-picture", local, this.moments);
    this.title = fn_460b1066("h1", "ne-show-title", arg_2.title);
    this.avatar = arg_2.avatar
      ? fn_907924ce("ne-show-avatar", arg_2.avatar)
      : fn_460b1066("span", "ne-show-avatar");
    this.channel = fn_460b1066(
      "span",
      "ne-show-name",
      arg_2.channel,
      ...(arg_2.verified ? [local_9999dce3(14, arg_2.artist)] : []),
    );
    let local_2 = fn_460b1066(
      "a",
      "ne-show-owner",
      this.avatar,
      fn_460b1066(
        "span",
        "ne-show-who",
        this.channel,
        ...(arg_2.subscribers
          ? [fn_460b1066("small", "", arg_2.subscribers)]
          : []),
      ),
    );
    if (arg_2.link) {
      local_2.href = `${local_faca4bec}${arg_2.link}`;
    }
    local_2.rel = "noreferrer";
    local_2.target = "_blank";
    this.facts = fn_460b1066(
      "p",
      "ne-show-facts",
      [arg_2.views, arg_2.age].filter(Boolean).join(" · "),
    );
    let local_3 = fn_460b1066(
      "div",
      "ne-show-head",
      this.picture,
      fn_460b1066(
        "div",
        "ne-show-about",
        fn_460b1066("div", "ne-show-heading", this.title),
        this.facts,
        fn_460b1066(
          "div",
          "ne-show-byline",
          local_2,
          fn_460b1066("div", "ne-show-acts", this.play, this.share),
        ),
      ),
    );
    this.related = fn_ed1d4eab(fn_bda3ea47(arg, arg_2));
    let local_4 = fn_460b1066(
      "div",
      "ne-show-side",
      local_3,
      ...(this.yatz ? [this.yatz] : []),
      ...(this.related ? [this.related] : []),
    );
    this.element = fn_460b1066(
      "main",
      "ne-show",
      this.backdrop,
      this.home,
      fn_460b1066("div", "ne-show-columns", local_4, arg_4),
    );
  }
  mark(arg) {
    let local = this.about.seconds ?? 0;
    this.moments.replaceChildren(
      ...arg.flatMap((arg) =>
        fn_b3b59047(arg.text, local).map(({ code: arg, at: arg_2 }) => {
          let local = fn_460b1066(
            "a",
            "ne-moment",
            fn_460b1066(
              "span",
              "ne-moment-tip",
              fn_460b1066("b", "", arg),
              arg.text,
            ),
          );
          local.href = `${local_faca4bec}/watch?v=${this.id}&t=${arg_2}s`;
          local.rel = "noreferrer";
          local.target = "_blank";
          local.style.left = `${(arg_2 / local) * 100}%`;
          local.toggleAttribute("data-end", arg_2 / local > 0.5);
          return local;
        }),
      ),
    );
  }
  get coming() {
    return [
      this.facts,
      this.time,
      this.play,
      this.share,
      this.moments,
      ...(this.yatz ? [this.yatz] : []),
      ...(this.related ? [this.related] : []),
      ...this.panel.children,
    ];
  }
}
const local_f06debfc_18 = 1000;
const local_abbf863d = "cubic-bezier(0.65, 0, 0.1, 1)";
const local_f06debfc_19 = 240;
const local_f06debfc_20 = 260;
const local_f06debfc_21 = 520;
const local_f06debfc_22 = 520;
const local_f06debfc_23 = 70;
const local_3d8d7e29 = (arg) => ({
  box: arg.getBoundingClientRect(),
  size: parseFloat(getComputedStyle(arg).fontSize),
});
function fn_4c404d8c(arg, arg_2, arg_3, arg_4 = 1) {
  let { box: local } = local_3d8d7e29(arg);
  if (!arg_2.box.width || !local.width) {
    return Promise.resolve();
  }
  return arg.animate(
    [
      {
        transformOrigin: "0 0",
        transform: `translate(${arg_2.box.left - local.left}px, ${arg_2.box.top - local.top}px) scale(${arg_3})`,
        opacity: arg_4,
      },
      ...(arg_4
        ? []
        : [
            {
              opacity: 0,
              offset: 0.35,
            },
          ]),
      {
        transformOrigin: "0 0",
        transform: "none",
        opacity: 1,
      },
    ],
    {
      duration: local_f06debfc_18,
      easing: local_abbf863d,
      fill: "backwards",
    },
  ).finished;
}
async function fn_50f76deb(arg, arg_2) {
  let local = document.documentElement;
  if (local_139b9aa8()) {
    arg.manager.append(arg_2.element);
    local.setAttribute("data-ne-show", "");
    return;
  }
  scrollTo(0, 0);
  let local_2 = [
    {
      node: arg_2.picture,
      from: local_3d8d7e29(arg.player),
      by: "width",
    },
    {
      node: arg_2.title,
      from: local_3d8d7e29(arg.title),
      by: "font",
    },
    {
      node: arg_2.avatar,
      from: local_3d8d7e29(arg.avatar),
      by: "width",
    },
    {
      node: arg_2.channel,
      from: local_3d8d7e29(arg.channel),
      by: "font",
    },
  ];
  let local_3 = arg.leaving;
  let local_4 = local_3.map((arg, arg_2) =>
    arg.animate(
      [
        {
          opacity: 1,
        },
        {
          opacity: 0,
        },
      ],
      {
        duration: local_f06debfc_19,
        delay: (local_f06debfc_20 * arg_2) / local_3.length,
        easing: "ease-out",
        fill: "forwards",
      },
    ),
  );
  await new Promise((arg) => setTimeout(arg, local_f06debfc_19));
  local.setAttribute("data-ne-turning", "");
  arg.manager.append(arg_2.element);
  arg_2.backdrop.animate(
    [
      {
        opacity: 0,
      },
      {
        opacity: 1,
      },
    ],
    {
      duration: local_f06debfc_18,
      easing: "ease-in-out",
    },
  );
  arg_2.coming.forEach((arg, arg_2) =>
    arg.animate(
      [
        {
          opacity: 0,
          transform: "translateY(16px)",
        },
        {
          opacity: 1,
          transform: "none",
        },
      ],
      {
        duration: local_f06debfc_21,
        delay: local_f06debfc_22 + arg_2 * local_f06debfc_23,
        easing: "cubic-bezier(0.2, 0, 0, 1)",
        fill: "backwards",
      },
    ),
  );
  arg_2.home.animate(
    [
      {
        opacity: 0,
      },
      {
        opacity: 1,
      },
    ],
    {
      duration: local_f06debfc_21,
      delay: local_f06debfc_18,
      fill: "backwards",
    },
  );
  await Promise.all(
    local_2.map(({ node: arg, from: arg_2, by: arg_3 }) => {
      let local = local_3d8d7e29(arg);
      let local_2 =
        arg_3 === "width"
          ? arg_2.box.width / local.box.width
          : arg_2.size / local.size;
      let local_3 =
        arg_3 === "font" && local.box.height * local_2 > arg_2.box.height * 1.4;
      return fn_4c404d8c(arg, arg_2, local_2, local_3 ? 0 : 1);
    }),
  ).catch(() => {});
  local.removeAttribute("data-ne-turning");
  local.setAttribute("data-ne-show", "");
  for (let local of local_4) {
    local.cancel();
  }
}
const local_f06debfc_24 = 10000;
const local_f06debfc_25 = 2100;
const local_8e37c22c = {
  title: "Рецензии",
  mine: "Ваша рецензия",
  failed: "Не сохранилось",
  copied: "Ссылка скопирована",
  reported: "Жалоба отправлена, модератор посмотрит",
  limit: "Попробуйте позже",
  offline: "Нет соединения",
  signInFirst: "Сначала войдите",
  signInFailed: "Не получилось войти, попробуйте ещё раз",
  signInCancelled: "Вход отменён",
  judged: {
    approved: "Рецензия одобрена",
    hidden: "Рецензия скрыта",
    unread: "",
  },
  notAdmin: "Войдите в админку заново",
  banned: "Автор забанен: новые рецензии от него не примем",
  bannedHidden: "Автор забанен, все его рецензии скрыты",
  unbanned: "Автор снова может писать рецензии",
};
const local_41c3c9eb = {
  rude: "Без мата и оскорблений",
  contacts: "Без ссылок и контактов",
  spam: "Не похоже на рецензию",
  empty: "Напишите хотя бы слово",
  short: "Нужно хотя бы 100 символов",
  long: "Слишком длинно",
  banned: "Вам закрыли рецензии",
};
const local_f06debfc_26 = 2500;
const local_f06debfc_27 = 1100;
const local_f06debfc_28 = 700;
const local_15213d5c = [3000, 6000];
const local_60d82019 = new URLSearchParams(location.search);
const local_ce9f9c1f = fn_7717dd8d();
const local_40b76b21 = {
  votes: 0,
  stars: [0, 0, 0, 0, 0],
  score: null,
  mine: null,
  wrote: null,
};
function fn_aeb03073(arg, arg_2, arg_3, arg_4) {
  let local = local_40b76b21;
  let local_2 = -Infinity;
  let local_3 = false;
  let local_4;
  let local_5 = false;
  let local_6 = false;
  let local_7 = fn_460b1066("span", "ne-percent");
  let local_8 = fn_460b1066("span", "ne-voters");
  let local_9 = new clazz_afb3254d((arg) => void fn_2(arg));
  let local_10 = 0;
  let local_11 = new clazz_45308e4f((arg) => void fn_3(arg));
  let local_12 = fn_460b1066("b", "ne-total-word");
  let local_13 = fn_bebb22bf(local_62cac851.star, 72);
  local_13.classList.add("ne-total-star");
  local_13.addEventListener("click", () => fn_55d5fdb2(local_13));
  let local_14 = fn_460b1066(
    "div",
    "ne-verdict",
    fn_460b1066(
      "div",
      "ne-total",
      fn_460b1066("span", "ne-total-score", local_13, local_7),
      local_12,
      local_8,
    ),
    local_11.element,
  );
  let local_15 = fn_460b1066(
    "section",
    "ne-mine",
    fn_460b1066("h2", "", local_8e37c22c.mine),
    fn_460b1066("div", "ne-mine-rate", local_9.element, local_9.word),
  );
  let local_16 = fn_460b1066(
    "section",
    "ne-panel",
    fn_460b1066(
      "header",
      "ne-panel-title",
      fn_460b1066("h2", "", local_8e37c22c.title),
    ),
    fn_460b1066("div", "ne-judge", local_14, local_15),
  );
  let local_17 = new clazz_a01d1f26(arg, arg_2, arg_3, local_16);
  let local_18 = 0;
  let local_19 = 0;
  let local_20 = (arg) => {
    let local = local.score;
    cancelAnimationFrame(local_19);
    local_14.hidden = local === null;
    local_8.textContent = local.votes ? local_501b7e76(local.votes) : "";
    local_11.show(local.stars);
    if (local === null) {
      return void (local_7.textContent = "");
    }
    local_12.textContent = local_395936d7[Math.max(1, Math.round(local / 20))];
    let local_2 = local_18;
    let local_3 = performance.now();
    let local_4 = (arg) => {
      let local =
        arg && !local_139b9aa8()
          ? Math.min(1, Math.max(0, (arg - local_3) / local_f06debfc_28))
          : 1;
      local_18 = local_2 + (local - local_2) * (1 - (1 - local) ** 3);
      local_7.textContent = local_c5115272(local_18);
      if (local < 1) {
        local_19 = requestAnimationFrame(local_4);
      }
    };
    local_4(local_3);
  };
  let local_21 = (arg, arg_2 = true) => {
    local = arg;
    local_9.show(local_4 ?? local.mine);
    local_20(arg_2);
  };
  async function fn(arg) {
    local_4 = arg;
    if (local_3) {
      return true;
    }
    local_3 = true;
    try {
      while (local_4 !== undefined) {
        let local = local_2 + local_f06debfc_25 - performance.now();
        if (local > 0) {
          await new Promise((arg) => setTimeout(arg, local));
        }
        let local_2 = local_4;
        local_4 = undefined;
        let local_3 = local.mine === null;
        try {
          local_21(await fn_ef9b9acc(arg, local_2, !local_3));
          local_2 = performance.now();
        } catch (error) {
          if (
            error instanceof clazz_6a117776 &&
            error.status === 429 &&
            local_3
          ) {
            fn_02908f21(local_8e37c22c.limit);
            return false;
          }
          if (error instanceof clazz_6a117776 && error.status === 429) {
            local_2 = performance.now();
            local_4 ??= local_2;
          } else {
            fn_02908f21(local_8e37c22c.failed);
            return false;
          }
        }
        if (local_3 && local.mine !== null) {
          fn_31ee8fe6();
        }
      }
      return true;
    } finally {
      local_3 = false;
    }
  }
  async function fn_2(arg) {
    fn_43ecd72f("tick");
    local_9.show(local_143e36f9(arg));
    if (await fn(local_143e36f9(arg))) {
      return fn_c108c223();
    }
    local_9.show(local.mine);
  }
  let local_22;
  let local_23 = new clazz_f6e48c78(() => void fn_6());
  let local_24 = new clazz_c39c7463({
    video: {
      id: arg,
      seconds: arg_2.seconds ?? 0,
    },
    onLike(arg) {
      if (!local_22) {
        return;
      }
      if (!local_22.signedIn) {
        return local_23.askForLike();
      }
      if (arg.own) {
        return;
      }
      let local = !arg.liked;
      fn_43ecd72f("tick");
      local_24.setLike(arg.id, local, arg.likes + (local ? 1 : -1));
      local_92627a4f(arg.id, local).then(
        (arg) => local_24.setLike(arg.id, arg.liked, arg.likes),
        (arg) => {
          local_24.setLike(arg.id, !!arg.liked, arg.likes);
          if (arg instanceof clazz_6a117776 && arg.status === 401) {
            return void fn_6().then(
              () => fn_02908f21(local_8e37c22c.signInFirst),
              () => {},
            );
          }
          fn_02908f21(
            arg instanceof clazz_6a117776 && arg.status === 429
              ? local_8e37c22c.limit
              : local_8e37c22c.failed,
          );
        },
      );
    },
    onMore: (arg) =>
      void local_360a8e1c(arg, arg, undefined, local_10).then(
        (arg) => local_24.add(arg.reviews, arg.next),
        () => {},
      ),
    onJudge(arg, arg_2) {
      let local = arg.state ?? "unread";
      local_24.setState(arg.id, arg_2);
      local_6823733e(arg.id, arg_2).then(
        () => fn_02908f21(local_8e37c22c.judged[arg_2]),
        (arg) => {
          local_24.setState(arg.id, local);
          fn_02908f21(
            arg instanceof clazz_6a117776 && arg.status === 403
              ? local_8e37c22c.notAdmin
              : local_8e37c22c.failed,
          );
        },
      );
    },
    onBan(arg, arg_2, arg_3) {
      let local = arg.state ?? "unread";
      local_24.setBanned(arg.id, arg_2);
      if (arg_3) {
        local_24.setState(arg.id, "hidden");
      }
      local_41d862cb(arg.id, arg_2, arg_3).then(
        () =>
          fn_02908f21(
            arg_3
              ? local_8e37c22c.bannedHidden
              : arg_2
                ? local_8e37c22c.banned
                : local_8e37c22c.unbanned,
          ),
        (arg) => {
          local_24.setBanned(arg.id, !arg_2);
          local_24.setState(arg.id, local);
          fn_02908f21(
            arg instanceof clazz_6a117776 && arg.status === 403
              ? local_8e37c22c.notAdmin
              : local_8e37c22c.failed,
          );
        },
      );
    },
    onReport(arg, arg_2) {
      local_24.setReported(arg.id, true);
      local_7ee0c6be(arg.id, arg_2).then(
        () => {
          local_24.setReported(arg.id, true);
          fn_02908f21(local_8e37c22c.reported);
        },
        (arg) => {
          local_24.setReported(arg.id, false);
          fn_02908f21(
            arg instanceof clazz_6a117776 && arg.status === 429
              ? local_8e37c22c.limit
              : local_8e37c22c.failed,
          );
        },
      );
    },
  });
  local_16.append(local_24.element, local_24.empty);
  async function fn_3(arg) {
    local_10 = local_10 === arg ? 0 : arg;
    local_11.pick(local_10);
    local_24.filter(local_10);
    let local = local_10;
    let local_2 = await local_360a8e1c(arg, 0, undefined, local_10).catch(
      () => {},
    );
    if (local_2 && local === local_10) {
      local_24.add(local_2.reviews, local_2.next);
    }
  }
  local_16.addEventListener("pointerenter", fn_c108c223);
  async function fn_4(arg, arg_2) {
    while (local_3) {
      await new Promise((arg) => setTimeout(arg, 50));
    }
    if (local.mine === null) {
      local_9.wave();
      return false;
    }
    try {
      let local = await local_ea22df15(arg, arg, arg_2);
      await fn_6();
      local_24.raise(local);
      for (let local of local_15213d5c) {
        setTimeout(() => void fn_6().catch(() => {}), local);
      }
      return true;
    } catch (error) {
      if (error instanceof clazz_6a117776 && error.status === 401) {
        fn_6().catch(() => {});
        fn_02908f21(local_8e37c22c.signInFirst);
        return false;
      }
      let local =
        error instanceof clazz_6a117776
          ? error.status === 429
            ? local_8e37c22c.limit
            : local_41c3c9eb[error.reason]
          : undefined;
      fn_02908f21(local ?? local_8e37c22c.failed);
      return false;
    }
  }
  let local_25 = new clazz_98b7e63c(fn_4);
  local_15.append(local_25.element, local_23.element);
  function fn_5(arg) {
    local_22 = arg.me;
    local_24.setLikeMode(!local_22 ? "off" : local_22.signedIn ? "in" : "out");
    let local = arg.wrote === null;
    local_23.show(local_22, local);
    if (local) {
      local_25.element.hidden = local_22?.signedIn === false;
    }
  }
  local_17.share.addEventListener("click", () => {
    let local = local_24.top;
    let local_2 = `${location.origin}/watch?v=${arg}${local ? `&r=${local.id}` : ""}`;
    navigator.clipboard.writeText(local_2).then(
      () => fn_02908f21(local_8e37c22c.copied),
      () => fn_02908f21(local_2),
    );
  });
  async function fn_6() {
    let local = await local_360a8e1c(arg);
    local_21(local);
    fn_5(local);
    local_24.refresh(local.reviews, local.next);
    local_17.mark(local.reviews);
  }
  let local_26 = setInterval(() => {
    if (!document.hidden && !local_3 && local_5) {
      fn_6().catch(() => {});
    }
  }, local_f06debfc_24);
  async function fn_7() {
    let local;
    try {
      local = await local_360a8e1c(
        arg,
        0,
        local_60d82019.get("r") ?? undefined,
      );
    } catch {
      local = {
        ...local_40b76b21,
        reviews: [],
        next: null,
        shared: null,
      };
      fn_02908f21(local_8e37c22c.offline);
    }
    fn_5(local);
    local_24.refresh(local.reviews, local.next);
    local_17.mark(local.reviews);
    if (local.shared) {
      local_24.raise(local.shared);
    }
    local_21(local, false);
    document.title = local_136a9cb9(arg_2.title);
    fn_55d5fdb2(local_13);
    await arg_4.enter(local_17);
    local_5 = true;
    if (local_6) {
      return;
    }
    if (local_ce9f9c1f === "in") {
      (local_25.element.hidden
        ? local_23.element
        : local_25.element
      ).scrollIntoView({
        block: "center",
      });
    }
    if (local_ce9f9c1f === "error") {
      fn_02908f21(local_8e37c22c.signInFailed);
    }
    if (local_ce9f9c1f === "cancel") {
      fn_02908f21(local_8e37c22c.signInCancelled);
    }
    await fn_c4af7cbf(() => local.mine === null && local_9.wave());
  }
  fn_7();
  return () => {
    local_6 = true;
    clearInterval(local_26);
  };
}
async function fn_520c7e01(arg) {
  let local =
    !local_ce9f9c1f &&
    !document.referrer.startsWith(location.origin + local_6060c673);
  let local_2 = new clazz_5cf9a540();
  let local_3 = fn_057b8408(arg);
  local_3.then((arg) => arg && local_2.showPoster(arg));
  if (!local) {
    document.documentElement.setAttribute("data-ne-show", "");
    fn_0f63795c(false);
  }
  let local_4;
  try {
    local_4 = await fn_b6da58f7(arg);
  } catch {
    location.replace(`https://www.youtube.com/watch?v=${arg}`);
    return;
  }
  local_2.fill(local_4);
  let local_5 = await Promise.race([
    local_3,
    new Promise((arg) => setTimeout(arg, local_f06debfc_26)),
  ]);
  if (local && !local_139b9aa8()) {
    await new Promise((arg) => setTimeout(arg, local_f06debfc_27));
  }
  fn_aeb03073(arg, local_4, local_5, {
    async enter(arg) {
      if (local) {
        fn_0f63795c(!local_139b9aa8());
        return fn_50f76deb(local_2, arg);
      }
      local_2.manager.append(arg.element);
      document.documentElement.setAttribute("data-ne-show", "");
    },
  });
}
function fn_47d027a9() {
  fn_8c799690();
}
if (location.pathname === local_6060c673) {
  fn_47d027a9();
} else {
  fn_520c7e01(local_60d82019.get("v") ?? "");
}
