const places = [
  {
    id: "ad", no: 1, code: "AD", category: "admin", x: 43.8, y: 73.5,
    name: { zh: "行政大樓", en: "Administration Building" },
    description: {
      zh: "校級行政中心，設有校長室、教務處、總務處等行政單位。",
      en: "The university's administration hub, with the President's Office, Academic Affairs, General Affairs and other offices."
    },
    features: { zh: ["校長室・秘書室", "教務處・總務處", "主計室・人事室"], en: ["President's Office", "Academic & General Affairs", "Accounting & Personnel"] }
  },
  {
    id: "sac", no: 2, code: "SAC", category: "public", x: 21.6, y: 54.4,
    name: { zh: "學生活動中心", en: "Student Activity Center" },
    description: {
      zh: "學生事務與學生活動的重要據點，也設有原住民族學生資源中心。",
      en: "A hub for student affairs and activities, also home to the Indigenous Students Resource Center."
    },
    features: { zh: ["學生事務處", "原住民族學生資源中心"], en: ["Office of Student Affairs", "Indigenous Students Resource Center"] }
  },
  {
    id: "gym", no: 3, code: "GYM", category: "public", x: 13.8, y: 51.5,
    name: { zh: "體育館", en: "Gymnasium" },
    description: {
      zh: "體育課程與校園運動空間，館內設有體育室和健康中心。",
      en: "A campus sports and physical education facility, with the Physical Education Office and Health Center."
    },
    features: { zh: ["體育室", "衛生保健組・健康中心"], en: ["Physical Education Office", "Health Center"] }
  },
  {
    id: "ib", no: 4, code: "IB", category: "admin", x: 53.6, y: 77.4,
    name: { zh: "國際大樓", en: "International Building" },
    description: {
      zh: "國際交流、研究發展與語言學習相關單位的所在大樓。",
      en: "A base for international affairs, research and development, and language learning."
    },
    features: { zh: ["國際事務處・研究發展處", "語言中心・推廣教育中心", "環安室・教學發展中心"], en: ["International Affairs & R&D", "Language Center", "Continuing Education & EHS"] }
  },
  {
    id: "t3", no: 5, code: "T3", category: "academic", x: 21.8, y: 43.3,
    name: { zh: "第三教學大樓", en: "Third Teaching Building" },
    description: {
      zh: "教學大樓，校內配置說明列有總務處保管組與檔案室。",
      en: "A teaching building; the university directory lists the Property Management and Documentation divisions here."
    },
    features: { zh: ["總務處保管組", "總務處檔案室"], en: ["Property Management Division", "Documentation Division"] }
  },
  {
    id: "ia", no: 6, code: "IA", category: "academic", x: 9.4, y: 58.0,
    name: { zh: "醫揚大樓", en: "IA Building" },
    description: {
      zh: "產學合作與創新研發據點，聚集多個研究中心與育成服務單位。",
      en: "An industry-academia and innovation hub, with research centers and business incubation services."
    },
    features: { zh: ["產學營運處・創新育成中心", "AI遊戲研發中心", "物聯網・資安研究中心"], en: ["Industry-Academia Collaboration", "AI Game Research Center", "IoT & Information Security"] }
  },
  {
    id: "t1", no: 7, code: "T1", category: "academic", x: 26.3, y: 73.2,
    name: { zh: "第一教學大樓", en: "First Teaching Building" },
    description: {
      zh: "工程學院及自動化與控制研究所的教學研究空間。",
      en: "Teaching and research space for the College of Engineering and the Graduate Institute of Automation and Control."
    },
    features: { zh: ["工程學院", "自動化及控制研究所"], en: ["College of Engineering", "Graduate Institute of Automation and Control"] }
  },
  {
    id: "e1", no: 8, code: "E1", category: "academic", x: 31.1, y: 57.0,
    name: { zh: "工程一館", en: "Engineering Building I" },
    description: {
      zh: "機械工程系與材料科學及工程系的教學研究空間。",
      en: "Teaching and research space for Mechanical Engineering and Materials Science and Engineering."
    },
    features: { zh: ["機械工程系", "材料科學與工程系"], en: ["Mechanical Engineering", "Materials Science and Engineering"] }
  },
  {
    id: "e2", no: 9, code: "E2", category: "academic", x: 54.2, y: 60.4,
    name: { zh: "工程二館", en: "Engineering Building II" },
    description: {
      zh: "化學工程系與營建工程系的教學研究空間。",
      en: "Teaching and research space for Chemical Engineering and Civil and Construction Engineering."
    },
    features: { zh: ["化學工程系", "營建工程系"], en: ["Chemical Engineering", "Civil and Construction Engineering"] }
  },
  {
    id: "ma", no: 10, code: "MA", category: "academic", x: 50.3, y: 51.5,
    name: { zh: "管理大樓", en: "Management Building" },
    description: {
      zh: "管理學院所在地，設有工業管理、企業管理與資訊管理等單位。",
      en: "Home of the College of Management, including Industrial Management, Business Administration and Information Management."
    },
    features: { zh: ["管理學院", "工業管理・企業管理", "資訊管理系"], en: ["College of Management", "Industrial & Business Management", "Information Management"] }
  },
  {
    id: "ee", no: 11, code: "EE", category: "academic", x: 53.2, y: 37.1,
    name: { zh: "電資館", en: "Electrical and Computer Engineering Building" },
    description: {
      zh: "電子工程、電機工程與光電工程相關系所的教學研究空間。",
      en: "Teaching and research space for Electronic Engineering, Electrical Engineering and Electro-Optical Engineering."
    },
    features: { zh: ["電子工程系", "電機工程系", "光電工程研究所"], en: ["Electronic Engineering", "Electrical Engineering", "Electro-Optical Engineering"] }
  },
  {
    id: "t2", no: 12, code: "T2", category: "academic", x: 58.2, y: 43.3,
    name: { zh: "第二教學大樓", en: "Second Teaching Building" },
    description: {
      zh: "電資學院的教學空間，另設有第二教學大樓餐廳。",
      en: "Teaching space for the College of Electrical and Computer Science; the T2 Cafeteria is also here."
    },
    features: { zh: ["電資學院", "第二教學大樓餐廳"], en: ["College of Electrical and Computer Science", "T2 Cafeteria"] }
  },
  {
    id: "rb", no: 13, code: "RB", category: "academic", x: 29.7, y: 81.0,
    name: { zh: "綜合研究大樓", en: "Research Building" },
    description: {
      zh: "設計學院與建築系、設計系等單位的研究和教學空間。",
      en: "Research and teaching space for the College of Design, Architecture and Design departments."
    },
    features: { zh: ["設計學院・建築系", "設計系・電算中心", "國際會議室・演講廳"], en: ["College of Design & Architecture", "Design Department & Computer Center", "Conference Rooms & Lecture Hall"] }
  },
  {
    id: "t4", no: 14, code: "T4", category: "academic", x: 29.1, y: 67.8,
    name: { zh: "第四教學大樓", en: "Fourth Teaching Building" },
    description: {
      zh: "人文社會學院及應用外語、資訊工程等單位的教學研究空間。",
      en: "Teaching and research space for Liberal Arts and Social Sciences, Applied Foreign Languages and Computer Science."
    },
    features: { zh: ["人文社會學院", "應用外語系・資訊工程系", "師資培育中心"], en: ["College of Liberal Arts and Social Sciences", "Applied Foreign Languages & Computer Science", "Teacher Education Center"] }
  },
  {
    id: "tr", no: 15, code: "TR", category: "academic", x: 9.5, y: 73.5,
    name: { zh: "研揚大樓", en: "TR Building" },
    description: {
      zh: "應用科技學院所在地，設有醫學工程、科技管理與專利等研究所。",
      en: "Home of the College of Applied Sciences, with programs in Biomedical Engineering, Technology Management and Patent studies."
    },
    features: { zh: ["應用科技學院", "醫學工程・科技管理", "專利研究所"], en: ["College of Applied Sciences", "Biomedical Engineering & Technology Management", "Graduate Institute of Patent"] }
  },
  {
    id: "haoyang", no: 16, code: "HY", category: "academic", x: 50.1, y: 33.6,
    name: { zh: "浩揚實驗大樓", en: "Haoyang Experimental Building" },
    description: {
      zh: "產學創新學院與臺灣高速 3D 列印研究中心的所在大樓。",
      en: "Home of the Industry-Academia Innovation College and Taiwan High Speed 3D Printing Research Center."
    },
    features: { zh: ["產學創新學院", "臺灣高速 3D 列印研究中心"], en: ["Industry-Academia Innovation College", "Taiwan High Speed 3D Printing Research Center"] }
  },
  {
    id: "library", no: 17, code: "LIB", category: "public", x: 36.1, y: 77.4,
    name: { zh: "圖書館", en: "Library" },
    description: {
      zh: "臺科大校園圖書館，位於校園南側教學與研究區域。",
      en: "The campus library, located in the southern teaching and research area."
    },
    features: { zh: ["圖書館"], en: ["Library"] }
  },
  {
    id: "au", no: 18, code: "AU", category: "public", x: 29.3, y: 72.1,
    name: { zh: "視聽館", en: "Auditorium" },
    description: {
      zh: "校園內的視聽館，鄰近第一教學大樓與運動場。",
      en: "The campus auditorium, near the First Teaching Building and athletic field."
    },
    features: { zh: ["視聽館"], en: ["Auditorium"] }
  },
  {
    id: "pool", no: 19, code: "POOL", category: "public", x: 13.5, y: 42.9,
    name: { zh: "游泳池", en: "Swimming Pool" },
    description: {
      zh: "校園游泳池，位於體育館及學生活動中心北側。",
      en: "The campus swimming pool, north of the Gymnasium and Student Activity Center."
    },
    features: { zh: ["游泳池"], en: ["Swimming Pool"] }
  },
  {
    id: "cafeteria-2", no: 20, code: "SAC CAFE 02", category: "public", x: 24.8, y: 56.7,
    name: { zh: "活動中心第二餐廳", en: "Second Cafeteria of the Student Center" },
    description: {
      zh: "位於學生活動中心旁的第二餐廳。",
      en: "The second cafeteria beside the Student Activity Center."
    },
    features: { zh: ["活動中心第二餐廳"], en: ["Second Cafeteria of the Student Center"] }
  },
  {
    id: "post", no: 21, code: "POST", category: "public", x: 25.0, y: 60.0,
    name: { zh: "郵局", en: "Post Office" },
    description: {
      zh: "設於學生活動中心周邊的校園郵局。",
      en: "The campus post office, beside the Student Activity Center."
    },
    features: { zh: ["郵局"], en: ["Post Office"] }
  },
  {
    id: "cafeteria-1", no: 22, code: "SAC CAFE 01", category: "public", x: 24.8, y: 64.0,
    name: { zh: "活動中心第一餐廳", en: "First Cafeteria of the Student Center" },
    description: {
      zh: "位於學生活動中心旁的第一餐廳。",
      en: "The first cafeteria beside the Student Activity Center."
    },
    features: { zh: ["活動中心第一餐廳"], en: ["First Cafeteria of the Student Center"] }
  },
  {
    id: "ia-cafe", no: 23, code: "IA CAFE", category: "public", x: 11.5, y: 60.5,
    name: { zh: "醫揚餐廳", en: "IA Cafeteria" },
    description: {
      zh: "位於醫揚大樓旁的校園餐廳。",
      en: "The campus cafeteria beside the IA Building."
    },
    features: { zh: ["醫揚餐廳"], en: ["IA Cafeteria"] }
  },
  {
    id: "t2-cafe", no: 24, code: "T2 CAFE", category: "public", x: 53.7, y: 51.2,
    name: { zh: "第二教學大樓餐廳", en: "T2 Cafeteria" },
    description: {
      zh: "位於第二教學大樓內的餐廳。",
      en: "The cafeteria inside the Second Teaching Building."
    },
    features: { zh: ["第二教學大樓餐廳"], en: ["T2 Cafeteria"] }
  },
  {
    id: "parking", no: 25, code: "P", category: "public", x: 66.0, y: 25.1,
    name: { zh: "碩博士停車場", en: "Graduate Student Parking Lot" },
    description: {
      zh: "官方校園圖標示的碩博士停車場。",
      en: "The graduate student parking lot marked on the official campus map."
    },
    features: { zh: ["碩博士停車場"], en: ["Graduate Student Parking Lot"] }
  },
  {
    id: "dorm-1", no: 26, code: "DORM 01", category: "living", x: 28.6, y: 35.1,
    name: { zh: "第一學生宿舍", en: "First Student Dormitory" },
    description: {
      zh: "校園北側的學生宿舍之一。",
      en: "One of the student residences on the north side of campus."
    },
    features: { zh: ["第一學生宿舍"], en: ["First Student Dormitory"] }
  },
  {
    id: "dorm-2", no: 27, code: "DORM 02", category: "living", x: 44.1, y: 35.0,
    name: { zh: "第二學生宿舍", en: "Second Student Dormitory" },
    description: {
      zh: "校園北側的學生宿舍之一。",
      en: "One of the student residences on the north side of campus."
    },
    features: { zh: ["第二學生宿舍"], en: ["Second Student Dormitory"] }
  },
  {
    id: "dorm-3", no: 28, code: "DORM 03", category: "living", x: 38.7, y: 34.2,
    name: { zh: "第三學生宿舍", en: "Third Student Dormitory" },
    description: {
      zh: "校園北側的學生宿舍之一。",
      en: "One of the student residences on the north side of campus."
    },
    features: { zh: ["第三學生宿舍"], en: ["Third Student Dormitory"] }
  },
  {
    id: "faculty-1", no: 29, code: "FACULTY DORM 01", category: "living", x: 42.5, y: 24.9,
    name: { zh: "職務一舍", en: "First Faculty Dormitory" },
    description: {
      zh: "官方校園圖標示的教職員宿舍。",
      en: "Faculty housing marked on the official campus map."
    },
    features: { zh: ["職務一舍"], en: ["First Faculty Dormitory"] }
  },
  {
    id: "faculty-2", no: 30, code: "FACULTY DORM 02", category: "living", x: 47.4, y: 25.1,
    name: { zh: "職務二舍", en: "Second Faculty Dormitory" },
    description: {
      zh: "官方校園圖標示的教職員宿舍。",
      en: "Faculty housing marked on the official campus map."
    },
    features: { zh: ["職務二舍"], en: ["Second Faculty Dormitory"] }
  },
  {
    id: "faculty-3", no: 31, code: "FACULTY DORM 03", category: "living", x: 52.3, y: 25.1,
    name: { zh: "職務三舍", en: "Third Faculty Dormitory" },
    description: {
      zh: "官方校園圖標示的教職員宿舍。",
      en: "Faculty housing marked on the official campus map."
    },
    features: { zh: ["職務三舍"], en: ["Third Faculty Dormitory"] }
  },
  {
    id: "intl-house-1", no: 32, code: "IH 01", category: "living", x: 35.4, y: 36.4,
    name: { zh: "國際會館一館", en: "International House 1" },
    description: {
      zh: "官方校園圖列出的國際會館住宿空間。",
      en: "International House accommodation listed on the official campus map."
    },
    features: { zh: ["國際會館一館"], en: ["International House 1"] }
  },
  {
    id: "intl-house-2", no: 33, code: "IH 02", category: "living", x: 19.7, y: 41.7,
    name: { zh: "國際會館二館", en: "International House 2" },
    description: {
      zh: "官方校園圖列出的國際會館住宿空間。",
      en: "International House accommodation listed on the official campus map."
    },
    features: { zh: ["國際會館二館"], en: ["International House 2"] }
  }
];

