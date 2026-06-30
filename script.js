const coworkingSource = "https://web.pref.hyogo.lg.jp/sr10/documents/coworkinglist_260311.xlsx";

const places = [
  {
    id: "hyogo-coworking-001",
    name: "AOCコワーキングスペース",
    type: "coworking",
    area: "東灘区",
    address: "神戸市東灘区向洋町中1-17 アジア・ワン・センター",
    lat: 34.690742,
    lng: 135.270096,
    source: coworkingSource,
    note: "ビジネスフロアとラボフロアを兼ねた研究施設。アジア諸国との貿易サポートも実施。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-002",
    name: "plug078阪急御影店",
    type: "coworking",
    area: "東灘区",
    address: "神戸市東灘区御影2丁目2-1-2階",
    lat: 34.724354,
    lng: 135.253311,
    source: coworkingSource,
    note: "阪急御影駅前にある保育園と学童を併設したコワーキングスペース。",
    dropin: "あり",
    registration: "住所利用のみOK（登記は無し）",
    consulting: "あり",
    meeting: "なし",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-003",
    name: "ROKKO LINK",
    type: "coworking",
    area: "灘区",
    address: "神戸市灘区篠原南町5-3-11",
    lat: 34.716412,
    lng: 135.227615,
    source: coworkingSource,
    note: "都賀川公園を臨む、元剣道場の高い天井を活かした開放的なコワーキングスペース。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-004",
    name: "コワーキング・ラボ＝コイネー",
    type: "coworking",
    area: "灘区",
    address: "神戸市灘区八幡町4-9-27 六甲ビル203",
    lat: 34.7192,
    lng: 135.233612,
    source: coworkingSource,
    note: "女性限定のコワーキングスペース。子どもを遊ばせながら利用できる落ち着いた空間。",
    dropin: "あり",
    registration: "なし",
    consulting: "あり",
    meeting: "なし",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-005",
    name: "ROKKONOMADO",
    type: "coworking",
    area: "灘区",
    address: "神戸市灘区六甲山町西谷山1878-48",
    lat: 34.753963,
    lng: 135.228119,
    source: coworkingSource,
    note: "六甲山上にあるコワーキングスペース兼宿泊施設。",
    dropin: "なし",
    registration: "",
    consulting: "",
    meeting: "あり",
    cafe: ""
  },
  {
    id: "hyogo-coworking-006",
    name: "Lifestyle Studio SOWELU",
    type: "coworking",
    area: "灘区",
    address: "神戸市灘区水道筋6丁目1-3",
    lat: 34.711243,
    lng: 135.22139,
    source: coworkingSource,
    note: "暮らすように働くことに特化した、まちに開かれた空間。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "あり"
  },
  {
    id: "hyogo-coworking-007",
    name: "起業プラザひょうご",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区浪花町56 三井住友銀行神戸本部ビル2階",
    lat: 34.689014,
    lng: 135.192474,
    source: coworkingSource,
    note: "起業に向けたオフィススペース、専門家アドバイス、セミナー、コミュニティでサポート。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-008",
    name: "120 WORKPLACE KOBE",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区磯上通4丁目1-14 三宮スカイビル6～8F",
    lat: 34.692207,
    lng: 135.199936,
    source: coworkingSource,
    note: "神戸・三宮磯上のレンタルオフィス・コワーキングスペース。",
    dropin: "あり",
    registration: "あり",
    consulting: "なし",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-009",
    name: "ON PAPER",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区江戸町85-1 ベイ・ウイング神戸ビル10F",
    lat: 34.687489,
    lng: 135.194031,
    source: coworkingSource,
    note: "新しい価値をつくり出す人のコミュニティがコンセプトの会員制コワーキング。",
    dropin: "なし",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-010",
    name: "北野メディウム邸",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区山本通2丁目9-19 北野メディウム邸",
    lat: 34.698799,
    lng: 135.189163,
    source: coworkingSource,
    note: "築135年の北野最古の異人館をリノベーションしたコワーキングスペース。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "あり"
  },
  {
    id: "hyogo-coworking-011",
    name: "BIZcomfort神戸元町",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区北長狭通4丁目2-19 アムズ元町ビル1F/4F",
    lat: 34.690613,
    lng: 135.18811,
    source: coworkingSource,
    note: "24時間365日利用可能。元町駅から徒歩1分のコワーキングスペース。",
    dropin: "あり",
    registration: "あり",
    consulting: "なし",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-012",
    name: "BIZcomfort神戸旧居留地",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区伊藤町110-2 YANAGIDAビル7F・8F",
    lat: 34.688541,
    lng: 135.194824,
    source: coworkingSource,
    note: "旧居留地にある24時間365日利用可能なコワーキング・個室オフィス。",
    dropin: "なし",
    registration: "あり",
    consulting: "なし",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-013",
    name: "オープンオフィス 神戸三宮南",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区磯辺通1-1-20 KOWAビル1F/3F",
    lat: 34.690552,
    lng: 135.199799,
    source: coworkingSource,
    note: "個室オフィスからコワーキングまで多彩なプランで事業を支援。",
    dropin: "あり",
    registration: "あり",
    consulting: "なし",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-014",
    name: "カフェプレジドン",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区旭通1丁目1-1",
    lat: 34.697701,
    lng: 135.200684,
    source: coworkingSource,
    note: "落ち着いたカフェ型スペース。経験豊富なスタッフが支援。",
    dropin: "あり",
    registration: "なし",
    consulting: "あり",
    meeting: "あり",
    cafe: "あり"
  },
  {
    id: "hyogo-coworking-015",
    name: "BIZcomfort神戸三宮",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区下山手通2-13-3 建創ビル8/9F",
    lat: 34.693008,
    lng: 135.18924,
    source: coworkingSource,
    note: "各線三ノ宮駅から徒歩5分。個室オフィスやブース席あり。",
    dropin: "あり",
    registration: "あり",
    consulting: "なし",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-016",
    name: "リージャス 神戸国際会館ビジネスセンター",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区御幸通8-1-6 神戸国際会館22階",
    lat: 34.691883,
    lng: 135.195938,
    source: coworkingSource,
    note: "各線三ノ宮駅から徒歩2分。個室オフィスからコワーキングまで対応。",
    dropin: "あり",
    registration: "あり",
    consulting: "なし",
    meeting: "あり",
    cafe: "あり"
  },
  {
    id: "hyogo-coworking-017",
    name: "Open Space DEP. Motomachi Kobe",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区三宮町3-1-16 三星ビル4階南室",
    lat: 34.689346,
    lng: 135.190384,
    source: coworkingSource,
    note: "クリエイターのためのコミュニティ型コワーキングスペース。",
    dropin: "なし",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-018",
    name: "plug078",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区北野町1丁目1番 ANAクラウンプラザホテル神戸4階",
    lat: 34.700108,
    lng: 135.193039,
    source: coworkingSource,
    note: "新神戸駅直結。テレワーク対応の部屋と泊まれるオフィスが特徴。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-019",
    name: "coloco",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区磯上通6-1-17 ウェンブレービル7階",
    lat: 34.692585,
    lng: 135.198105,
    source: coworkingSource,
    note: "会員同士のコミュニケーション作りを大切にしたスペース。",
    dropin: "なし",
    registration: "あり",
    consulting: "なし",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-020",
    name: "スペースアルファ三宮",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区三宮町1-9-1 センタープラザ東館6階",
    lat: 34.691673,
    lng: 135.192444,
    source: coworkingSource,
    note: "会議室、コワーキングスペース、セミナーなどの学びコンテンツを提供。",
    dropin: "あり",
    registration: "なし",
    consulting: "なし",
    meeting: "あり",
    cafe: "あり"
  },
  {
    id: "hyogo-coworking-021",
    name: "カフーツ",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区多聞通2-1-17-101",
    lat: 34.681938,
    lng: 135.17778,
    source: coworkingSource,
    note: "日本初のコワーキング。個人の目的達成や地域課題解決を支援。",
    dropin: "あり",
    registration: "なし",
    consulting: "あり",
    meeting: "なし",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-022",
    name: "インキュベーションオフィス エリンサーブ",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区海岸通3丁目1番1号 KCCビル（受付：4F）",
    lat: 34.685837,
    lng: 135.187256,
    source: coworkingSource,
    note: "バーチャルオフィス、コワーキング、専用ブース、個室を完備。",
    dropin: "なし",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "あり"
  },
  {
    id: "hyogo-coworking-023",
    name: "ANCHOR KOBE",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区加納町4丁目2番1号 神戸三宮阪急ビル15階",
    lat: 34.69405,
    lng: 135.193619,
    source: coworkingSource,
    note: "三宮駅直結のビジネス交流拠点。",
    dropin: "あり",
    registration: "なし",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-024",
    name: "あすてっぷコワーキング",
    type: "coworking",
    area: "中央区",
    address: "神戸市中央区橘通3-4-3 神戸市男女共同参画センター",
    lat: 34.681423,
    lng: 135.174149,
    source: coworkingSource,
    note: "神戸市が運営する、働く女性・働きたい女性のための無料一時保育付きコワーキングスペース。",
    dropin: "あり",
    registration: "なし",
    consulting: "あり",
    meeting: "なし",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-025",
    name: "コワーキングスペースケレケレ",
    type: "coworking",
    area: "北区",
    address: "神戸市北区山田町下谷上字西畑11",
    lat: 34.760715,
    lng: 135.154587,
    source: coworkingSource,
    note: "古民家シェアハウス併設の小さなコワーキングスペース。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "なし",
    cafe: "あり"
  },
  {
    id: "hyogo-coworking-026",
    name: "Coworking space F",
    type: "coworking",
    area: "北区",
    address: "神戸市北区山田町下谷上字西畑18",
    lat: 34.760441,
    lng: 135.153305,
    source: coworkingSource,
    note: "静かな環境で仕事や学習に使えるコワーキングスペース。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-027",
    name: "NOWALL KOBE",
    type: "coworking",
    area: "北区",
    address: "神戸市北区山田町原野字舟田39-4",
    lat: 34.764633,
    lng: 135.14502,
    source: coworkingSource,
    note: "ワーケーション、創作展示、動画撮影、研修会などにも使えるスペース。",
    dropin: "あり",
    registration: "なし",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-028",
    name: "Sobani Omusubi",
    type: "coworking",
    area: "長田区",
    address: "神戸市長田区二葉町2丁目5-10",
    lat: 34.654358,
    lng: 135.150574,
    source: coworkingSource,
    note: "キッズスペースがある商店街のコワーキングスペース。",
    dropin: "なし",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-029",
    name: "ヨンバンカンニカイ",
    type: "coworking",
    area: "長田区",
    address: "神戸市長田区久保町6-1-1 アスタくにづか4番館2階",
    lat: 34.652966,
    lng: 135.147141,
    source: coworkingSource,
    note: "自然をイメージしたカフェのようなコワーキングスペース。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "hyogo-coworking-030",
    name: "コワーキング＆レンタルスペース 「MASU-p（マスピー）板宿」",
    type: "coworking",
    area: "須磨区",
    address: "神戸市須磨区戎町3丁目1-8 グランディアルネ板宿202",
    lat: 34.65799,
    lng: 135.135178,
    source: coworkingSource,
    note: "板宿駅より徒歩3分の便利なコワーキング＆レンタルスペース。",
    dropin: "あり",
    registration: "あり",
    consulting: "あり",
    meeting: "あり",
    cafe: "なし"
  },
  {
    id: "kaikatsu-grand-rokko",
    name: "快活CLUB グランド六甲店",
    type: "netcafe",
    area: "灘区 / 六甲道",
    address: "神戸市灘区友田町5-2-1 グランド六甲ビル2F",
    lat: 34.7114022804,
    lng: 135.2367403147,
    source: "https://www.kaikatsu.jp/shop/detail/20568.html",
    note: "ネットカフェ・漫画喫茶"
  },
  {
    id: "kaikatsu-kosoku-nagata",
    name: "快活CLUB 高速長田駅前店",
    type: "netcafe",
    area: "長田区 / 高速長田",
    address: "神戸市長田区四番町8-3 長田セントラルビル2F",
    lat: 34.6674798804,
    lng: 135.1487968152,
    source: "https://www.kaikatsu.jp/shop/detail/20941.html",
    note: "ネットカフェ・漫画喫茶"
  },
  {
    id: "kaikatsu-ikawadani",
    name: "快活CLUB 神戸伊川谷店",
    type: "netcafe",
    area: "西区 / 伊川谷",
    address: "神戸市西区伊川谷町潤和696",
    lat: 34.6667760804,
    lng: 135.0016582152,
    source: "https://www.kaikatsu.jp/shop/detail/20943.html",
    note: "ネットカフェ・漫画喫茶"
  },
  {
    id: "kaikatsu-motomachi",
    name: "快活CLUB 神戸元町駅前店",
    type: "netcafe",
    area: "中央区 / 元町",
    address: "神戸市中央区元町通3-12-1 2・3F",
    lat: 34.6885357804,
    lng: 135.1838901147,
    source: "https://www.kaikatsu.jp/shop/detail/20564.html",
    note: "ネットカフェ・漫画喫茶"
  },
  {
    id: "kaikatsu-sannomiya-west",
    name: "快活CLUB 三宮駅西口店",
    type: "netcafe",
    area: "中央区 / 三宮",
    address: "神戸市中央区北長狭通1-3-9 DAIビルB1-5F",
    lat: 34.6935876,
    lng: 135.1925969,
    source: "https://www.kaikatsu.jp/shop/detail/20570.html",
    note: "ネットカフェ・漫画喫茶"
  },
  {
    id: "kaikatsu-sannomiya",
    name: "快活CLUB 三宮駅前店",
    type: "netcafe",
    area: "中央区 / 三宮",
    address: "神戸市中央区旭通5-3-2 タツミビルディング6-8F",
    lat: 34.6955729804,
    lng: 135.1942033147,
    source: "https://www.kaikatsu.jp/shop/detail/20562.html",
    note: "ネットカフェ・漫画喫茶"
  },
  {
    id: "kaikatsu-suzurandai",
    name: "快活CLUB 鈴蘭台店",
    type: "netcafe",
    area: "北区 / 鈴蘭台",
    address: "神戸市北区山田町小部法殿ノ下25-2",
    lat: 34.7294531706,
    lng: 135.1592300573,
    source: "https://www.kaikatsu.jp/shop/detail/20558.html",
    note: "ネットカフェ・漫画喫茶"
  },
  {
    id: "mine-time-itayado",
    name: "MINE TIME板宿駅前店",
    type: "netcafe",
    area: "須磨区 / 板宿",
    address: "神戸市須磨区平田町2-2-6 板宿ビル5F",
    lat: 34.660179,
    lng: 135.134491,
    source: "https://www.xn--pckhtyr3f0e1k.jp/kameiten/28_itayado/",
    note: "板宿駅徒歩1分のインターネットカフェ・漫画喫茶"
  }
];