const uiCopy = {
  zh: {
    brandName: "臺科校園散步圖",
    brandCaption: "校園地圖與地點介紹",
    nav: { home: "首頁", map: "校園地圖", places: "地點索引" },
    heroKicker: "從熟悉的校園，走出一條新路。",
    titleLineOne: "臺科大",
    titleLineTwo: "校園散步圖",
    heroIntro: "點開一棟大樓，看看裡面有哪些單位與空間。從熟悉的地方開始，重新逛逛臺科大。",
    startButton: "開始看地圖",
    heroNote: "大樓、宿舍、餐廳和校園設施都在這張圖裡。",
    libraryPin: "圖書館",
    mapCallout: "從 T4 開始逛",
    mapCalloutNote: "再跟著好奇心，走到下一站。",
    mapMarginNote: "校園一角",
    shortcutsTitle: "從哪裡開始？",
    allPlacesLink: "瀏覽全部地點",
    mapPageKicker: "互動校園圖",
    mapPageTitle: "點一個編號，看看這裡。",
    openIndexLink: "改用地點索引",
    indexKicker: "校園地點索引",
    indexTitle: "挑一個地方，開始散步。",
    backToMap: "回到校園地圖",
    directoryLabel: "地點一覽",
    searchLabel: "搜尋校園地點",
    searchPlaceholder: "搜尋大樓、代碼或單位",
    directoryNote: "依官方校園圖的編號整理。",
    mapLabel: "校園平面配置圖",
    mapMeta: "點選圖上的編號，查看地點介紹",
    indexCount: (shown, total) => "顯示 " + shown + " / " + total + " 個地點",
    pageStatus: (page, pages) => "第 " + page + " / " + pages + " 頁",
    insideLabel: "主要單位與設施",
    officialDetails: "校方配置說明",
    mapSource: "地圖來源：國立臺灣科技大學官方校內配置圖",
    sourceLink: "查看原始地圖",
    closeLabel: "關閉介紹",
    empty: "沒有找到符合條件的地點，試試大樓名稱或代碼。",
    result: (shown, total) => "顯示 " + shown + " 個，共 " + total + " 個地點",
    categories: { all: "全部", admin: "行政", academic: "教學研究", public: "生活設施", living: "住宿" },
    categoryNames: { admin: "行政", academic: "教學研究", public: "生活設施", living: "住宿生活" }
  },
  en: {
    brandName: "Taiwan Tech Campus Guide",
    brandCaption: "Map and place notes",
    nav: { home: "Home", map: "Campus map", places: "Places" },
    heroKicker: "Take a new path through familiar places.",
    titleLineOne: "Taiwan Tech",
    titleLineTwo: "Campus map",
    heroIntro: "Tap a building to see the departments and spaces inside. Start somewhere familiar and take a fresh walk around Taiwan Tech.",
    startButton: "Find a place",
    heroNote: "Buildings, dormitories, cafés and campus facilities are all on the map.",
    libraryPin: "Library",
    mapCallout: "Start your walk at T4",
    mapCalloutNote: "Then follow your curiosity.",
    mapMarginNote: "A campus corner",
    shortcutsTitle: "Choose a place to start",
    allPlacesLink: "Browse all places",
    mapPageKicker: "Interactive campus map",
    mapPageTitle: "Choose a number to explore.",
    openIndexLink: "Open the place index",
    indexKicker: "Campus place index",
    indexTitle: "Choose a place and start wandering.",
    backToMap: "Back to the campus map",
    directoryLabel: "All places",
    searchLabel: "Search campus places",
    searchPlaceholder: "Search a building, code or unit",
    directoryNote: "Locations follow the numbers on the official campus map.",
    mapLabel: "Campus layout",
    mapMeta: "Choose a map number to see details",
    indexCount: (shown, total) => "Showing " + shown + " of " + total + " places",
    pageStatus: (page, pages) => "Page " + page + " of " + pages,
    insideLabel: "Departments and facilities",
    officialDetails: "Official campus directory",
    mapSource: "Map source: National Taiwan University of Science and Technology",
    sourceLink: "View the original map",
    closeLabel: "Close information",
    empty: "No places match. Try another building name or code.",
    result: (shown, total) => "Showing " + shown + " of " + total + " places",
    categories: { all: "All", admin: "Admin", academic: "Academic", public: "Campus life", living: "Housing" },
    categoryNames: { admin: "Administration", academic: "Academic", public: "Campus life", living: "Housing" }
  }
};

let language = "zh";
let activeFilter = "all";
let selectedId = null;
let currentIndexPage = 1;
const indexPageSizeDesktop = 12;

const mapFrame = document.getElementById("map-frame");
const hotspotLayer = document.getElementById("hotspot-layer");
const infoCard = document.getElementById("info-card");
const placeList = document.getElementById("place-list");
const searchInput = document.getElementById("place-search");
const resultCount = document.getElementById("result-count");
const indexSearch = document.getElementById("index-search");
const placeGrid = document.getElementById("place-grid");
const indexCount = document.getElementById("index-count");

function getPlace(id) {
  return places.find((place) => place.id === id);
}

function currentName(place) {
  return place.name[language];
}

function addHotspots() {
  places.forEach((place) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-hotspot";
    button.dataset.id = place.id;
    button.style.left = place.x + "%";
    button.style.top = place.y + "%";
    button.setAttribute("aria-pressed", "false");
    const number = document.createElement("span");
    number.textContent = String(place.no);
    button.appendChild(number);
    button.addEventListener("click", () => {
      if (selectedId === place.id) closeInfo();
      else selectPlace(place.id);
    });
    hotspotLayer.appendChild(button);
  });
  updateHotspotLabels();
}

function updateHotspotLabels() {
  hotspotLayer.querySelectorAll(".map-hotspot").forEach((button) => {
    const place = getPlace(button.dataset.id);
    button.setAttribute("aria-label", place.no + ". " + currentName(place));
    button.title = currentName(place);
  });
}