const labels = {
  coworking: "コワーキング",
  netcafe: "ネットカフェ"
};

const map = L.map("map", {
  zoomControl: false
}).setView([34.6925, 135.195], 12);

L.control.zoom({
  position: "bottomright"
}).addTo(map);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const markerLayer = L.layerGroup().addTo(map);
const markers = new Map();
let activeFilter = "all";
let searchText = "";

const placeList = document.querySelector("#placeList");
const template = document.querySelector("#placeCardTemplate");
const totalCount = document.querySelector("#totalCount");
const coworkingCount = document.querySelector("#coworkingCount");
const netcafeCount = document.querySelector("#netcafeCount");
const searchInput = document.querySelector("#searchInput");
const resetView = document.querySelector("#resetView");
const segments = document.querySelectorAll(".segment");

function createIcon(type) {
  return L.divIcon({
    className: "",
    html: `<div class="marker-pin ${type}"><span>${type === "coworking" ? "C" : "N"}</span></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -26]
  });
}

function popupHtml(place) {
  return `
    <div class="popup-title">${place.name}</div>
    <span class="popup-kind ${place.type}">${labels[place.type]}</span>
    <div class="popup-address">${place.address}</div>
    <div class="popup-features">${featureSummary(place)}</div>
    <a class="popup-link" href="${place.source}" target="_blank" rel="noreferrer">出典を見る</a>
  `;
}

function normalize(value) {
  return value.toLowerCase().replace(/\s+/g, "");
}

function featureSummary(place) {
  if (place.type !== "coworking") {
    return place.note;
  }

  const features = [
    ["ドロップイン", place.dropin],
    ["住所利用・登記", place.registration],
    ["相談受付", place.consulting],
    ["会議室", place.meeting],
    ["飲食店併設", place.cafe]
  ].filter(([, value]) => value);

  return features.map(([key, value]) => `${key}: ${value}`).join(" / ");
}

function filteredPlaces() {
  const query = normalize(searchText);
  return places.filter((place) => {
    const matchesType = activeFilter === "all" || place.type === activeFilter;
    const searchTarget = normalize(`${place.name} ${place.area} ${place.address} ${place.note} ${featureSummary(place)}`);
    return matchesType && (!query || searchTarget.includes(query));
  });
}

function drawMap(items) {
  markerLayer.clearLayers();
  markers.clear();

  items.forEach((place) => {
    const marker = L.marker([place.lat, place.lng], {
      icon: createIcon(place.type),
      title: place.name
    }).bindPopup(popupHtml(place));

    marker.addTo(markerLayer);
    markers.set(place.id, marker);
  });

  if (items.length > 0) {
    const bounds = L.latLngBounds(items.map((place) => [place.lat, place.lng]));
    map.fitBounds(bounds, {
      padding: [34, 34],
      maxZoom: activeFilter === "all" && !searchText ? 12 : 15
    });
  }
}

function drawList(items) {
  placeList.replaceChildren();

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "lead";
    empty.textContent = "条件に合う施設がありません。検索語を変えてみてください。";
    placeList.append(empty);
    return;
  }

  items.forEach((place) => {
    const node = template.content.firstElementChild.cloneNode(true);
    const main = node.querySelector(".place-main");
    const pill = node.querySelector(".type-pill");
    const name = node.querySelector(".place-name");
    const address = node.querySelector(".place-address");
    const area = node.querySelector(".place-area");
    const source = node.querySelector(".place-source");

    pill.textContent = labels[place.type];
    pill.classList.add(place.type);
    name.textContent = place.name;
    address.textContent = place.address;
    area.textContent = place.area;
    source.href = place.source;
    source.textContent = place.type === "coworking" ? "兵庫県リスト" : "公式ページ";

    main.addEventListener("click", () => {
      const marker = markers.get(place.id);
      map.setView([place.lat, place.lng], 16, { animate: true });
      marker?.openPopup();
    });

    placeList.append(node);
  });
}

function updateStats(items) {
  totalCount.textContent = items.length;
  coworkingCount.textContent = items.filter((place) => place.type === "coworking").length;
  netcafeCount.textContent = items.filter((place) => place.type === "netcafe").length;
}

function render() {
  const items = filteredPlaces();
  updateStats(items);
  drawMap(items);
  drawList(items);
}

segments.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    segments.forEach((segment) => {
      const isActive = segment === button;
      segment.classList.toggle("is-active", isActive);
      segment.setAttribute("aria-selected", String(isActive));
    });
    render();
  });
});

searchInput.addEventListener("input", (event) => {
  searchText = event.target.value;
  render();
});

resetView.addEventListener("click", () => {
  activeFilter = "all";
  searchText = "";
  searchInput.value = "";
  segments.forEach((segment) => {
    const isActive = segment.dataset.filter === "all";
    segment.classList.toggle("is-active", isActive);
    segment.setAttribute("aria-selected", String(isActive));
  });
  render();
});

render();