function currentPlaces(queryText) {
  const query = (queryText || "").trim().toLocaleLowerCase();
  return places.filter((place) => {
    const matchesCategory = activeFilter === "all" || place.category === activeFilter;
    const searchText = [
      place.name.zh, place.name.en, place.code,
      place.description.zh, place.description.en,
      ...place.features.zh, ...place.features.en
    ].join(" ").toLocaleLowerCase();
    return matchesCategory && (!query || searchText.includes(query));
  });
}

function currentIndexPageSize() {
  return window.matchMedia("(max-width: 720px)").matches ? 8 : indexPageSizeDesktop;
}

function syncFilterButtons() {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === activeFilter);
    button.setAttribute("aria-pressed", String(button.dataset.filter === activeFilter));
    button.textContent = uiCopy[language].categories[button.dataset.filter];
  });
}

function renderHomeCounts() {
  ["admin", "academic", "public", "living"].forEach((category) => {
    const count = places.filter((place) => place.category === category).length;
    const element = document.getElementById("count-" + category);
    if (element) element.textContent = language === "zh" ? count + " 個地點" : count + " places";
  });
  document.querySelectorAll("[data-home-category]").forEach((element) => {
    element.textContent = uiCopy[language].categoryNames[element.dataset.homeCategory];
  });
}

function renderList() {
  const filtered = currentPlaces(searchInput.value);
  placeList.textContent = "";
  resultCount.textContent = uiCopy[language].result(filtered.length, places.length);

  if (!filtered.length) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = uiCopy[language].empty;
    placeList.appendChild(empty);
  }

  filtered.forEach((place) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "place-button" + (selectedId === place.id ? " is-active" : "");
    button.dataset.id = place.id;
    button.setAttribute("aria-pressed", String(selectedId === place.id));

    const number = document.createElement("span");
    number.className = "place-number";
    number.textContent = String(place.no);

    const nameWrap = document.createElement("span");
    nameWrap.className = "place-name-wrap";
    const name = document.createElement("span");
    name.className = "place-name";
    name.textContent = currentName(place);
    const code = document.createElement("span");
    code.className = "place-code";
    code.textContent = place.code;
    nameWrap.append(name, code);

    const arrow = document.createElement("span");
    arrow.className = "place-chevron";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "✳";

    button.append(number, nameWrap, arrow);
    button.addEventListener("click", () => {
      if (selectedId === place.id) closeInfo();
      else selectPlace(place.id);
    });
    item.appendChild(button);
    placeList.appendChild(item);
  });

  const allowed = new Set(filtered.map((place) => place.id));
  hotspotLayer.querySelectorAll(".map-hotspot").forEach((button) => {
    button.hidden = !allowed.has(button.dataset.id);
  });
}

function openPlaceOnMap(id) {
  const place = getPlace(id);
  if (!place) return;
  searchInput.value = "";
  activeFilter = "all";
  currentIndexPage = 1;
  syncFilterButtons();
  renderList();
  renderPlaceTiles();
  showPage("map");
  selectPlace(id);
}

function renderPlaceTiles() {
  const filtered = currentPlaces(indexSearch.value);
  const pageSize = currentIndexPageSize();
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  currentIndexPage = Math.min(currentIndexPage, pageCount);
  const start = (currentIndexPage - 1) * pageSize;
  const visiblePlaces = filtered.slice(start, start + pageSize);

  placeGrid.textContent = "";
  if (!visiblePlaces.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state tile-empty";
    empty.textContent = uiCopy[language].empty;
    placeGrid.appendChild(empty);
  }

  visiblePlaces.forEach((place) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "place-tile";
    button.setAttribute("aria-label", place.no + ". " + currentName(place));

    const number = document.createElement("span");
    number.className = "tile-number";
    number.textContent = String(place.no);

    const name = document.createElement("span");
    name.className = "tile-place-name";
    name.textContent = currentName(place);

    const meta = document.createElement("span");
    meta.className = "tile-place-meta";
    meta.textContent = place.code + " / " + uiCopy[language].categoryNames[place.category];

    button.append(number, name, meta);
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openPlaceOnMap(place.id);
    });
    placeGrid.appendChild(button);
  });

  indexCount.textContent = uiCopy[language].indexCount(filtered.length, places.length);
  document.getElementById("page-status").textContent = uiCopy[language].pageStatus(currentIndexPage, pageCount);
  document.getElementById("page-prev").disabled = currentIndexPage <= 1;
  document.getElementById("page-next").disabled = currentIndexPage >= pageCount;
}

function renderInfo(place) {
  const text = uiCopy[language];
  document.getElementById("info-number").textContent = String(place.no);
  document.getElementById("info-category").textContent = text.categoryNames[place.category];
  document.getElementById("info-title").textContent = currentName(place);
  document.getElementById("info-code").textContent = place.code;
  document.getElementById("info-description").textContent = place.description[language];
  document.getElementById("info-close").setAttribute("aria-label", text.closeLabel);

  const features = document.getElementById("info-features");
  features.textContent = "";
  place.features[language].forEach((feature) => {
    const item = document.createElement("li");
    item.textContent = feature;
    features.appendChild(item);
  });
}

function positionInfoCard(place) {
  if (infoCard.hidden || !place) return;
  infoCard.style.bottom = "auto";

  if (window.matchMedia("(max-width: 720px)").matches) {
    infoCard.style.left = "14px";
    infoCard.style.top = "auto";
    infoCard.style.bottom = "14px";
    return;
  }

  const frameWidth = mapFrame.clientWidth;
  const frameHeight = mapFrame.clientHeight;
  const cardWidth = infoCard.offsetWidth;
  const cardHeight = infoCard.offsetHeight;
  const x = frameWidth * place.x / 100;
  const y = frameHeight * place.y / 100;
  let left = x + 22;
  if (left + cardWidth > frameWidth - 10) left = x - cardWidth - 22;
  left = Math.max(10, Math.min(left, frameWidth - cardWidth - 10));
  let top = y - cardHeight / 2;
  top = Math.max(10, Math.min(top, frameHeight - cardHeight - 10));
  infoCard.style.left = left + "px";
  infoCard.style.top = top + "px";
}

function selectPlace(id) {
  const place = getPlace(id);
  if (!place) return;
  selectedId = id;
  infoCard.hidden = false;
  renderInfo(place);

  hotspotLayer.querySelectorAll(".map-hotspot").forEach((button) => {
    const active = button.dataset.id === id;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  renderList();
  requestAnimationFrame(() => positionInfoCard(place));
}

function closeInfo() {
  selectedId = null;
  infoCard.hidden = true;
  infoCard.style.left = "";
  infoCard.style.top = "";
  infoCard.style.bottom = "";
  hotspotLayer.querySelectorAll(".map-hotspot").forEach((button) => {
    button.classList.remove("is-active");
    button.setAttribute("aria-pressed", "false");
  });
  renderList();
}

function applyLanguage() {
  const text = uiCopy[language];
  document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
  document.querySelector(".directory-panel").setAttribute("aria-label", language === "zh" ? "校園地點清單" : "Campus directory");
  document.querySelector(".map-panel").setAttribute("aria-label", language === "zh" ? "互動校園地圖" : "Interactive campus map");
  document.querySelector(".main-nav").setAttribute("aria-label", language === "zh" ? "網站分頁" : "Main navigation");
  document.querySelectorAll(".filters").forEach((group) => {
    group.setAttribute("aria-label", language === "zh" ? "依類別篩選地點" : "Filter places by category");
  });
  hotspotLayer.setAttribute("aria-label", language === "zh" ? "地圖上的地點" : "Map locations");
  infoCard.setAttribute("aria-label", language === "zh" ? "地點介紹" : "Place information");
  document.querySelectorAll("[data-copy]").forEach((element) => {
    const key = element.dataset.copy;
    if (text[key] !== undefined) element.textContent = text[key];
  });
  document.querySelectorAll("[data-placeholder]").forEach((element) => {
    const key = element.dataset.placeholder;
    if (text[key] !== undefined) element.placeholder = text[key];
  });
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.textContent = text.nav[button.dataset.page];
    button.setAttribute("aria-label", text.nav[button.dataset.page]);
  });
  const languageToggle = document.getElementById("language-toggle");
  languageToggle.innerHTML = language === "zh" ? 'English <span aria-hidden="true">✳</span>' : '繁體中文 <span aria-hidden="true">✳</span>';
  languageToggle.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切換為繁體中文");
  document.getElementById("campus-map").alt = language === "zh"
    ? "臺科大校園平面配置圖，標示 33 個建築和公共空間。"
    : "Official Taiwan Tech campus map showing 33 buildings and campus locations.";
  updateHotspotLabels();
  syncFilterButtons();
  renderHomeCounts();
  renderList();
  renderPlaceTiles();
  if (selectedId) renderInfo(getPlace(selectedId));
}

function showPage(pageName, updateHash = true) {
  const pageIds = ["home", "map", "places"];
  const targetPage = pageIds.includes(pageName) ? pageName : "home";
  document.querySelectorAll(".page-view").forEach((page) => {
    const active = page.id === "page-" + targetPage;
    page.hidden = !active;
    page.classList.toggle("is-active", active);
  });
  document.querySelectorAll(".nav-button").forEach((button) => {
    const active = button.dataset.page === targetPage;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (updateHash && window.location.hash !== "#" + targetPage) window.location.hash = targetPage;
  if (targetPage === "map" && selectedId) requestAnimationFrame(() => positionInfoCard(getPlace(selectedId)));
}

function setFilter(filter) {
  activeFilter = filter;
  currentIndexPage = 1;
  syncFilterButtons();
  if (selectedId && !currentPlaces(searchInput.value).some((place) => place.id === selectedId)) closeInfo();
  renderList();
  renderPlaceTiles();
}

document.getElementById("language-toggle").addEventListener("click", () => {
  language = language === "zh" ? "en" : "zh";
  applyLanguage();
  if (selectedId) requestAnimationFrame(() => positionInfoCard(getPlace(selectedId)));
});

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.querySelectorAll("[data-home-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = "";
    indexSearch.value = "";
    setFilter(button.dataset.homeFilter);
    showPage("places");
  });
});

document.querySelector("[data-home-link]").addEventListener("click", (event) => {
  event.preventDefault();
  showPage("home");
});

searchInput.addEventListener("input", () => {
  if (selectedId && !currentPlaces(searchInput.value).some((place) => place.id === selectedId)) closeInfo();
  renderList();
});

indexSearch.addEventListener("input", () => {
  currentIndexPage = 1;
  renderPlaceTiles();
});

document.getElementById("info-close").addEventListener("click", closeInfo);
document.getElementById("page-prev").addEventListener("click", () => {
  currentIndexPage = Math.max(1, currentIndexPage - 1);
  renderPlaceTiles();
});
document.getElementById("page-next").addEventListener("click", () => {
  currentIndexPage += 1;
  renderPlaceTiles();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && selectedId) closeInfo();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!document.getElementById("page-map").hidden) searchInput.focus();
    else {
      showPage("places");
      indexSearch.focus();
    }
  }
});

document.addEventListener("click", (event) => {
  if (!selectedId) return;
  const clickedPin = event.target.closest && event.target.closest(".map-hotspot");
  const clickedInsideCard = infoCard.contains(event.target);
  const clickedInList = placeList.contains(event.target);
  if (!clickedPin && !clickedInsideCard && !clickedInList) closeInfo();
});

window.addEventListener("resize", () => {
  if (selectedId) positionInfoCard(getPlace(selectedId));
  renderPlaceTiles();
});

window.addEventListener("hashchange", () => {
  showPage(window.location.hash.slice(1), false);
});

addHotspots();
applyLanguage();
showPage(window.location.hash.slice(1) || "home", false);
