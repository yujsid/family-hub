(() => {
  const MEMBERS = [
    { id: "jaesang", name: "유재상", shortName: "재상", role: "아빠", color: "#3d5a80" },
    { id: "sinjeong", name: "윤신정", shortName: "신정", role: "엄마", color: "#d76a4f" },
    { id: "sua", name: "유수아", shortName: "수아", role: "딸", color: "#5e8f74" },
    { id: "sumin", name: "유수민", shortName: "수민", role: "아들", color: "#d4a017" },
    { id: "chilbok", name: "실버", shortName: "실버", role: "강아지", color: "#8f86b8", pet: true },
    { id: "family", name: "공통", shortName: "공통", role: "전체", color: "#8a6a4a", shared: true },
  ];
  const PEOPLE_MEMBERS = MEMBERS.filter((m) => !m.shared && !m.pet);
  const CALENDAR_MEMBERS = MEMBERS.filter((m) => !m.shared);
  const PETS = [
    { id: "peanut", name: "피넛", emoji: "🦎", defaultBreed: "크레스티드 게코", unit: "g", step: "0.1", color: "#7a9a3a" },
    { id: "chilbok", name: "실버", emoji: "🐩", defaultBreed: "실버 토이푸들", unit: "kg", step: "0.01", color: "#8f86b8" },
  ];
  const PERSON_EMOJI = { 아빠: "👨", 엄마: "👩", 딸: "👧", 아들: "👦" };
  const VEGGIES = {
    jaesang: { veg: "땅콩", badge: "아빠", img: "img/char-peanut-dad.jpg", imgStyled: "img/char-peanut-dad-glasses.jpg", tone: "#a06a24", bg: "#fbefd6", desc: "든든하고 책임감 있는\n우리 가족의 든든한 버팀목" },
    sinjeong: { veg: "고구마", badge: "엄마", img: "img/char-sweetpotato.jpg", imgStyled: "img/char-sweetpotato-glasses.jpg", tone: "#c0476d", bg: "#fce3e8", desc: "따뜻하고 다정한\n우리 가족의 에너지원" },
    sua: { veg: "수박", badge: "딸", img: "img/char-watermelon.jpg", tone: "#3f8a3a", bg: "#e4f2dc", desc: "밝고 활발한\n우리 가족의 분위기 메이커" },
    sumin: { veg: "양파", badge: "아들", img: "img/char-onion.jpg", tone: "#3a67a3", bg: "#e2ebf8", desc: "순수하고 엉뚱한\n우리 가족의 귀염둥이" },
    peanut: { veg: "크레스티드 게코", badge: "반려동물", img: "img/char-gecko.jpg", tone: "#b07f16", bg: "#fdf2cf", desc: "조용하지만 특별한\n우리 가족의 작은 친구" },
    chilbok: { veg: "실버푸들", badge: "반려동물", img: "img/char-poodle.jpg", imgStyled: "img/char-poodle-silver.jpg", tone: "#7656a8", bg: "#ece6f7", desc: "사랑스럽고 든든한\n우리 가족의 힐링 친구" },
  };
  const NAV_ICONS = {
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h5v-5.5h3V20h5V9.5"/>',
    intro: '<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.8-3.5 3.3-5.4 6.2-5.4s5.4 1.9 6.2 5.4"/><circle cx="17" cy="9" r="2.5"/><path d="M16.6 14.6c2.5.2 4.1 2 4.7 5.4"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    todos: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="m8.5 12.2 2.4 2.4 4.8-5"/>',
    stamps: '<circle cx="12" cy="12" r="8.5"/><path d="m8 9 1.9 6.2L12 10l2.1 5.2L16 9M7.5 12h9"/>',
    talk: '<path d="M5 4.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8.5L6 20.5v-4H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/>',
    game: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r=".9"/><circle cx="18" cy="13.6" r=".9"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8"/>',
  };
  const NAV_ITEMS = [
    { tab: "home", label: "홈" },
    { tab: "intro", label: "가족소개" },
    { tab: "calendar", label: "일정" },
    { tab: "todos", label: "할일" },
    { tab: "stamps", label: "용돈" },
    { tab: "talk", label: "대화" },
    { tab: "game", label: "게임" },
    { tab: "settings", label: "설정", drawerOnly: true },
  ];
  const TABS = NAV_ITEMS.map((it) => it.tab);
  const TAB_SESSION_KEY = "family-hub-tab";
  const AUTH_AUTO_KEY = "family-hub-auth-user";
  const AUTH_SESSION_KEY = "family-hub-session-user";
  const AUTH_USERS = [
    { memberId: "jaesang", username: "Pumbaa", password: "1118", role: "admin" },
    { memberId: "sinjeong", username: "Elly", password: "0114", role: "parent" },
    { memberId: "sua", username: "Mia", password: "0219", role: "child" },
    { memberId: "sumin", username: "Rex", password: "1208", role: "child" },
  ];
  const ALLOWANCE_MEMBERS = PEOPLE_MEMBERS.filter((m) => m.role === "딸" || m.role === "아들");
  const ALLOWANCE_CYCLE = { sua: "month", sumin: "week" };

  const DEFAULT_CATEGORIES = [
    { id: "tidy", name: "정리하기", emoji: "📦" },
    { id: "errand", name: "심부름하기", emoji: "🏃" },
    { id: "clean", name: "청소하기", emoji: "✨" },
    { id: "recycle", name: "분리수거하기", emoji: "♻️" },
    { id: "laundry", name: "빨래기기", emoji: "🧺" },
    { id: "etc", name: "기타", emoji: "⭐" },
  ];
  const DEFAULT_RATES = { tidy: 500, errand: 500, clean: 500, recycle: 500, laundry: 500, etc: 300 };

  const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
  const MEAL_SLOTS = [
    { id: "breakfast", label: "아침", emoji: "🌅" },
    { id: "lunch", label: "점심", emoji: "☀️" },
    { id: "dinner", label: "저녁", emoji: "🌙" },
  ];
  const SCHOOL_MEAL_DEFAULT = {
    enabled: true,
    name: "서울신서초등학교",
    atptOfcdcScCode: "B10",
    sdSchulCode: "7081454",
    key: "",
  };
  const SCHOOL_LUNCH_CACHE_KEY = "family-hub-school-lunch-cache";
  const DEFAULT_DOC = "families/yu-family";
  const PREFERRED_MEMBER_KEY = "family-hub-preferred-member";
  const WEATHER_REGION_KEY = "family-hub-weather-region";
  const WEATHER_KEY_STORAGE = "family-hub-weather-service-key";
  const WEATHER_CACHE_KEY = "family-hub-weather-cache";
  const FAMILY_CACHE_KEY = "family-hub-family-cache";
  const POKE_RANK_KEY = "family-hub-poke-rank";
  const QUIZ_POINTS = 10;
  const QUIZ_MAX_WRONG = 1;
  const QUIZ_STAGE_LIMIT = 10;
  const QUIZ_STAGE_SECONDS = [5, 4, 3, 2, 1];
  const QUIZ_RANK_TOP = 5;
  const QUIZ_CORRECT_DELAY_MS = 700;
  const QUIZ_WRONG_DELAY_MS = 900;
  const QUIZ_FAIL_DELAY_MS = 1400;
  const QUIZ_STAGE_UP_MS = 1700;
  const POKE_PLAYER_OPTIONS = [
    { id: "jaesang", name: "유재상" },
    { id: "sinjeong", name: "윤신정" },
    { id: "sua", name: "유수아" },
    { id: "sumin", name: "유수민" },
    { id: "other", name: "기타" },
  ];
  const POKE_MAX_ID = 151; // 1세대
  const TIMES_RANK_KEY = "family-hub-times-rank";
  const TIMES_OTHER_MIN = 0;
  const TIMES_OTHER_MAX = 9;
  const TIMES_STAGES = [
    { count: 5, seconds: 5, points: 5, tables: [0, 1, 2, 3, 5] },
    { count: 10, seconds: 5, points: 6, tables: [0, 1, 2, 3, 4, 5, 6, 8] },
    { count: 10, seconds: 5, points: 7, tables: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    { count: 10, seconds: 4, points: 9, tables: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    { count: Infinity, seconds: 3, points: 10, tables: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  ];
  const MATH_RANK_KEY = "family-hub-math-rank";
  const MATH_STAGES = [
    { count: 10, seconds: 5, points: 2, kinds: ["add1", "sub1"], label: "한 자리 덧셈·뺄셈" },
    { count: 10, seconds: 5, points: 4, kinds: ["add21"], label: "두 자리 + 한 자리" },
    { count: 10, seconds: 5, points: 6, kinds: ["sub21"], label: "두 자리 − 한 자리" },
    { count: 10, seconds: 5, points: 8, kinds: ["add2", "sub2"], label: "두 자리 덧셈·뺄셈" },
    { count: Infinity, seconds: 5, points: 10, kinds: ["add3", "sub3"], label: "세 자리 덧셈·뺄셈" },
  ];
  const OX_RANK_KEY = "family-hub-ox-rank";
  const TYPE_RANK_KEY = "family-hub-type-rank";
  const TYPE_PASSAGES = [
    { subject: "국어", text: "하고 싶은 말을 한 문장으로 분명하게 적고, 문장 부호를 알맞게 써 봐요." },
    { subject: "국어", text: "이야기를 읽고 누가 어디에서 무엇을 했는지 차례대로 말해 봐요." },
    { subject: "국어", text: "듣는 사람을 생각하면 높임말을 골라 쓸 수 있어요." },
    { subject: "국어", text: "시를 읽을 때는 느낌을 살려 천천히 띄어 읽어요." },
    { subject: "사회", text: "우리 동네에는 학교와 병원, 시장처럼 생활에 필요한 곳이 있어요." },
    { subject: "사회", text: "지도에서 위쪽은 북쪽이고 오른쪽은 동쪽이에요." },
    { subject: "사회", text: "선거에서는 한 사람이 한 표를 가지고, 그 표의 가치는 같아요." },
    { subject: "사회", text: "계절이 바뀌면 입는 옷과 먹는 음식도 달라져요." },
    { subject: "사회", text: "옛날 사람들은 물 가까운 곳에서 농사를 지으며 마을을 이루었어요." },
    { subject: "사회", text: "공공장소에서는 차례를 지키고 다른 사람을 배려해요." },
    { subject: "과학", text: "물은 차가워지면 얼음이 되고, 뜨거워지면 수증기가 돼요." },
    { subject: "과학", text: "식물은 뿌리로 물을 빨아들이고 잎에서 빛을 받아 양분을 만들어요." },
    { subject: "과학", text: "자석은 철을 끌어당기고, 같은 극끼리는 서로 밀어내요." },
    { subject: "과학", text: "소리는 물체가 떨릴 때 생기며 공기를 통해 귀까지 전달돼요." },
    { subject: "과학", text: "지구가 하루에 한 바퀴 돌아서 낮과 밤이 바뀌어요." },
    { subject: "과학", text: "동물의 생김새는 먹이를 구하고 몸을 지키는 데 도움이 돼요." },
    { subject: "과학", text: "스위치가 닫히면 전기가 흘러 전구에 불이 켜져요." },
    { subject: "과학", text: "흙 속에는 작은 생물이 살고, 그 생물이 흙을 기름지게 해요." },
  ];
  const OX_FETCH_AMOUNT = 6;
  const POKE_TYPE_KO = {
    normal: "노말",
    fire: "불꽃",
    water: "물",
    grass: "풀",
    electric: "전기",
    ice: "얼음",
    fighting: "격투",
    poison: "독",
    ground: "땅",
    flying: "비행",
    psychic: "에스퍼",
    bug: "벌레",
    rock: "바위",
    ghost: "고스트",
    dragon: "드래곤",
    dark: "악",
    steel: "강철",
    fairy: "페어리",
  };
  const TODO_PAST_DAYS = 2;
  const TODO_FUTURE_DAYS = 5;
  const TODO_MORE_STEP = 5;
  const TODO_OVERDUE_SCAN_DAYS = 365;
  const WEATHER_REGIONS = [
    { id: "seoul", label: "서울", nx: 60, ny: 127, lat: 37.5665, lon: 126.978 },
    { id: "suwon", label: "수원", nx: 60, ny: 121, lat: 37.2636, lon: 127.0286 },
    { id: "incheon", label: "인천", nx: 55, ny: 124, lat: 37.4563, lon: 126.7052 },
    { id: "bundang", label: "분당", nx: 62, ny: 123, lat: 37.3827, lon: 127.1189 },
    { id: "busan", label: "부산", nx: 98, ny: 76, lat: 35.1796, lon: 129.0756 },
    { id: "daejeon", label: "대전", nx: 67, ny: 100, lat: 36.3504, lon: 127.3845 },
    { id: "daegu", label: "대구", nx: 89, ny: 90, lat: 35.8714, lon: 128.6014 },
    { id: "gwangju", label: "광주", nx: 58, ny: 74, lat: 35.1595, lon: 126.8526 },
  ];

  const state = {
    tab: readSavedTab(),
    calView: "month",
    cursor: startOfDay(new Date()),
    selected: startOfDay(new Date()),
    stampMonthCursor: startOfDay(new Date()),
    stampWeekCursor: startOfDay(new Date()),
    memberFilter: Object.fromEntries(CALENDAR_MEMBERS.map((m) => [m.id, true])),
    todoFutureExtra: 0,
    typeFilter: { schedule: true, todo: true, stamp: true },
    pinBuffer: "",
    pinResolve: null,
    events: [],
    stamps: [],
    posts: [],
    meals: {},
    schoolLunches: {},
    schoolLunchMeta: { loading: false, error: "", school: "", range: "" },
    pin: "1234",
    charLook: "styled",
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
    rates: { ...DEFAULT_RATES },
    todoRate: 500,
    weatherByDate: {},
    weatherMeta: { source: "", label: "", error: "" },
    weatherLoading: false,
    pokeGame: {
      loading: false,
      revealed: false,
      answered: false,
      pickedId: null,
      id: null,
      image: "",
      nameKo: "",
      nameEn: "",
      choices: [],
      message: "",
      error: "",
      countdown: 0,
      feedback: "",
      stageUp: null,
    },
    pokeNamePool: [],
    pokeNamePoolLoading: false,
    pokeSession: {
      phase: "setup",
      playerId: "jaesang",
      playerName: "",
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    },
    pokeRank: [],
    activeGame: null,
    timesGame: {
      answered: false,
      picked: null,
      a: null,
      b: null,
      answer: null,
      choices: [],
      message: "",
      countdown: 0,
      feedback: "",
      stageUp: null,
    },
    timesSession: {
      phase: "setup",
      playerId: "jaesang",
      playerName: "",
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    },
    timesRank: [],
    mathGame: {
      answered: false,
      picked: null,
      a: null,
      b: null,
      op: "+",
      answer: null,
      choices: [],
      message: "",
      countdown: 0,
      feedback: "",
      stageUp: null,
    },
    mathSession: {
      phase: "setup",
      playerId: "jaesang",
      playerName: "",
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    },
    mathRank: [],
    oxGame: {
      loading: false,
      answered: false,
      picked: null,
      question: "",
      answer: null,
      category: "",
      difficulty: "",
      message: "",
      error: "",
      countdown: 0,
      feedback: "",
      stageUp: null,
    },
    oxSession: {
      phase: "setup",
      playerId: "jaesang",
      playerName: "",
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    },
    oxRank: [],
    typeGame: {
      subject: "",
      text: "",
      composing: false,
      startedAt: 0,
    },
    typeSession: {
      phase: "setup",
      playerId: "jaesang",
      playerName: "",
      errors: 0,
      score: 0,
      cpm: 0,
      accuracy: 0,
      elapsedMs: 0,
    },
    typeRank: [],
    cloudHydrated: false,
    pets: normalizePets(null),
    profiles: normalizeProfiles(null),
    cloudReady: false,
    cloudError: "",
    saving: false,
    applyingRemote: false,
    gcalSyncing: false,
    currentUserId: readAuthenticatedMemberId(),
  };

  function authAccountByMemberId(memberId) {
    return AUTH_USERS.find((u) => u.memberId === memberId) || null;
  }

  function authenticateAccount(userId, password) {
    const idNorm = String(userId || "").trim().toLowerCase();
    const pwNorm = String(password || "").trim();
    if (!idNorm || !pwNorm) return null;
    return AUTH_USERS.find((u) => u.username.toLowerCase() === idNorm && u.password === pwNorm) || null;
  }

  function readAuthenticatedMemberId() {
    try {
      const fromSession = sessionStorage.getItem(AUTH_SESSION_KEY);
      if (fromSession && authAccountByMemberId(fromSession)) return fromSession;
      const fromAuto = localStorage.getItem(AUTH_AUTO_KEY);
      if (fromAuto && authAccountByMemberId(fromAuto)) {
        sessionStorage.setItem(AUTH_SESSION_KEY, fromAuto);
        return fromAuto;
      }
    } catch (_) {
      /* ignore */
    }
    return "";
  }

  function persistAuthSession(memberId, autoLogin) {
    state.currentUserId = memberId || "";
    try {
      if (memberId) {
        sessionStorage.setItem(AUTH_SESSION_KEY, memberId);
        if (autoLogin) localStorage.setItem(AUTH_AUTO_KEY, memberId);
        else localStorage.removeItem(AUTH_AUTO_KEY);
      } else {
        sessionStorage.removeItem(AUTH_SESSION_KEY);
        localStorage.removeItem(AUTH_AUTO_KEY);
        sessionStorage.removeItem(TAB_SESSION_KEY);
      }
    } catch (_) {
      /* ignore */
    }
  }

  function currentUser() {
    return memberById(state.currentUserId) || null;
  }

  function currentUserRole() {
    return authAccountByMemberId(state.currentUserId)?.role || "";
  }

  function isAdminUser() {
    return currentUserRole() === "admin";
  }

  function isParentUser() {
    const r = currentUserRole();
    return r === "admin" || r === "parent";
  }

  function canAccessSettings() {
    return isAdminUser();
  }

  function canManageAllowance() {
    return isParentUser();
  }

  function canEditEvent(memberId) {
    if (!state.currentUserId) return false;
    if (isAdminUser()) return true;
    if (isParentUser()) return memberId !== "jaesang";
    return memberId === state.currentUserId;
  }

  function canToggleTodo(memberId) {
    return canEditEvent(memberId);
  }

  function allowedEventMembers(kind) {
    const base = kind === "todo" ? PEOPLE_MEMBERS : MEMBERS;
    return base.filter((m) => canEditEvent(m.id));
  }

  function canDeletePost(post) {
    if (!post || !state.currentUserId) return false;
    if (isAdminUser()) return true;
    return post.memberId === state.currentUserId;
  }

  function canDeleteComment(comment) {
    if (!comment || !state.currentUserId) return false;
    if (isAdminUser()) return true;
    return comment.memberId === state.currentUserId;
  }

  function canEditPetWeight() {
    return isParentUser();
  }

  function syncDefaultGamePlayers() {
    const id = state.currentUserId;
    if (!id || !POKE_PLAYER_OPTIONS.some((p) => p.id === id)) return;
    if (state.pokeSession.phase === "setup") state.pokeSession.playerId = id;
    if (state.timesSession.phase === "setup") state.timesSession.playerId = id;
    if (state.mathSession.phase === "setup") state.mathSession.playerId = id;
    if (state.oxSession.phase === "setup") state.oxSession.playerId = id;
    if (state.typeSession.phase === "setup") state.typeSession.playerId = id;
  }

  function readSavedTab() {
    try {
      let saved = sessionStorage.getItem(TAB_SESSION_KEY);
      if (saved === "pets") saved = "intro";
      if (!TABS.includes(saved)) return "home";
      if (saved === "settings" && !canAccessSettings()) return "home";
      return saved;
    } catch (_) {
      return "home";
    }
  }

  function persistTab() {
    try {
      sessionStorage.setItem(TAB_SESSION_KEY, state.tab);
    } catch (_) {
      /* ignore */
    }
  }

  function validYmd(v) {
    return /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) ? String(v) : "";
  }

  function normalizeProfiles(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const out = {};
    PEOPLE_MEMBERS.forEach((m) => {
      const row = src[m.id] || {};
      out[m.id] = {
        birthDate: validYmd(row.birthDate),
        nickname: String(row.nickname || "").trim().slice(0, 30),
        hobby: String(row.hobby || "").trim().slice(0, 60),
      };
    });
    return out;
  }

  function normalizePets(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const out = {};
    PETS.forEach((p) => {
      const row = src[p.id] || {};
      const validDate = validYmd;
      const weights = (Array.isArray(row.weights) ? row.weights : [])
        .map((w) => ({ date: validDate(w?.date), value: Number(w?.value) }))
        .filter((w) => w.date && Number.isFinite(w.value) && w.value > 0)
        .sort((a, b) => a.date.localeCompare(b.date));
      out[p.id] = {
        breed: String(row.breed || "").trim() || p.defaultBreed,
        birthDate: validDate(row.birthDate),
        adoptDate: validDate(row.adoptDate),
        weights,
      };
    });
    return out;
  }

  let db = null;
  let pokeTimerId = null;
  let pokeAdvanceTimeout = null;
  let timesTimerId = null;
  let timesAdvanceTimeout = null;
  let mathTimerId = null;
  let mathAdvanceTimeout = null;
  let oxTimerId = null;
  let oxAdvanceTimeout = null;
  let typeTimerId = null;
  let oxQueue = [];
  let oxFetchPromise = null;
  let schoolLunchPromise = null;
  let familyRef = null;
  let saveTimer = null;

  const $ = (sel) => document.querySelector(sel);

  function uid() {
    return crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
  }

  function startOfDay(d) {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  }

  function ymd(d) {
    const x = new Date(d);
    const m = String(x.getMonth() + 1).padStart(2, "0");
    const day = String(x.getDate()).padStart(2, "0");
    return `${x.getFullYear()}-${m}-${day}`;
  }

  function parseYmd(s) {
    const [y, m, d] = s.split("-").map(Number);
    return startOfDay(new Date(y, m - 1, d));
  }

  function addDays(d, n) {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return startOfDay(x);
  }

  function startOfWeek(d) {
    const x = startOfDay(d);
    return addDays(x, -x.getDay());
  }

  function startOfMondayWeek(d) {
    const x = startOfDay(d);
    return addDays(x, -((x.getDay() + 6) % 7));
  }

  function normalizeYmd(s) {
    if (!s || typeof s !== "string") return "";
    return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ymd(parseYmd(s));
  }

  function sameDay(a, b) {
    return ymd(a) === ymd(b);
  }

  function monthLabel(d) {
    return `${d.getFullYear()}년 ${d.getMonth() + 1}월`;
  }

  function isFirebaseConfigured() {
    const cfg = window.FAMILY_HUB_FIREBASE;
    return Boolean(cfg && cfg.apiKey && !String(cfg.apiKey).startsWith("PASTE_"));
  }

  function payloadFromState() {
    const payload = {
      events: state.events,
      stamps: state.stamps,
      posts: state.posts,
      pin: state.pin,
      categories: state.categories,
      rates: state.rates,
      todoRate: state.todoRate,
      meals: state.meals,
      pets: state.pets,
      profiles: state.profiles,
      charLook: state.charLook === "classic" ? "classic" : "styled",
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
    };
    if (state.cloudHydrated) {
      payload.pokeRank = state.pokeRank;
      payload.timesRank = state.timesRank;
      payload.mathRank = state.mathRank;
      payload.oxRank = state.oxRank;
      payload.typeRank = state.typeRank;
    }
    return payload;
  }

  function normalizeGameRank(list) {
    if (!Array.isArray(list)) return [];
    return list
      .map((e) => ({
        name: String(e?.name || "").trim(),
        score: Number(e?.score) || 0,
        rounds: Number(e?.rounds) || 0,
        reason: String(e?.reason || ""),
        at: String(e?.at || ""),
      }))
      .filter((e) => e.name)
      .slice(-100);
  }

  function normalizePokeRank(list) {
    return normalizeGameRank(list);
  }

  function normalizeTimesRank(list) {
    return normalizeGameRank(list);
  }

  function normalizeOxRank(list) {
    return normalizeGameRank(list);
  }

  function readLocalPokeRank() {
    try {
      const raw = localStorage.getItem(POKE_RANK_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return normalizePokeRank(list);
    } catch (_) {
      return [];
    }
  }

  function readLocalTimesRank() {
    try {
      const raw = localStorage.getItem(TIMES_RANK_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return normalizeTimesRank(list);
    } catch (_) {
      return [];
    }
  }

  function readLocalTypeRank() {
    try {
      const raw = localStorage.getItem(TYPE_RANK_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return normalizeOxRank(list);
    } catch (_) {
      return [];
    }
  }

  function readLocalMathRank() {
    try {
      const raw = localStorage.getItem(MATH_RANK_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return normalizeGameRank(list);
    } catch (_) {
      return [];
    }
  }

  function readLocalOxRank() {
    try {
      const raw = localStorage.getItem(OX_RANK_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return normalizeOxRank(list);
    } catch (_) {
      return [];
    }
  }

  function rankEntryKey(e) {
    return `${e.name}|${e.score}|${e.rounds}|${e.at}`;
  }

  function mergeRankLists(...lists) {
    const seen = new Set();
    const out = [];
    lists.flat().forEach((e) => {
      if (!e?.name) return;
      const k = rankEntryKey(e);
      if (seen.has(k)) return;
      seen.add(k);
      out.push(e);
    });
    out.sort((a, b) => String(a.at || "").localeCompare(String(b.at || "")));
    return out.slice(-100);
  }

  function ranksNeedUpload(local, remote) {
    const remoteKeys = new Set((remote || []).map(rankEntryKey));
    return (local || []).some((e) => !remoteKeys.has(rankEntryKey(e)));
  }

  function persistLocalRanks() {
    try {
      localStorage.setItem(POKE_RANK_KEY, JSON.stringify(state.pokeRank));
      localStorage.setItem(TIMES_RANK_KEY, JSON.stringify(state.timesRank));
      localStorage.setItem(MATH_RANK_KEY, JSON.stringify(state.mathRank));
      localStorage.setItem(OX_RANK_KEY, JSON.stringify(state.oxRank));
      localStorage.setItem(TYPE_RANK_KEY, JSON.stringify(state.typeRank));
    } catch (_) {
      /* ignore */
    }
  }

  function hydrateLocalRanks() {
    state.pokeRank = mergeRankLists(state.pokeRank, readLocalPokeRank());
    state.timesRank = mergeRankLists(state.timesRank, readLocalTimesRank());
    state.mathRank = mergeRankLists(state.mathRank, readLocalMathRank());
    state.oxRank = mergeRankLists(state.oxRank, readLocalOxRank());
    state.typeRank = mergeRankLists(state.typeRank, readLocalTypeRank());
  }

  function mergeRemoteRanks(data) {
    state.pokeRank = mergeRankLists(state.pokeRank, normalizePokeRank(data?.pokeRank));
    state.timesRank = mergeRankLists(state.timesRank, normalizeTimesRank(data?.timesRank));
    state.mathRank = mergeRankLists(state.mathRank, normalizeGameRank(data?.mathRank));
    state.oxRank = mergeRankLists(state.oxRank, normalizeOxRank(data?.oxRank));
    state.typeRank = mergeRankLists(state.typeRank, normalizeOxRank(data?.typeRank));
    persistLocalRanks();
  }

  function localRanksNeedUpload(data) {
    return (
      ranksNeedUpload(state.pokeRank, normalizePokeRank(data?.pokeRank)) ||
      ranksNeedUpload(state.timesRank, normalizeTimesRank(data?.timesRank)) ||
      ranksNeedUpload(state.mathRank, normalizeGameRank(data?.mathRank)) ||
      ranksNeedUpload(state.oxRank, normalizeOxRank(data?.oxRank)) ||
      ranksNeedUpload(state.typeRank, normalizeOxRank(data?.typeRank))
    );
  }

  function normalizeMeals(raw) {
    if (!raw || typeof raw !== "object") return {};
    const out = {};
    Object.keys(raw).forEach((key) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return;
      const row = raw[key] || {};
      const entry = {};
      MEAL_SLOTS.forEach((slot) => {
        const val = String(row[slot.id] || "").trim();
        if (val) entry[slot.id] = val;
      });
      if (Object.keys(entry).length) out[key] = entry;
    });
    return out;
  }

  function getMealsForDate(date) {
    const key = ymd(date);
    const row = state.meals[key] || {};
    const breakfast = String(row.breakfast || "").trim();
    const manualLunch = String(row.lunch || "").trim();
    const schoolLunch = String(state.schoolLunches[key] || "").trim();
    const dinner = String(row.dinner || "").trim();
    return {
      breakfast,
      lunch: manualLunch || schoolLunch,
      dinner,
      lunchSource: manualLunch ? "manual" : schoolLunch ? "school" : "",
    };
  }

  function fillMealForm(date) {
    const form = document.getElementById("meal-form");
    if (!form) return;
    const d = startOfDay(date || new Date());
    form.querySelector('[name="date"]').value = ymd(d);
    const meals = getMealsForDate(d);
    MEAL_SLOTS.forEach((slot) => {
      const input = form.querySelector(`[name="${slot.id}"]`);
      if (!input) return;
      const manual = String((state.meals[ymd(d)] || {})[slot.id] || "").trim();
      input.value = manual;
      if (slot.id === "lunch") {
        input.placeholder = meals.lunchSource === "school" ? meals.lunch : "점심 메뉴 (비우면 신서초 급식 사용)";
      }
    });
    const hint = document.getElementById("meal-school-hint");
    if (hint) {
      if (meals.lunchSource === "school") {
        hint.textContent = `이 날짜 점심은 신서초 급식으로 표시됩니다: ${meals.lunch}`;
      } else if (meals.lunchSource === "manual") {
        hint.textContent = "이 날짜 점심은 직접 입력한 메뉴가 우선 적용됩니다.";
      } else {
        hint.textContent = "해당 날짜 급식이 없거나 아직 불러오지 않았어요.";
      }
    }
  }

  function saveMealsFromForm(form) {
    const dateStr = String(form.querySelector('[name="date"]')?.value || "").trim();
    if (!dateStr) return toast("날짜를 선택해 주세요.");
    const entry = {};
    MEAL_SLOTS.forEach((slot) => {
      const val = String(form.querySelector(`[name="${slot.id}"]`)?.value || "").trim();
      if (val) entry[slot.id] = val;
    });
    if (Object.keys(entry).length) state.meals[dateStr] = entry;
    else delete state.meals[dateStr];
    save();
    toast(entry.lunch ? "식단을 저장했습니다." : "식단을 저장했습니다. 점심은 신서초 급식을 사용해요.");
    fillMealForm(parseYmd(dateStr));
    render();
  }

  function getSchoolMealConfig() {
    const cfg = window.FAMILY_HUB_SCHOOL_MEAL || {};
    return {
      ...SCHOOL_MEAL_DEFAULT,
      ...cfg,
      enabled: cfg.enabled !== false,
    };
  }

  function ymdToNeis(dateStr) {
    return String(dateStr || "").replace(/-/g, "");
  }

  function neisToYmd(neisYmd) {
    const s = String(neisYmd || "");
    if (s.length !== 8) return "";
    return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
  }

  function formatSchoolDishName(raw) {
    return String(raw || "")
      .split(/<br\s*\/?>/i)
      .map((part) =>
        part
          .replace(/\([^)]*\)/g, "")
          .replace(/\*/g, "")
          .replace(/\s+/g, " ")
          .trim()
      )
      .filter(Boolean)
      .join(" · ");
  }

  function loadSchoolLunchCache() {
    try {
      const raw = localStorage.getItem(SCHOOL_LUNCH_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      if (Date.now() - (parsed.savedAt || 0) > 12 * 60 * 60 * 1000) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveSchoolLunchCache(byDate, meta) {
    try {
      localStorage.setItem(
        SCHOOL_LUNCH_CACHE_KEY,
        JSON.stringify({
          savedAt: Date.now(),
          byDate,
          school: meta.school || "",
          range: meta.range || "",
        })
      );
    } catch (_) {
      /* ignore */
    }
  }

  async function fetchSchoolLunches(fromDate, toDate) {
    const cfg = getSchoolMealConfig();
    if (!cfg.enabled) return {};
    const from = startOfDay(fromDate);
    const to = startOfDay(toDate);
    if (to < from) return {};

    // Without a NEIS KEY the portal returns only 5 sample rows per request.
    // Fetch in small windows (and single days) so each day can still be filled.
    const stepDays = cfg.key ? 30 : 5;
    const byDate = {};
    for (let cursor = from; cursor <= to; cursor = addDays(cursor, stepDays)) {
      const windowEnd = addDays(cursor, stepDays - 1);
      const end = windowEnd < to ? windowEnd : to;
      const chunk = await fetchSchoolLunchWindow(cursor, end, cfg);
      Object.assign(byDate, chunk);
    }
    return byDate;
  }

  async function fetchSchoolLunchWindow(fromDate, toDate, cfg = getSchoolMealConfig()) {
    const from = ymdToNeis(ymd(fromDate));
    const to = ymdToNeis(ymd(toDate));
    const params = new URLSearchParams({
      Type: "json",
      pIndex: "1",
      pSize: "100",
      ATPT_OFCDC_SC_CODE: cfg.atptOfcdcScCode,
      SD_SCHUL_CODE: cfg.sdSchulCode,
      MMEAL_SC_CODE: "2",
      MLSV_FROM_YMD: from,
      MLSV_TO_YMD: to,
    });
    if (cfg.key) params.set("KEY", cfg.key);
    const res = await fetch(`https://open.neis.go.kr/hub/mealServiceDietInfo?${params}`);
    if (!res.ok) throw new Error(`급식 API 오류 (${res.status})`);
    const data = await res.json();
    const block = data.mealServiceDietInfo;
    if (!Array.isArray(block)) {
      const code = data.RESULT?.CODE || "";
      if (code === "INFO-200") return {};
      throw new Error(data.RESULT?.MESSAGE || "급식 정보를 가져오지 못했어요.");
    }
    const result = block[0]?.head?.find((h) => h.RESULT)?.RESULT;
    if (result?.CODE && result.CODE !== "INFO-000") {
      if (result.CODE === "INFO-200") return {};
      throw new Error(result.MESSAGE || "급식 정보를 가져오지 못했어요.");
    }
    const rows = block[1]?.row || [];
    const byDate = {};
    rows.forEach((row) => {
      const key = neisToYmd(row.MLSV_YMD);
      const menu = formatSchoolDishName(row.DDISH_NM);
      if (key && menu) byDate[key] = menu;
    });
    return byDate;
  }

  async function fetchSchoolLunchForDate(date) {
    const cfg = getSchoolMealConfig();
    if (!cfg.enabled) return "";
    const day = startOfDay(date);
    const key = ymd(day);
    if (state.schoolLunches[key]) return state.schoolLunches[key];
    const chunk = await fetchSchoolLunchWindow(day, day, cfg);
    if (chunk[key]) {
      state.schoolLunches[key] = chunk[key];
      saveSchoolLunchCache(state.schoolLunches, {
        school: cfg.name,
        range: state.schoolLunchMeta.range || key,
      });
    }
    return chunk[key] || "";
  }

  function refreshOpenMealModal() {
    const modal = document.querySelector(".day-modal");
    if (!modal) return;
    const block = document.querySelector(".meal-plan-block");
    if (block) block.outerHTML = mealPlanModalHtml(state.selected);
  }

  async function ensureSchoolLunches(centerDate = state.cursor, force = false) {
    const cfg = getSchoolMealConfig();
    if (!cfg.enabled) return;
    const center = startOfDay(centerDate || new Date());
    const from = addDays(center, -14);
    const to = addDays(center, 21);
    const range = `${ymd(from)}~${ymd(to)}`;
    const centerKey = ymd(center);

    if (!force) {
      const cached = loadSchoolLunchCache();
      if (cached?.byDate && Object.keys(cached.byDate).length) {
        state.schoolLunches = { ...state.schoolLunches, ...cached.byDate };
        state.schoolLunchMeta = {
          loading: false,
          error: "",
          school: cached.school || cfg.name,
          range: cached.range || "",
        };
      }
      if (state.schoolLunches[centerKey] && state.schoolLunchMeta.range === range) return;
      if (schoolLunchPromise) {
        await schoolLunchPromise;
        if (state.schoolLunches[centerKey] && state.schoolLunchMeta.range === range) return;
      }
    }

    state.schoolLunchMeta = { ...state.schoolLunchMeta, loading: true, error: "", school: cfg.name };
    schoolLunchPromise = (async () => {
      try {
        // Guarantee the focused day even when sample key limits range results.
        await fetchSchoolLunchForDate(center);
        const byDate = await fetchSchoolLunches(from, to);
        state.schoolLunches = { ...state.schoolLunches, ...byDate };
        state.schoolLunchMeta = {
          loading: false,
          error: "",
          school: cfg.name,
          range,
        };
        saveSchoolLunchCache(state.schoolLunches, state.schoolLunchMeta);
        refreshOpenMealModal();
      } catch (err) {
        state.schoolLunchMeta = {
          loading: false,
          error: err.message || String(err),
          school: cfg.name,
          range: state.schoolLunchMeta.range || "",
        };
        refreshOpenMealModal();
      } finally {
        schoolLunchPromise = null;
      }
    })();
    await schoolLunchPromise;
  }

  function normalizeCategories(list) {
    if (!Array.isArray(list) || !list.length) {
      return DEFAULT_CATEGORIES.map((c) => ({ ...c }));
    }
    return list
      .map((c) => ({
        id: String(c.id || uid()),
        name: String(c.name || "새 항목").trim() || "새 항목",
        emoji: String(c.emoji || "⭐").trim() || "⭐",
      }))
      .filter((c) => c.id);
  }

  let lastFamilySig = "";
  let pendingLocalEdit = false;

  function familyDataSig(data) {
    try {
      return JSON.stringify([
        data?.events || [],
        data?.stamps || [],
        data?.posts || [],
        data?.pin || "1234",
        data?.categories || null,
        data?.rates || null,
        data?.todoRate ?? null,
        data?.meals || null,
        data?.pets || null,
        data?.profiles || null,
        data?.charLook || "",
        data?.pokeRank || null,
        data?.timesRank || null,
        data?.mathRank || null,
        data?.oxRank || null,
        data?.typeRank || null,
      ]);
    } catch (_) {
      return "";
    }
  }

  function readFamilyCache() {
    try {
      const raw = localStorage.getItem(FAMILY_CACHE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return data && typeof data === "object" ? data : null;
    } catch (_) {
      return null;
    }
  }

  function rememberFamilyCache() {
    try {
      const payload = {
        events: state.events,
        stamps: state.stamps,
        posts: state.posts,
        pin: state.pin,
        categories: state.categories,
        rates: state.rates,
        todoRate: state.todoRate,
        meals: state.meals,
        pets: state.pets,
        profiles: state.profiles,
        charLook: state.charLook === "classic" ? "classic" : "styled",
        pokeRank: state.pokeRank,
        timesRank: state.timesRank,
        mathRank: state.mathRank,
        oxRank: state.oxRank,
        typeRank: state.typeRank,
      };
      const json = JSON.stringify(payload);
      if (json.length > 1500000) return;
      localStorage.setItem(FAMILY_CACHE_KEY, json);
    } catch (_) {
      /* 용량이 가득 차면 다음 실행은 클라우드를 기다립니다. */
    }
  }

  function finishCloudHydration(data) {
    state.cloudHydrated = true;
    const uploadRanks = localRanksNeedUpload(data);
    if (uploadRanks) save();
    scheduleGeminiFollowUps();
    if (window.FamilyHubGcal) window.FamilyHubGcal.onLocalChange();
    updateCloudStatus();
  }

  function applyRemoteData(data, opts = {}) {
    const incoming = data || {};
    if (!opts.fromCache && pendingLocalEdit) {
      pendingLocalEdit = false;
      state.cloudHydrated = true;
      updateCloudStatus();
      flushSave();
      return;
    }
    const sig = familyDataSig(incoming);
    if (sig && sig === lastFamilySig) {
      if (!opts.fromCache && !state.cloudHydrated) finishCloudHydration(incoming);
      return;
    }
    lastFamilySig = sig;
    state.applyingRemote = true;
    state.events = Array.isArray(incoming.events) ? incoming.events : [];
    state.stamps = Array.isArray(incoming.stamps) ? incoming.stamps : [];
    state.posts = mergeTalkPosts(incoming.posts);
    state.pin = incoming.pin || "1234";
    state.categories = normalizeCategories(incoming.categories);
    state.rates = { ...DEFAULT_RATES, ...(incoming.rates || {}) };
    state.categories.forEach((c) => {
      if (state.rates[c.id] == null) state.rates[c.id] = 500;
    });
    const todoRate = Number(incoming.todoRate);
    state.todoRate = Number.isFinite(todoRate) && todoRate >= 0 ? todoRate : 500;
    state.meals = normalizeMeals(incoming.meals);
    mergeRemoteRanks(incoming);
    state.pets = normalizePets(incoming.pets);
    state.profiles = normalizeProfiles(incoming.profiles);
    state.charLook = incoming.charLook === "classic" ? "classic" : "styled";
    const uploadRanks = localRanksNeedUpload(incoming);
    if (!opts.fromCache) state.cloudHydrated = true;
    render();
    state.applyingRemote = false;
    if (opts.fromCache) return;
    rememberFamilyCache();
    if (uploadRanks) save();
    scheduleGeminiFollowUps();
    if (window.FamilyHubGcal) window.FamilyHubGcal.onLocalChange();
  }

  function replaceHtml(el, html) {
    if (!el) return false;
    if (el._drawn === html) return false;
    el._drawn = html;
    el.innerHTML = html;
    return true;
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatWhen(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const now = new Date();
    const same = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
    const time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    if (same) return `오늘 ${time}`;
    return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${time}`;
  }

  function richText(s) {
    return esc(s).replace(/\n/g, "<br>");
  }

  function updateCloudStatus() {
    const el = $("#firebase-status-text");
    if (!el) return;
    if (!isFirebaseConfigured()) {
      el.textContent = "firebase-config.js에 Firebase 웹 설정을 넣어야 클라우드에 저장됩니다. 지금은 연결되지 않았습니다.";
      return;
    }
    if (state.cloudError) {
      el.textContent = `연결 오류: ${state.cloudError}`;
      return;
    }
    if (state.cloudReady) {
      el.textContent = "Firebase에 연결되었습니다. 가족 기기끼리 일정이 실시간으로 동기화됩니다.";
      return;
    }
    el.textContent = "Firebase에 연결하는 중…";
  }

  let saveQueued = false;
  let gcalSaveGen = 0;
  let gcalQuietGen = -1;
  let gcalHoldSyncing = false;

  function save() {
    gcalSaveGen += 1;
    if (!state.cloudHydrated) pendingLocalEdit = true;
    if (state.applyingRemote) return;
    if (!familyRef || state.saving) {
      saveQueued = true;
      return;
    }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, 250);
  }

  async function flushSave() {
    if (!familyRef) return;
    if (state.saving) {
      saveQueued = true;
      return;
    }
    pendingLocalEdit = false;
    state.saving = true;
    try {
      do {
        saveQueued = false;
        const payload = payloadFromState();
        await familyRef.set(payload, { merge: true });
        // merge:true deep-merges maps, so deleted meal keys would linger unless replaced.
        await familyRef.update({ meals: state.meals || {} });
        state.cloudError = "";
        rememberFamilyCache();
      } while (saveQueued);
    } catch (err) {
      pendingLocalEdit = true;
      state.cloudError = err.message || String(err);
      toast("클라우드 저장에 실패했습니다.");
      updateCloudStatus();
      gcalHoldSyncing = false;
      state.gcalSyncing = false;
    } finally {
      state.saving = false;
      const quiet = gcalSaveGen === gcalQuietGen;
      if (quiet) {
        setTimeout(() => {
          if (gcalSaveGen === gcalQuietGen) {
            gcalHoldSyncing = false;
            state.gcalSyncing = false;
          }
        }, 800);
      }
      if (saveQueued) flushSave();
      else if (!quiet && window.FamilyHubGcal) window.FamilyHubGcal.onLocalChange();
    }
  }

  async function flushSaveNow() {
    clearTimeout(saveTimer);
    if (!familyRef) return;
    if (state.saving) {
      saveQueued = true;
      const deadline = Date.now() + 4000;
      while (state.saving && Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
      return;
    }
    await flushSave();
  }

  function saveQuietFromGcal() {
    gcalQuietGen = gcalSaveGen + 1;
    gcalHoldSyncing = true;
    state.gcalSyncing = true;
    save();
    if (!familyRef || state.applyingRemote) {
      gcalHoldSyncing = false;
      state.gcalSyncing = false;
    }
  }

  function connectFirebase() {
    if (familyRef) return true;
    if (!isFirebaseConfigured()) return false;
    if (typeof firebase === "undefined") {
      state.cloudError = "Firebase SDK를 불러오지 못했습니다.";
      return false;
    }
    try {
      if (!firebase.apps.length) firebase.initializeApp(window.FAMILY_HUB_FIREBASE);
      db = firebase.firestore();
      const docPath = window.FAMILY_HUB_DOC || DEFAULT_DOC;
      const [col, id] = docPath.split("/");
      familyRef = db.collection(col).doc(id);
      return true;
    } catch (err) {
      state.cloudError = err.message || String(err);
      return false;
    }
  }

  async function initCloud() {
    updateCloudStatus();
    if (!connectFirebase()) {
      updateCloudStatus();
      return;
    }
    try {
      let creatingFamily = false;
      if (saveQueued && pendingLocalEdit) flushSave();

      familyRef.onSnapshot(
        (doc) => {
          if (!doc.exists) {
            if (creatingFamily) return;
            creatingFamily = true;
            state.cloudHydrated = true;
            familyRef.set(payloadFromState()).catch((err) => {
              creatingFamily = false;
              state.cloudError = err.message || String(err);
              updateCloudStatus();
            });
            return;
          }
          if (state.saving || state.gcalSyncing) {
            if (state.saving) mergeRemoteRanks(doc.data() || {});
            return;
          }
          applyRemoteData(doc.data() || {});
          state.cloudReady = true;
          state.cloudError = "";
          updateCloudStatus();
        },
        (err) => {
          state.cloudError = err.message || String(err);
          updateCloudStatus();
        }
      );

      state.cloudReady = true;
      updateCloudStatus();
    } catch (err) {
      state.cloudError = err.message || String(err);
      updateCloudStatus();
    }
  }

  function memberById(id) {
    return MEMBERS.find((m) => m.id === id) || MEMBERS[0];
  }

  function isSharedMember(id) {
    return Boolean(memberById(id)?.shared);
  }

  function passesMemberFilter(memberId) {
    if (isSharedMember(memberId)) return true;
    return Boolean(state.memberFilter[memberId]);
  }

  function getPreferredMemberId(pool = PEOPLE_MEMBERS) {
    if (state.currentUserId && pool.some((m) => m.id === state.currentUserId)) {
      return state.currentUserId;
    }
    try {
      const saved = localStorage.getItem(PREFERRED_MEMBER_KEY);
      if (saved && pool.some((m) => m.id === saved)) return saved;
    } catch (_) {
      /* ignore */
    }
    return pool[0]?.id || PEOPLE_MEMBERS[0].id;
  }

  function setPreferredMemberId(id) {
    if (!id || !PEOPLE_MEMBERS.some((m) => m.id === id)) return;
    try {
      localStorage.setItem(PREFERRED_MEMBER_KEY, id);
    } catch (_) {
      /* ignore */
    }
  }

  function memberOptionLabel(m) {
    return m.shared ? m.name : `${m.name} (${m.role})`;
  }

  function memberSelectOptions(selectedId, { includeShared = false } = {}) {
    const list = includeShared ? MEMBERS : PEOPLE_MEMBERS;
    return list
      .map((m) => `<option value="${m.id}" ${m.id === selectedId ? "selected" : ""}>${esc(memberOptionLabel(m))}</option>`)
      .join("");
  }

  function categoryById(id) {
    return state.categories.find((c) => c.id === id) || { id, name: "삭제된 항목", emoji: "❓" };
  }

  function eventSpanEnd(ev) {
    const end = String(ev?.endDate || "").trim();
    if (end && /^\d{4}-\d{2}-\d{2}$/.test(end)) return end;
    return ev?.date || "";
  }

  function isMultiDayEvent(ev) {
    if (!ev) return false;
    const repeat = ev._seriesRepeat || ev.repeat;
    if (repeat && repeat !== "none") return false;
    const start = ev._seriesDate || ev.date;
    const end = ev._seriesEndDate || eventSpanEnd(ev);
    return Boolean(end && start && end > start);
  }

  function occursOn(ev, date) {
    const day = startOfDay(date);
    const key = ymd(day);
    if ((ev.excludeDates || []).includes(key)) return false;
    if (ev.overrides && ev.overrides[key]) return true;

    const start = parseYmd(ev.date);
    if (day < start) return false;

    if (!ev.repeat || ev.repeat === "none") {
      const end = parseYmd(eventSpanEnd(ev) || ev.date);
      return day <= end;
    }
    if (ev.repeatUntil && day > parseYmd(ev.repeatUntil)) return false;
    if (ev.repeat === "daily") return true;
    if (ev.repeat === "weekly") {
      const days = ev.weekdays && ev.weekdays.length ? ev.weekdays : [start.getDay()];
      return days.includes(day.getDay());
    }
    if (ev.repeat === "monthly") return day.getDate() === start.getDate();
    return false;
  }

  function isRecurring(ev) {
    return Boolean(ev && ev.repeat && ev.repeat !== "none");
  }

  function getOccurrence(ev, date) {
    const key = ymd(date);
    const override = (ev.overrides && ev.overrides[key]) || {};
    return {
      ...ev,
      ...override,
      date: key,
      _occurrenceDate: key,
      _seriesDate: ev.date,
      _seriesEndDate: eventSpanEnd(ev),
      _seriesRepeat: ev.repeat,
    };
  }

  function eventsOn(date) {
    return state.events
      .filter(
        (ev) =>
          occursOn(ev, date) &&
          passesMemberFilter(ev.memberId) &&
          state.typeFilter[ev.kind]
      )
      .sort((a, b) => {
        if (a.allDay !== b.allDay) return a.allDay ? -1 : 1;
        return (a.startTime || "").localeCompare(b.startTime || "");
      });
  }

  function stampsOn(date) {
    if (!state.typeFilter.stamp) return [];
    const key = ymd(date);
    return state.stamps.filter((s) => s.date === key && state.memberFilter[s.memberId]);
  }

  function isTodoDone(ev, date) {
    const key = typeof date === "string" ? date : ymd(date);
    return Boolean(ev.doneDates && ev.doneDates[key]);
  }

  function completionYmd(ev, occurrenceDate) {
    const key = typeof occurrenceDate === "string" ? occurrenceDate : ymd(occurrenceDate);
    const raw = ev.doneDates && ev.doneDates[key];
    if (!raw) return "";
    if (typeof raw === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    return key;
  }

  function completionLabel(ev, occurrenceDate) {
    const doneOn = completionYmd(ev, occurrenceDate);
    if (!doneOn) return "";
    const d = parseYmd(doneOn);
    return `${d.getMonth() + 1}/${d.getDate()} 완료`;
  }

  function emptyState(text) {
    return `<div class="empty-state"><p>${text}</p></div>`;
  }

  function toast(msg) {
    document.querySelectorAll(".toast").forEach((t) => t.remove());
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2400);
  }

  function closeModal() {
    const form = document.getElementById("post-form");
    (form?._talkPhotos || []).forEach((photo) => {
      if (photo.previewUrl) URL.revokeObjectURL(photo.previewUrl);
    });
    $("#modal-backdrop").hidden = true;
    $("#modal").innerHTML = "";
    state.pinBuffer = "";
    state.pinResolve = null;
  }

  function openModal(html) {
    $("#modal").innerHTML = html;
    $("#modal-backdrop").hidden = false;
  }

  function renderTypeFilters() {
    const types = [
      { id: "schedule", label: "일정", icon: "📅" },
      { id: "todo", label: "할일", icon: "☑" },
      { id: "stamp", label: "용돈", icon: "💮" },
    ];
    const el = $("#type-filters");
    if (!el) return;
    replaceHtml(
      el,
      `<span class="filter-label">보기</span>` +
        types
          .map(
            (t) => `
      <label class="chip type-chip type-${t.id}">
        <input type="checkbox" data-type="${t.id}" ${state.typeFilter[t.id] ? "checked" : ""} />
        <span class="type-mark" aria-hidden="true">${t.icon}</span>
        ${t.label}
      </label>`
          )
          .join("")
    );
  }

  function renderMemberFilters() {
    const htmlFor = (list) =>
      `<span class="filter-label">가족</span>` +
      list
        .map(
          (m) => `
      <label class="chip">
        <span class="dot" style="background:${m.color}"></span>
        <input type="checkbox" data-member="${m.id}" ${state.memberFilter[m.id] ? "checked" : ""} />
        <span class="chip-name-full">${m.name}</span><span class="chip-name-short">${m.shortName || m.name}</span><span class="chip-role"> (${m.role})</span>
      </label>`
        )
        .join("");
    document.querySelectorAll("[data-member-filters]").forEach((el) => {
      replaceHtml(el, htmlFor(el.closest("#view-calendar") ? CALENDAR_MEMBERS : PEOPLE_MEMBERS));
    });
  }

  function periodTitle() {
    if (state.calView === "day") {
      const d = state.cursor;
      return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${WEEKDAYS[d.getDay()]})`;
    }
    if (state.calView === "week") {
      const s = startOfWeek(state.cursor);
      const e = addDays(s, 6);
      return `${s.getMonth() + 1}/${s.getDate()} – ${e.getMonth() + 1}/${e.getDate()}`;
    }
    return monthLabel(state.cursor);
  }

  function memberLabel(m) {
    if (!m) return "";
    if (m.pet) return m.shortName || m.name;
    return m.name.length >= 3 ? m.name.slice(1) : m.name;
  }

  function parseTimeMinutes(t) {
    const [h, m] = String(t || "00:00").split(":").map(Number);
    return (h || 0) * 60 + (m || 0);
  }

  function formatTimeRange(ev) {
    if (isMultiDayEvent(ev)) {
      const start = parseYmd(ev._seriesDate || ev.date);
      const end = parseYmd(ev._seriesEndDate || eventSpanEnd(ev));
      return `${start.getMonth() + 1}/${start.getDate()}~${end.getMonth() + 1}/${end.getDate()}`;
    }
    if (ev.allDay) return "하루";
    const start = ev.startTime || "";
    const end = ev.endTime || "";
    if (start && end) return `${start}~${end}`;
    return start || "";
  }

  function formatEventWhen(occ, seriesEv) {
    const source = seriesEv || occ;
    if (isMultiDayEvent(source) || isMultiDayEvent(occ)) {
      const start = parseYmd(source._seriesDate || source.date || occ._seriesDate);
      const end = parseYmd(source._seriesEndDate || eventSpanEnd(source) || occ._seriesEndDate);
      const span = `${start.getMonth() + 1}/${start.getDate()} ~ ${end.getMonth() + 1}/${end.getDate()}`;
      if (occ.allDay) return `기간 ${span}`;
      return `기간 ${span} · ${occ.startTime || ""} ~ ${occ.endTime || ""}`;
    }
    if (occ.allDay) return "하루 종일";
    return `${occ.startTime || ""} ~ ${occ.endTime || ""}`;
  }

  function pillHtml(ev, date, opts = {}) {
    const overdue = Boolean(opts.overdue);
    const occ = getOccurrence(ev, date);
    const m = memberById(occ.memberId);
    const who = memberLabel(m);
    const done = occ.kind === "todo" && isTodoDone(ev, date);
    const kindTag = occ.kind === "todo" ? "할일" : "일정";
    const mark = occ.kind === "todo" ? (done ? "✓ " : "○ ") : "";
    const time = overdue ? "" : formatTimeRange(occ);
    const dueMark = overdue ? `${date.getMonth() + 1}/${date.getDate()} ` : "";
    const titleTip = overdue ? `${m.name} · 할일 · ${date.getMonth() + 1}/${date.getDate()} 지연` : `${m.name} · ${kindTag}`;
    return `<div class="pill ${occ.kind} ${done ? "done" : ""} ${overdue ? "overdue" : ""}" style="--member:${m.color}" title="${titleTip}">
      <span class="pill-kind">${kindTag}</span>
      <span class="pill-who">${who}</span>
      <span class="pill-text">${mark}${dueMark}${time ? time + " " : ""}${occ.title}</span>
    </div>`;
  }

  function agendaEntries(date, late) {
    const own = eventsOn(date).map((ev) => ({ ev, due: startOfDay(date), overdue: false }));
    if (!sameDay(date, new Date()) || !state.typeFilter.todo) return own;
    const overdue = (late || delayedTodoItems()).map(({ ev, d }) => ({ ev, due: d, overdue: true }));
    return overdue.concat(own);
  }

  function agendaRowHtml(ev, due, overdue) {
    const occ = getOccurrence(ev, due);
    const m = memberById(occ.memberId);
    const done = occ.kind === "todo" && isTodoDone(ev, due);
    const time = formatEventWhen(occ, ev);
    const dueNote = overdue ? `${due.getMonth() + 1}월 ${due.getDate()}일 · 지연` : time;
    const canEdit = canEditEvent(occ.memberId);
    const canToggle = canToggleTodo(occ.memberId);
    return `<div class="item-row kind-${occ.kind}${done ? " is-done" : ""}${overdue ? " is-overdue" : ""}" style="--member:${m.color}">
      <span class="item-kind">${occ.kind === "todo" ? "할일" : "일정"}</span>
      ${
        occ.kind === "todo"
          ? `<input type="checkbox" data-toggle-todo="${ev.id}" data-date="${ymd(due)}" ${done ? "checked" : ""} ${canToggle ? "" : "disabled"} />`
          : `<span class="dot" style="background:${m.color};margin-top:6px"></span>`
      }
      <div class="item-body">
        <strong>${done ? "✓ " : occ.kind === "todo" ? "○ " : ""}${esc(occ.title)}</strong>
        <div class="meta">${esc(m.name)} · ${dueNote}${isRecurring(ev) ? " · 반복" : ""}${!overdue && isMultiDayEvent(ev) ? " · 기간" : ""}${done ? ` · ${completionLabel(ev, due)}` : ""}</div>
      </div>
      ${canEdit ? `<button type="button" data-edit-event="${ev.id}" data-occurrence-date="${ymd(due)}">수정</button>` : ""}
    </div>`;
  }

  function stampPills(date) {
    const grouped = {};
    stampsOn(date).forEach((s) => {
      const key = `${s.memberId}-${s.categoryId}`;
      grouped[key] = (grouped[key] || 0) + 1;
    });
    return Object.entries(grouped)
      .map(([key, count]) => {
        const [memberId, categoryId] = key.split("-");
        const m = memberById(memberId);
        const c = categoryById(categoryId);
        const who = memberLabel(m);
        return `<div class="pill stamp" style="--member:${m.color}" title="${m.name} · 용돈 도장">
          <span class="pill-kind">도장</span>
          <span class="pill-who">${who}</span>
          <span class="pill-text">${c.emoji} ${c.name}${count > 1 ? ` ×${count}` : ""}</span>
        </div>`;
      })
      .join("");
  }

  function renderMonth() {
    const first = new Date(state.cursor.getFullYear(), state.cursor.getMonth(), 1);
    const start = startOfWeek(first);
    const cells = [];
    const late = state.typeFilter.todo ? delayedTodoItems() : [];
    for (let i = 0; i < 42; i++) {
      const day = addDays(start, i);
      const muted = day.getMonth() !== state.cursor.getMonth() ? "muted" : "";
      const today = sameDay(day, new Date()) ? "is-today" : "";
      const selected = sameDay(day, state.selected) ? "is-selected" : "";
      const evs = agendaEntries(day, late);
      const visible = evs.slice(0, 3).map((entry) => pillHtml(entry.ev, entry.due, { overdue: entry.overdue })).join("");
      const extra = evs.length > 3 ? `<div class="more">+${evs.length - 3}개</div>` : "";
      const dots = evs.slice(0, 4).map((entry) => {
        const ev = entry.ev;
        const m = memberById(ev.memberId);
        return `<i class="event-dot" style="background:${m.color}" title="${m.name}"></i>`;
      }).join("");
      const stampList = stampsOn(day);
      const stampDots = [...new Map(stampList.map((s) => [s.memberId, s])).values()]
        .map((s) => {
          const m = memberById(s.memberId);
          return `<i class="event-dot is-stamp" style="background:${m.color}" title="${m.name} 도장"></i>`;
        })
        .join("");
      cells.push(`
        <div class="day-cell ${muted} ${today} ${selected}" data-date="${ymd(day)}">
          <div class="day-num-row">
            <div class="day-num">${day.getDate()}</div>
            ${weatherChipHtml(ymd(day))}
          </div>
          <div class="day-dots">${dots}${stampDots}</div>
          <div class="pills">${visible}${stampPills(day)}${extra}</div>
        </div>`);
    }
    return `
      <div class="calendar">
        <div class="weekdays">${WEEKDAYS.map((w) => `<span>${w}</span>`).join("")}</div>
        <div class="month-grid">${cells.join("")}</div>
      </div>`;
  }

  function renderWeek() {
    const WEEK_START_MIN = 7 * 60;
    const WEEK_HOURS = 15;
    const HOUR_PX = 48;
    const start = startOfWeek(state.cursor);
    const hours = Array.from({ length: WEEK_HOURS }, (_, i) => i + 7);

    const heads = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(start, i);
      const key = ymd(d);
      return `<div class="week-head ${sameDay(d, new Date()) ? "is-today" : ""}" data-date="${key}">
        <div>${WEEKDAYS[d.getDay()]} ${d.getDate()}</div>
        ${weatherChipHtml(key)}
      </div>`;
    }).join("");

    const late = state.typeFilter.todo ? delayedTodoItems() : [];
    const allDayRow = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(start, i);
      const allDay = agendaEntries(d, late).filter(
        (entry) => entry.overdue || getOccurrence(entry.ev, entry.due).allDay
      );
      return `<div class="week-allday-cell" data-date="${ymd(d)}">${allDay.map((entry) => pillHtml(entry.ev, entry.due, { overdue: entry.overdue })).join("")}${stampPills(d)}</div>`;
    }).join("");

    const gutter = hours
      .map((h) => `<div class="time-gutter" style="height:${HOUR_PX}px">${String(h).padStart(2, "0")}:00</div>`)
      .join("");

    const columns = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(start, i);
      const timed = eventsOn(d).filter((ev) => !getOccurrence(ev, d).allDay);
      const blocks = timed
        .map((ev) => {
          const occ = getOccurrence(ev, d);
          const m = memberById(occ.memberId);
          let startMin = parseTimeMinutes(occ.startTime);
          let endMin = parseTimeMinutes(occ.endTime || occ.startTime);
          if (endMin <= startMin) endMin = startMin + 60;
          const clampedStart = Math.max(startMin, WEEK_START_MIN);
          const clampedEnd = Math.min(endMin, WEEK_START_MIN + WEEK_HOURS * 60);
          if (clampedEnd <= WEEK_START_MIN || clampedStart >= WEEK_START_MIN + WEEK_HOURS * 60) return "";
          const top = ((clampedStart - WEEK_START_MIN) / 60) * HOUR_PX;
          const height = Math.max(((clampedEnd - clampedStart) / 60) * HOUR_PX, 22);
          const done = occ.kind === "todo" && isTodoDone(ev, d);
          return `<div class="week-block ${occ.kind} ${done ? "done" : ""}" style="--member:${m.color};top:${top}px;height:${height}px" data-date="${ymd(d)}" title="${m.name} · ${formatTimeRange(occ)} · ${occ.title}">
            <span class="pill-kind">${occ.kind === "todo" ? "할일" : "일정"}</span>
            <span class="pill-who">${memberLabel(m)}</span>
            <strong>${done ? "✓ " : occ.kind === "todo" ? "○ " : ""}${occ.title}</strong>
            <small>${formatTimeRange(occ)}</small>
          </div>`;
        })
        .join("");
      const lanes = hours
        .map((h) => `<div class="week-slot" data-date="${ymd(d)}" style="height:${HOUR_PX}px"></div>`)
        .join("");
      return `<div class="week-day-col"><div class="week-day-track">${lanes}<div class="week-blocks">${blocks}</div></div></div>`;
    }).join("");

    const stack = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(start, i);
      const items = agendaEntries(d, late);
      const stamps = stampsOn(d);
      const today = sameDay(d, new Date()) ? "is-today" : "";
      const selected = sameDay(d, state.selected) ? "is-selected" : "";
      const list =
        items.length || stamps.length
          ? items.map((entry) => pillHtml(entry.ev, entry.due, { overdue: entry.overdue })).join("") + stampPills(d)
          : `<div class="more">일정 없음</div>`;
      return `<div class="week-day-card ${today} ${selected}" data-date="${ymd(d)}">
        <div class="week-day-title">${WEEKDAYS[d.getDay()]} ${d.getDate()}일</div>
        <div class="pills">${list}</div>
      </div>`;
    }).join("");

    return `
      <div class="week-grid">
        <div class="week-corner"></div>
        ${heads}
        <div class="week-allday-label">종일</div>
        ${allDayRow}
        <div class="week-gutter-col">${gutter}</div>
        ${columns}
      </div>
      <div class="week-stack">${stack}</div>`;
  }

  function renderDay() {
    const d = state.cursor;
    const items = agendaEntries(d);
    const stamps = stampsOn(d);
    const w = state.weatherByDate[ymd(d)];
    const weatherLine = w ? `<p class="day-weather-line">${esc(w.text)}</p>` : "";
    if (!items.length && !stamps.length) {
      return `${weatherLine}<div class="day-list">${emptyState("이 날 등록된 일정·할 일·도장이 없습니다.")}</div>`;
    }
    const rows = items.map((entry) => agendaRowHtml(entry.ev, entry.due, entry.overdue)).join("");
    const canStamp = canManageAllowance();
    const stampRows = stamps
      .map(
        (s) => `
        <div class="item-row kind-stamp" style="--member:${memberById(s.memberId).color}">
          <span class="item-kind">도장</span>
          <span>${categoryById(s.categoryId).emoji}</span>
          <div class="item-body">
            <strong>${categoryById(s.categoryId).name}</strong>
            <div class="meta">${memberById(s.memberId).name}${s.note ? " · " + s.note : ""}</div>
          </div>
          ${canStamp ? `<button class="danger" type="button" data-del-stamp="${s.id}">삭제</button>` : ""}
        </div>`
      )
      .join("");
    return `${weatherLine}<div class="day-list">${rows}${stampRows}</div>`;
  }

  function dayItemsHtml(d) {
    const items = agendaEntries(d);
    const stamps = stampsOn(d);
    if (!items.length && !stamps.length) {
      return emptyState("아직 비어 있어요. 일정, 할 일, 용돈을 추가해 보세요.");
    }
    const rows = items.map((entry) => agendaRowHtml(entry.ev, entry.due, entry.overdue)).join("");
    const canStamp = canManageAllowance();
    const stampRows = stamps
      .map(
        (s) => `<div class="item-row kind-stamp" style="--member:${memberById(s.memberId).color}">
          <span class="item-kind">도장</span>
          <span>${categoryById(s.categoryId).emoji}</span>
          <div class="item-body"><strong>${esc(categoryById(s.categoryId).name)}</strong>
          <div class="meta">${esc(memberById(s.memberId).name)}${s.note ? " · " + esc(s.note) : ""}</div></div>
          ${canStamp ? `<button class="danger" type="button" data-del-stamp="${s.id}">삭제</button>` : ""}
        </div>`
      )
      .join("");
    return `${rows}${stampRows}`;
  }

  function mealPlanModalHtml(d) {
    const meals = getMealsForDate(d);
    const cfg = getSchoolMealConfig();
    const rows = MEAL_SLOTS.map((slot) => {
      const menu = meals[slot.id] || "";
      const isSchoolLunch = slot.id === "lunch" && meals.lunchSource === "school";
      return `<div class="meal-row${menu ? "" : " is-empty"}">
        <span class="meal-slot">${slot.emoji} ${slot.label}</span>
        <span class="meal-menu">
          ${menu ? esc(menu) : "—"}
          ${isSchoolLunch ? `<small class="meal-source">${esc(cfg.name)} 급식</small>` : ""}
        </span>
      </div>`;
    }).join("");
    return `<section class="meal-plan-block">
      <div class="meal-plan-head">
        <h4>식단표</h4>
        ${canAccessSettings() ? `<button type="button" class="ghost tiny" id="goto-meal-settings">설정에서 입력</button>` : ""}
      </div>
      <div class="meal-list">${rows}</div>
      ${
        state.schoolLunchMeta.loading
          ? `<p class="hint meal-school-status">신서초 급식을 불러오는 중…</p>`
          : state.schoolLunchMeta.error
            ? `<p class="hint meal-school-status">급식 불러오기 실패: ${esc(state.schoolLunchMeta.error)}</p>`
            : ""
      }
    </section>`;
  }

  async function openDayDetailModal(date) {
    const d = startOfDay(date);
    state.selected = d;
    const w = state.weatherByDate[ymd(d)];
    const weatherLine = w
      ? `<p class="day-weather-line">${esc(w.text)}${state.weatherMeta.source ? ` · ${esc(state.weatherMeta.source)}` : ""}</p>`
      : "";
    openModal(`
      <div class="day-modal">
        <h3>${d.getMonth() + 1}월 ${d.getDate()}일 (${WEEKDAYS[d.getDay()]})</h3>
        ${weatherLine}
        ${mealPlanModalHtml(d)}
        <div class="panel-actions">
          <button type="button" id="panel-add-event">일정</button>
          <button type="button" id="panel-add-todo">할 일</button>
          ${canManageAllowance() ? `<button type="button" id="panel-add-stamp">용돈</button>` : ""}
        </div>
        <div class="legend">
          <span class="legend-type schedule">일정</span>
          <span class="legend-type todo">할 일</span>
          <span class="legend-type stamp">용돈</span>
          <span>○ 미완료 · ✓ 완료</span>
        </div>
        <div class="day-panel-body day-list">${dayItemsHtml(d)}</div>
        <div class="modal-actions"><button type="button" id="cancel-modal">닫기</button></div>
      </div>
    `);
    await ensureSchoolLunches(d);
    if (document.querySelector(".day-modal") && sameDay(state.selected, d)) {
      refreshOpenMealModal();
    }
  }

  function todosOn(date) {
    return state.events
      .filter((ev) => ev.kind === "todo" && occursOn(ev, date) && passesMemberFilter(ev.memberId))
      .sort((a, b) => (a.startTime || "").localeCompare(b.startTime || ""));
  }

  function todoRowHtml(ev, d, { overdue = false } = {}) {
    const occ = getOccurrence(ev, d);
    const m = memberById(occ.memberId);
    const done = isTodoDone(ev, d);
    const time = formatEventWhen(occ, ev);
    const canEdit = canEditEvent(occ.memberId);
    const canToggle = canToggleTodo(occ.memberId);
    return `<div class="item-row kind-todo${done ? " is-done" : ""}${overdue && !done ? " is-overdue" : ""}" style="--member:${m.color}">
      <span class="item-kind">할일</span>
      <input type="checkbox" data-toggle-todo="${ev.id}" data-date="${ymd(d)}" ${done ? "checked" : ""} ${canToggle ? "" : "disabled"} />
      <div class="item-body">
        <strong>${done ? "✓ " : "○ "}${esc(occ.title)}</strong>
        <div class="meta">${esc(m.name)} · ${formatTodoDateLabel(d)} · ${time}${isRecurring(ev) ? " · 반복" : ""}${done ? ` · ${completionLabel(ev, d)}` : overdue ? " · 지연" : ""}</div>
      </div>
      ${canEdit ? `<button type="button" data-edit-event="${ev.id}" data-occurrence-date="${ymd(d)}">수정</button>` : ""}
    </div>`;
  }

  function formatTodoDateLabel(d) {
    const today = startOfDay(new Date());
    if (sameDay(d, today)) return "오늘";
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    return `${y !== today.getFullYear() ? `${y}년 ` : ""}${m}월 ${day}일 (${WEEKDAYS[d.getDay()]})`;
  }

  function todoRangeLabel(start, end) {
    const sy = start.getFullYear();
    const ey = end.getFullYear();
    const sm = start.getMonth() + 1;
    const em = end.getMonth() + 1;
    const sd = start.getDate();
    const ed = end.getDate();
    if (sy === ey && sm === em) return `${sm}월 ${sd}~${ed}일`;
    if (sy === ey) return `${sm}/${sd} ~ ${em}/${ed}`;
    return `${sy}.${sm}.${sd} ~ ${ey}.${em}.${ed}`;
  }

  function getTodoVisibleRange() {
    const today = startOfDay(new Date());
    const extra = state.todoFutureExtra || 0;
    return {
      today,
      start: addDays(today, -TODO_PAST_DAYS),
      end: addDays(today, TODO_FUTURE_DAYS + extra),
    };
  }

  function delayedTodoItems() {
    const today = startOfDay(new Date());
    let scanEnd = addDays(today, -TODO_OVERDUE_SCAN_DAYS);
    state.events.forEach((ev) => {
      if (ev.kind !== "todo") return;
      const start = parseYmd(ev.date);
      if (start < today && start < scanEnd) scanEnd = start;
    });
    const items = [];
    for (let d = addDays(today, -1); d >= scanEnd; d = addDays(d, -1)) {
      todosOn(d).forEach((ev) => {
        if (!isTodoDone(ev, d)) items.push({ ev, d });
      });
    }
    return items.sort(
      (a, b) => a.d - b.d || (a.ev.startTime || "").localeCompare(b.ev.startTime || "")
    );
  }

  function todoDaySectionHtml(d, { hideIncompletePast = false } = {}) {
    const today = startOfDay(new Date());
    let list = todosOn(d);
    if (hideIncompletePast && d < today) {
      list = list.filter((ev) => isTodoDone(ev, d));
    }
    if (!list.length) return "";
    const isPast = d < today;
    const isToday = sameDay(d, today);
    const month = d.getMonth() + 1;
    const day = d.getDate();
    return `<section class="todo-day${isPast ? " is-past" : ""}${isToday ? " is-today" : ""}" data-date="${ymd(d)}">
      <h3 class="todo-day-title">
        ${month}월 ${day}일 (${WEEKDAYS[d.getDay()]})
        ${isToday ? '<span class="todo-badge">오늘</span>' : ""}
        ${isPast ? '<span class="todo-badge is-past">지난 날</span>' : ""}
      </h3>
      <div class="day-list">${list.map((ev) => todoRowHtml(ev, d, { overdue: isPast })).join("")}</div>
    </section>`;
  }

  function renderTodos() {
    const title = $("#todo-month-title");
    const root = $("#todo-list-root");
    if (!title || !root) return;
    const { today, start, end } = getTodoVisibleRange();
    title.textContent = todoRangeLabel(start, end);
    const parts = [];
    const delayed = delayedTodoItems();

    if (delayed.length) {
      parts.push(`<section class="todo-delayed-block">
        <h3 class="todo-section-title">지연된 할일 <span class="todo-badge is-past">${delayed.length}건</span></h3>
        <div class="day-list">${delayed.map(({ ev, d }) => todoRowHtml(ev, d, { overdue: true })).join("")}</div>
      </section>`);
    }

    const daySections = [];
    for (let d = start; d <= end; d = addDays(d, 1)) {
      const html = todoDaySectionHtml(d, { hideIncompletePast: true });
      if (html) daySections.push(html);
    }
    parts.push(...daySections);

    if (!delayed.length && !daySections.length) {
      parts.push(emptyState("표시할 할 일이 없어요. 위에서 추가해 보세요."));
    }

    parts.push(`<div class="todo-more-wrap">
      <button type="button" id="todo-show-more" class="ghost">더 보기 (+${TODO_MORE_STEP}일)</button>
    </div>`);

    replaceHtml(root, parts.join(""));
  }

  function weatherIcon(sky, pty) {
    const p = Number(pty) || 0;
    const s = Number(sky) || 1;
    if (p === 1 || p === 4) return "🌧️";
    if (p === 2) return "🌨️";
    if (p === 3) return "❄️";
    if (s === 1) return "☀️";
    if (s === 3) return "⛅";
    if (s === 4) return "☁️";
    return "🌡️";
  }

  function weatherIconFromWmo(code) {
    const c = Number(code) || 0;
    if (c === 0) return "☀️";
    if (c <= 3) return "⛅";
    if (c <= 48) return "🌫️";
    if (c <= 57) return "🌦️";
    if (c <= 67) return "🌧️";
    if (c <= 77) return "❄️";
    if (c <= 82) return "🌧️";
    if (c <= 86) return "🌨️";
    if (c >= 95) return "⛈️";
    return "🌡️";
  }

  function getWeatherRegion() {
    let id = "";
    try {
      id = localStorage.getItem(WEATHER_REGION_KEY) || "";
    } catch (_) {
      /* ignore */
    }
    if (!id) id = window.FAMILY_HUB_WEATHER?.regionId || "seoul";
    return WEATHER_REGIONS.find((r) => r.id === id) || WEATHER_REGIONS[0];
  }

  function getWeatherServiceKey() {
    try {
      const saved = localStorage.getItem(WEATHER_KEY_STORAGE);
      if (saved) return saved.trim();
    } catch (_) {
      /* ignore */
    }
    return String(window.FAMILY_HUB_WEATHER?.serviceKey || "").trim();
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function ymdCompact(d) {
    return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
  }

  function compactToYmd(s) {
    return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
  }

  function getVilageBaseDateTime() {
    const now = new Date();
    const times = [2, 5, 8, 11, 14, 17, 20, 23];
    const hour = now.getHours();
    const minute = now.getMinutes();
    let base = null;
    for (let i = times.length - 1; i >= 0; i--) {
      const t = times[i];
      if (hour > t || (hour === t && minute >= 10)) {
        base = t;
        break;
      }
    }
    if (base == null) {
      const prev = addDays(now, -1);
      return { base_date: ymdCompact(prev), base_time: "2300" };
    }
    return { base_date: ymdCompact(now), base_time: `${pad2(base)}00` };
  }

  function weatherChipHtml(dateKey) {
    const w = state.weatherByDate[dateKey];
    if (!w) return "";
    const tmp = w.tmp != null ? `${w.tmp}°` : "";
    return `<span class="day-weather" title="${esc(w.text || "")}">${w.icon}${tmp ? ` ${tmp}` : ""}</span>`;
  }

  function summarizeKmaItems(items) {
    const byDate = {};
    items.forEach((item) => {
      const key = compactToYmd(item.fcstDate);
      if (!byDate[key]) byDate[key] = { tmps: [], sky: null, pty: 0, pop: 0, noonSky: null, noonPty: null };
      const bucket = byDate[key];
      if (item.category === "TMP") bucket.tmps.push(Number(item.fcstValue));
      if (item.category === "SKY") {
        bucket.sky = Number(item.fcstValue);
        if (item.fcstTime === "1200") bucket.noonSky = Number(item.fcstValue);
      }
      if (item.category === "PTY") {
        const p = Number(item.fcstValue) || 0;
        bucket.pty = Math.max(bucket.pty, p);
        if (item.fcstTime === "1200") bucket.noonPty = p;
      }
      if (item.category === "POP") bucket.pop = Math.max(bucket.pop, Number(item.fcstValue) || 0);
    });
    const out = {};
    Object.keys(byDate).forEach((key) => {
      const b = byDate[key];
      const sky = b.noonSky != null ? b.noonSky : b.sky;
      const pty = b.noonPty != null ? b.noonPty : b.pty;
      const tmp = b.tmps.length ? Math.round(b.tmps.reduce((a, c) => a + c, 0) / b.tmps.length) : null;
      const max = b.tmps.length ? Math.round(Math.max(...b.tmps)) : tmp;
      const icon = weatherIcon(sky, pty);
      out[key] = {
        icon,
        tmp: max,
        pop: b.pop,
        text: `${icon} ${max != null ? max + "°" : ""}${b.pop ? ` · 강수확률 ${b.pop}%` : ""}`.trim(),
      };
    });
    return out;
  }

  async function fetchKmaWeather(region) {
    const serviceKey = getWeatherServiceKey();
    if (!serviceKey || serviceKey.startsWith("PASTE")) {
      throw new Error("기상청 API 키가 없습니다.");
    }
    const { base_date, base_time } = getVilageBaseDateTime();
    const params = new URLSearchParams({
      serviceKey,
      pageNo: "1",
      numOfRows: "1000",
      dataType: "JSON",
      base_date,
      base_time,
      nx: String(region.nx),
      ny: String(region.ny),
    });
    // serviceKey는 이미 인코딩된 키일 수 있어 URLSearchParams 재인코딩을 피함
    const qs = [...params.entries()]
      .map(([k, v]) => `${encodeURIComponent(k)}=${k === "serviceKey" ? v : encodeURIComponent(v)}`)
      .join("&");
    const url = `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst?${qs}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`기상청 응답 오류 (${res.status})`);
    const json = await res.json();
    const header = json?.response?.header;
    if (header && header.resultCode !== "00") {
      throw new Error(header.resultMsg || "기상청 조회 실패");
    }
    const items = json?.response?.body?.items?.item || [];
    if (!items.length) throw new Error("기상청 예보 데이터가 비어 있습니다.");
    return { byDate: summarizeKmaItems(items), source: "기상청 단기예보" };
  }

  async function fetchOpenMeteoWeather(region) {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${region.lat}&longitude=${region.lon}` +
      `&daily=weather_code,temperature_2m_max,precipitation_probability_max&timezone=Asia%2FSeoul&forecast_days=7`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`날씨 응답 오류 (${res.status})`);
    const json = await res.json();
    const days = json?.daily?.time || [];
    const codes = json?.daily?.weather_code || [];
    const maxs = json?.daily?.temperature_2m_max || [];
    const pops = json?.daily?.precipitation_probability_max || [];
    const byDate = {};
    days.forEach((date, i) => {
      const icon = weatherIconFromWmo(codes[i]);
      const tmp = maxs[i] != null ? Math.round(maxs[i]) : null;
      const pop = pops[i] != null ? Math.round(pops[i]) : 0;
      byDate[date] = {
        icon,
        tmp,
        pop,
        text: `${icon} ${tmp != null ? tmp + "°" : ""}${pop ? ` · 강수확률 ${pop}%` : ""}`.trim(),
      };
    });
    return { byDate, source: "Open-Meteo 예보" };
  }

  function loadWeatherCache(regionId) {
    try {
      const raw = localStorage.getItem(WEATHER_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.regionId !== regionId) return null;
      if (Date.now() - parsed.savedAt > 45 * 60 * 1000) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveWeatherCache(regionId, payload) {
    try {
      localStorage.setItem(
        WEATHER_CACHE_KEY,
        JSON.stringify({
          regionId,
          savedAt: Date.now(),
          byDate: payload.byDate,
          source: payload.source,
          label: payload.label,
        })
      );
    } catch (_) {
      /* ignore */
    }
  }

  async function ensureWeather(force = false) {
    const region = getWeatherRegion();
    if (!force) {
      const cached = loadWeatherCache(region.id);
      if (cached) {
        state.weatherByDate = cached.byDate || {};
        state.weatherMeta = { source: cached.source || "", label: region.label, error: "" };
        return;
      }
      if (state.weatherLoading) return;
      if (Object.keys(state.weatherByDate).length && state.weatherMeta.label === region.label) return;
    }
    state.weatherLoading = true;
    try {
      let result;
      let error = "";
      try {
        result = await fetchKmaWeather(region);
      } catch (kmaErr) {
        error = kmaErr.message || String(kmaErr);
        result = await fetchOpenMeteoWeather(region);
      }
      state.weatherByDate = result.byDate;
      state.weatherMeta = {
        source: result.source,
        label: region.label,
        error: result.source.startsWith("기상청") ? "" : error ? `기상청 대신 대체 예보 사용 (${error})` : "",
      };
      saveWeatherCache(region.id, {
        byDate: state.weatherByDate,
        source: state.weatherMeta.source,
        label: region.label,
      });
    } catch (err) {
      state.weatherMeta = {
        source: "",
        label: region.label,
        error: err.message || String(err),
      };
    } finally {
      state.weatherLoading = false;
      if (state.tab === "calendar") renderCalendar();
    }
  }

  function weatherBannerHtml() {
    const region = getWeatherRegion();
    const meta = state.weatherMeta;
    if (state.weatherLoading && !Object.keys(state.weatherByDate).length) {
      return `<p class="weather-banner hint">날씨를 불러오는 중… (${esc(region.label)})</p>`;
    }
    if (meta.error && !Object.keys(state.weatherByDate).length) {
      return `<p class="weather-banner hint">날씨를 불러오지 못했어요. 설정에서 API 키·지역을 확인해 주세요.</p>`;
    }
    if (!Object.keys(state.weatherByDate).length) return "";
    const note = meta.source ? `${esc(region.label)} · ${esc(meta.source)}` : esc(region.label);
    return `<p class="weather-banner hint">${note}${meta.error && meta.source ? " · 대체 예보" : ""}</p>`;
  }

  function renderCalendar() {
    $("#period-title").textContent = periodTitle();
    document.querySelectorAll("[data-cal-view]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.calView === state.calView);
    });
    const root = $("#calendar-root");
    let body = "";
    if (state.calView === "month") body = renderMonth();
    if (state.calView === "week") body = renderWeek();
    if (state.calView === "day") body = renderDay();
    replaceHtml(root, `${weatherBannerHtml()}${body}`);
    ensureWeather();
    ensureSchoolLunches(state.cursor);
  }

  function stampsInRange(memberId, startYmd, endYmd) {
    return state.stamps.filter((s) => {
      if (s.memberId !== memberId) return false;
      const day = normalizeYmd(s.date);
      return Boolean(day) && day >= startYmd && day <= endYmd;
    });
  }

  function completedTodosInRange(memberId, startYmd, endYmd) {
    let count = 0;
    state.events.forEach((ev) => {
      if (ev.kind !== "todo" || !ev.doneDates) return;
      Object.keys(ev.doneDates).forEach((due) => {
        if (!ev.doneDates[due]) return;
        const dueDate = parseYmd(due);
        if (!occursOn(ev, dueDate)) return;
        const occ = getOccurrence(ev, dueDate);
        if (occ.memberId !== memberId) return;
        const doneOn = normalizeYmd(completionYmd(ev, due));
        if (doneOn && doneOn >= startYmd && doneOn <= endYmd) count += 1;
      });
    });
    return count;
  }

  function allowanceWeekLabel(start, end) {
    const thisYear = new Date().getFullYear();
    const sYear = start.getFullYear();
    const eYear = end.getFullYear();
    if (sYear !== eYear) {
      return `${sYear}.${start.getMonth() + 1}/${start.getDate()}(월) ~ ${eYear}.${end.getMonth() + 1}/${end.getDate()}(일)`;
    }
    const prefix = sYear !== thisYear ? `${sYear}년 ` : "";
    return `${prefix}${start.getMonth() + 1}/${start.getDate()}(월) ~ ${end.getMonth() + 1}/${end.getDate()}(일)`;
  }

  function allowancePeriodFor(memberId) {
    const cycle = ALLOWANCE_CYCLE[memberId] || "month";
    const today = startOfDay(new Date());
    if (cycle === "week") {
      const start = startOfMondayWeek(state.stampWeekCursor);
      const end = addDays(start, 6);
      const isCurrent = sameDay(start, startOfMondayWeek(today));
      return {
        cycle: "week",
        startYmd: ymd(start),
        endYmd: ymd(end),
        label: allowanceWeekLabel(start, end),
        badge: "주 단위 · 월~일",
        todayLabel: "이번 주",
        prevLabel: "이전 주",
        nextLabel: "다음 주",
        summaryPrefix: isCurrent ? "이번 주" : "선택한 주",
        isCurrent,
      };
    }
    const cursor = state.stampMonthCursor;
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0);
    const isCurrent = year === today.getFullYear() && month === today.getMonth();
    return {
      cycle: "month",
      startYmd: ymd(start),
      endYmd: ymd(end),
      label: monthLabel(cursor),
      badge: "월 단위",
      todayLabel: "이번 달",
      prevLabel: "이전 달",
      nextLabel: "다음 달",
      summaryPrefix: isCurrent ? "이번 달" : "선택한 달",
      isCurrent,
    };
  }

  function renderStampBoard() {
    const canStamp = canManageAllowance();
    const addBtn = $("#add-stamp-btn");
    if (addBtn) addBtn.hidden = !canStamp;
    replaceHtml($("#stamp-board"), ALLOWANCE_MEMBERS.map((m) => {
      const period = allowancePeriodFor(m.id);
      const list = stampsInRange(m.id, period.startYmd, period.endYmd);
      const cats = state.categories.map((c) => {
        const n = list.filter((s) => s.categoryId === c.id).length;
        const won = n * (state.rates[c.id] || 0);
        if (canStamp) {
          return `<button class="stamp-btn" type="button" data-quick-stamp="${m.id}" data-cat="${c.id}">
            <span>${c.emoji} ${c.name}</span>
            <strong class="stamp-count">${n}</strong>
            <small>${won.toLocaleString()}원</small>
          </button>`;
        }
        return `<div class="stamp-btn is-readonly">
          <span>${c.emoji} ${c.name}</span>
          <strong class="stamp-count">${n}</strong>
          <small>${won.toLocaleString()}원</small>
        </div>`;
      }).join("");
      const todoCount = completedTodosInRange(m.id, period.startYmd, period.endYmd);
      const todoWon = todoCount * (state.todoRate || 0);
      const stampTotal = list.reduce((sum, s) => sum + (state.rates[s.categoryId] || 0), 0);
      const total = stampTotal + todoWon;
      return `<article class="member-card" data-allowance-cycle="${period.cycle}">
        <div class="member-card-head">
          <div class="member-card-title">
            <h3><span class="dot" style="background:${m.color}"></span> ${m.name} (${m.role})</h3>
            <span class="allowance-cycle-badge">${period.badge}</span>
          </div>
          <div class="stamp-period-nav" role="group" aria-label="${m.name} 용돈 기간 이동">
            <button type="button" class="stamp-nav-btn" data-stamp-nav="${period.cycle}" data-dir="-1" aria-label="${period.prevLabel}">‹</button>
            <span class="stamp-period-label">${period.label}</span>
            <button type="button" class="stamp-nav-btn" data-stamp-nav="${period.cycle}" data-dir="1" aria-label="${period.nextLabel}">›</button>
            <button type="button" class="ghost stamp-today-btn${period.isCurrent ? " is-current" : ""}" data-stamp-today="${period.cycle}">${period.todayLabel}</button>
          </div>
        </div>
        <p class="hint allowance-summary">${period.summaryPrefix} 예상 용돈 <strong>${total.toLocaleString()}원</strong></p>
        <div class="stamp-cats">
          ${cats}
          <div class="stamp-btn is-todo-rate" title="완료한 할 일">
            <span>☑ 할 일 완료</span>
            <strong class="stamp-count">${todoCount}</strong>
            <small>${todoWon.toLocaleString()}원</small>
          </div>
        </div>
      </article>`;
    }).join(""));
  }

  const GEMINI_AUTHOR = { name: "Gemini", role: "AI", color: "#4b6cb7" };

  function talkAuthor(memberId) {
    if (memberId === "gemini") return GEMINI_AUTHOR;
    return memberById(memberId) || MEMBERS[0];
  }

  function mergeTalkPosts(remotePosts) {
    const remote = (Array.isArray(remotePosts) ? remotePosts : []).map((p) => ({
      ...p,
      comments: Array.isArray(p.comments) ? p.comments : [],
    }));
    state.posts.forEach((local) => {
      if (!local.askGemini) return;
      const idx = remote.findIndex((p) => p.id === local.id);
      if (idx < 0) {
        if (local.geminiStatus === "pending" || geminiBusy.has(local.id)) remote.push(local);
        return;
      }
      const remoteComments = remote[idx].comments.length;
      const localComments = Array.isArray(local.comments) ? local.comments.length : 0;
      if (localComments > remoteComments || (local.geminiStatus === "pending" && remote[idx].geminiStatus !== "done")) {
        remote[idx] = local;
      }
    });
    return remote;
  }

  function renderTalk() {
    const feed = $("#talk-feed");
    if (!feed) return;
    const posts = [...state.posts].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    if (!posts.length) {
      replaceHtml(feed, emptyState("아직 글이 없어요. 첫 글을 남겨 보세요."));
      return;
    }
    const me = currentUser() || PEOPLE_MEMBERS[0];
    const html = posts
      .map((post) => {
        const author = talkAuthor(post.memberId);
        const comments = Array.isArray(post.comments) ? post.comments : [];
        const commentHtml = comments
          .map((c) => {
            const who = talkAuthor(c.memberId);
            const geminiClass = c.memberId === "gemini" ? " talk-comment-gemini" : "";
            const canDelC = canDeleteComment(c);
            return `<div class="talk-comment${geminiClass}" style="--member:${who.color}">
              <div class="talk-meta">
                <span class="dot" style="background:${who.color}"></span>
                <strong>${esc(who.name)}</strong>
                ${who.role ? `<span class="talk-role">${esc(who.role)}</span>` : ""}
                <span class="talk-time">${esc(formatWhen(c.createdAt))}</span>
                ${canDelC ? `<button class="ghost tiny" type="button" data-del-comment="${esc(c.id)}" data-post-id="${esc(post.id)}">삭제</button>` : ""}
              </div>
              <p class="talk-body">${richText(c.body)}</p>
            </div>`;
          })
          .join("");
        const geminiStatusHtml =
          post.askGemini && post.geminiStatus === "pending"
            ? `<div class="talk-comment talk-comment-gemini" style="--member:${GEMINI_AUTHOR.color}">
                <div class="talk-meta"><span class="dot" style="background:${GEMINI_AUTHOR.color}"></span><strong>Gemini</strong></div>
                <p class="hint talk-gemini-pending">대답을 준비하고 있어요.</p>
                ${geminiBusy.has(post.id) ? "" : `<button class="primary tiny" type="button" data-gemini-retry="${esc(post.id)}">다시 물어보기</button>`}
              </div>`
            : post.askGemini && post.geminiStatus === "error"
              ? `<div class="talk-comment talk-comment-gemini" style="--member:${GEMINI_AUTHOR.color}">
                  <p class="hint talk-gemini-pending">${esc(post.geminiError || "대답을 받지 못했어요.")}</p>
                  <button class="primary tiny" type="button" data-gemini-retry="${esc(post.id)}">다시 물어보기</button>
                </div>`
              : "";
        const title = post.title ? `<h3 class="talk-title">${esc(post.title)}</h3>` : "";
        const canDelP = canDeletePost(post);
        return `<article class="talk-post" style="--member:${author.color}">
          <header class="talk-meta">
            <span class="dot" style="background:${author.color}"></span>
            <strong>${esc(author.name)}</strong>
            <span class="talk-role">${esc(author.role)}</span>
            <span class="talk-time">${esc(formatWhen(post.createdAt))}</span>
            ${canDelP ? `<button class="ghost tiny" type="button" data-del-post="${esc(post.id)}">삭제</button>` : ""}
          </header>
          ${title}
          ${post.body ? `<p class="talk-body">${richText(post.body)}</p>` : ""}
          ${talkPhotosHtml(post.images)}
          <div class="talk-comments">
            <p class="talk-comments-label">댓글 ${comments.length + (post.askGemini && post.geminiStatus !== "done" ? 1 : 0)}</p>
            ${commentHtml}
            ${geminiStatusHtml}
            ${commentHtml || geminiStatusHtml ? "" : `<p class="hint talk-empty-comments">아직 댓글이 없어요.</p>`}
            <form class="comment-form" data-post-id="${esc(post.id)}" action="#" method="post">
              <span class="comment-author-tag"><span class="dot" style="background:${me.color}"></span>${esc(me.shortName || me.name)}</span>
              <input name="body" required maxlength="500" placeholder="${post.askGemini ? "이어서 물어보세요" : "댓글을 입력하세요"}" />
              <button class="primary" type="submit">달기</button>
            </form>
          </div>
        </article>`;
      })
      .join("");
    if (replaceHtml(feed, html)) hydrateTalkImages(feed);
    if (talkImageFlush) talkImageFlush();
  }

  const TALK_IMAGE_LIMIT = 4;
  const TALK_IMAGE_EDGE = 1600;
  const TALK_IMAGE_MAX_BYTES = 600 * 1024;
  const TALK_GIF_MAX_BYTES = 800 * 1024;
  const talkImageUrls = new Map();

  function talkImageDoc(id) {
    return firebase.firestore().doc(`${window.FAMILY_HUB_DOC || DEFAULT_DOC}/talkImages/${id}`);
  }

  function talkPhotosHtml(images) {
    const list = (Array.isArray(images) ? images : []).filter((img) => img && (img.url || img.id));
    if (!list.length) return "";
    return `<div class="talk-photos">${list
      .map((img) => {
        const attrs = img.url ? `data-talk-url="${esc(img.url)}"` : `data-talk-image="${esc(img.id)}"`;
        const cached = img.id ? talkImageUrls.get(img.id) : "";
        const src = img.url || cached || "";
        return `<button type="button" class="talk-photo-open" ${attrs} aria-label="사진 크게 보기"><img${src ? ` src="${esc(src)}"` : ""} alt="올린 사진" decoding="async" /></button>`;
      })
      .join("")}</div>`;
  }

  const talkImageLoads = new Map();

  function loadTalkImageUrl(id) {
    if (talkImageUrls.has(id)) return Promise.resolve(talkImageUrls.get(id));
    if (talkImageLoads.has(id)) return talkImageLoads.get(id);
    const pending = (async () => {
      const snap = await talkImageDoc(id).get();
      const field = snap.data()?.data;
      if (!field || !field.toUint8Array) throw new Error("image");
      const url = URL.createObjectURL(new Blob([field.toUint8Array()], { type: snap.data().contentType || "image/jpeg" }));
      talkImageUrls.set(id, url);
      return url;
    })().catch((err) => {
      talkImageLoads.delete(id);
      throw err;
    });
    talkImageLoads.set(id, pending);
    return pending;
  }

  let talkImageObserver = null;
  let talkImageScroll = null;
  let talkImageFlush = null;
  const talkImageQueue = [];
  let talkImageBusy = 0;

  function pumpTalkImageQueue() {
    while (talkImageBusy < 2 && talkImageQueue.length) {
      const job = talkImageQueue.shift();
      talkImageBusy += 1;
      loadTalkImageUrl(job.id)
        .then((url) => {
          if (job.img.isConnected) job.img.src = url;
        })
        .catch(() => {
          job.img.alt = "사진을 불러오지 못했어요";
        })
        .finally(() => {
          talkImageBusy -= 1;
          pumpTalkImageQueue();
        });
    }
  }

  function enqueueTalkImage(job) {
    if (talkImageQueue.some((item) => item.id === job.id && item.img === job.img)) return;
    talkImageQueue.push(job);
    pumpTalkImageQueue();
  }

  function hydrateTalkImages(root) {
    if (!root) return;
    if (talkImageObserver) {
      talkImageObserver.disconnect();
      talkImageObserver = null;
    }
    if (talkImageScroll) {
      window.removeEventListener("scroll", talkImageScroll, true);
      talkImageScroll = null;
    }
    const pending = [];
    root.querySelectorAll("[data-talk-image]").forEach((el) => {
      const img = el.tagName === "IMG" ? el : el.querySelector("img");
      const id = el.dataset.talkImage;
      if (!img || !id) return;
      const cached = talkImageUrls.get(id);
      if (cached) {
        img.src = cached;
        return;
      }
      pending.push({ el, img, id });
    });
    if (!pending.length) return;
    if (typeof IntersectionObserver !== "function") {
      pending.forEach(enqueueTalkImage);
      return;
    }
    const groups = new Map();
    pending.forEach((job) => {
      const target = job.el.closest(".talk-post") || job.el;
      if (!groups.has(target)) groups.set(target, []);
      groups.get(target).push(job);
    });
    const flushVisible = () => {
      groups.forEach((jobs, target) => {
        if (!target.isConnected) {
          groups.delete(target);
          return;
        }
        const rect = target.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;
        if (rect.bottom < -600 || rect.top > window.innerHeight + 600) return;
        groups.delete(target);
        try {
          if (talkImageObserver) talkImageObserver.unobserve(target);
        } catch (_) {
          /* already dropped */
        }
        jobs.forEach(enqueueTalkImage);
      });
    };
    if (typeof IntersectionObserver === "function") {
      talkImageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const jobs = groups.get(entry.target);
            if (!jobs) return;
            groups.delete(entry.target);
            talkImageObserver.unobserve(entry.target);
            jobs.forEach(enqueueTalkImage);
          });
        },
        { rootMargin: "600px 0px" }
      );
      groups.forEach((_, target) => talkImageObserver.observe(target));
    }
    talkImageFlush = flushVisible;
    talkImageScroll = () => {
      flushVisible();
      if (groups.size) return;
      window.removeEventListener("scroll", talkImageScroll, true);
      talkImageScroll = null;
      if (talkImageFlush === flushVisible) talkImageFlush = null;
    };
    window.addEventListener("scroll", talkImageScroll, true);
    flushVisible();
    requestAnimationFrame(() => requestAnimationFrame(flushVisible));
    setTimeout(flushVisible, 250);
  }

  async function openTalkPhoto(button) {
    let url = button.dataset.talkUrl || "";
    if (button.dataset.talkImage) {
      try {
        url = await loadTalkImageUrl(button.dataset.talkImage);
      } catch (_) {
        toast("사진을 불러오지 못했어요.");
        return;
      }
      const thumb = button.querySelector("img");
      if (thumb) thumb.src = url;
    }
    if (!url) return;
    const viewer = $("#photo-viewer");
    const photo = $("#photo-viewer-img");
    if (!viewer || !photo) return;
    photo.src = url;
    viewer.dataset.url = url;
    viewer.hidden = false;
  }

  function closeTalkPhoto() {
    const viewer = $("#photo-viewer");
    if (!viewer || viewer.hidden) return;
    viewer.hidden = true;
    viewer.dataset.url = "";
    const photo = $("#photo-viewer-img");
    if (photo) photo.removeAttribute("src");
  }

  async function downloadTalkPhoto() {
    const url = $("#photo-viewer")?.dataset.url;
    if (!url) return;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("download");
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `채소가족-사진.${/gif/i.test(blob.type) ? "gif" : "jpg"}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    } catch (_) {
      toast("사진을 저장하지 못했어요.");
    }
  }

  async function talkGifStill(blob) {
    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d", { alpha: false });
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0);
    if (bitmap.close) bitmap.close();
    return canvasJpeg(canvas, 0.8);
  }

  function canvasJpeg(canvas, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("사진으로 만들지 못했어요."))), "image/jpeg", quality);
    });
  }

  async function compressTalkImage(file) {
    let bitmap;
    try {
      bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch (_) {
      bitmap = await createImageBitmap(file);
    }
    let width = bitmap.width;
    let height = bitmap.height;
    const edge = Math.max(width, height);
    if (edge > TALK_IMAGE_EDGE) {
      const scale = TALK_IMAGE_EDGE / edge;
      width = Math.max(1, Math.round(width * scale));
      height = Math.max(1, Math.round(height * scale));
    }
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { alpha: false });
    let quality = 0.82;
    let blob = null;
    for (let pass = 0; pass < 6; pass++) {
      canvas.width = width;
      canvas.height = height;
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(bitmap, 0, 0, width, height);
      blob = await canvasJpeg(canvas, quality);
      if (blob.size <= TALK_IMAGE_MAX_BYTES) break;
      if (quality > 0.5) quality = Math.round((quality - 0.12) * 100) / 100;
      else {
        width = Math.max(1, Math.round(width * 0.75));
        height = Math.max(1, Math.round(height * 0.75));
        quality = 0.7;
      }
    }
    if (bitmap.close) bitmap.close();
    if (!blob || blob.size > TALK_IMAGE_MAX_BYTES) throw new Error("too big");
    return { blob, width: canvas.width, height: canvas.height, contentType: "image/jpeg" };
  }

  function isTalkGif(file) {
    return file.type === "image/gif" || /\.gif$/i.test(file.name || "");
  }

  function gifScreenSize(bytes) {
    if (!bytes || bytes.length < 10) return null;
    const sig = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5]);
    if (sig !== "GIF87a" && sig !== "GIF89a") return null;
    return { width: bytes[6] | (bytes[7] << 8), height: bytes[8] | (bytes[9] << 8) };
  }

  let talkGifLoader = null;
  function talkGifApi() {
    if (window.FamilyHubGif) return Promise.resolve(window.FamilyHubGif);
    if (!talkGifLoader) {
      const url = new URL("gif-encode.js", document.baseURI).href;
      talkGifLoader = import(url)
        .then(() => window.FamilyHubGif || null)
        .catch(() => null);
    }
    return talkGifLoader;
  }

  async function encodeGifFrames(bytes, plan) {
    const gifApi = await talkGifApi();
    if (!gifApi || typeof ImageDecoder !== "function") throw new Error("gif too big");
    const decoder = new ImageDecoder({ data: bytes, type: "image/gif" });
    try {
      await decoder.tracks.ready;
      let count = decoder.tracks.selectedTrack?.frameCount || 0;
      if (!count && decoder.completed) {
        await decoder.completed;
        count = decoder.tracks.selectedTrack?.frameCount || 0;
      }
      if (!count) throw new Error("gif");
      const stride = Math.max(1, Math.ceil(count / plan.maxFrames));
      const first = await decoder.decode({ frameIndex: 0 });
      const srcW = first.image.displayWidth || first.image.codedWidth;
      const srcH = first.image.displayHeight || first.image.codedHeight;
      const scale = Math.min(1, plan.edge / Math.max(srcW, srcH, 1));
      const width = Math.max(1, Math.round(srcW * scale));
      const height = Math.max(1, Math.round(srcH * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const gif = gifApi.GIFEncoder();
      for (let i = 0; i < count; i += stride) {
        const result = i === 0 ? first : await decoder.decode({ frameIndex: i });
        await new Promise((resolve) => setTimeout(resolve, 0));
        const frame = result.image;
        const durationUs = frame.duration > 0 ? frame.duration : 100000;
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(frame, 0, 0, width, height);
        frame.close();
        const imageData = ctx.getImageData(0, 0, width, height);
        const palette = gifApi.quantize(imageData.data, plan.colors);
        const index = gifApi.applyPalette(imageData.data, palette);
        const delay = Math.max(20, Math.round(durationUs / 1000) * stride);
        gif.writeFrame(index, width, height, { palette, delay, dispose: 1 });
      }
      gif.finish();
      return { blob: new Blob([gif.bytes()], { type: "image/gif" }), width, height };
    } finally {
      if (decoder.close) decoder.close();
    }
  }

  async function shrinkTalkGif(bytes) {
    const plans = [
      { edge: 480, colors: 128, maxFrames: 40 },
      { edge: 360, colors: 64, maxFrames: 24 },
      { edge: 280, colors: 32, maxFrames: 16 },
      { edge: 200, colors: 32, maxFrames: 12 },
    ];
    let last = null;
    for (const plan of plans) {
      last = await encodeGifFrames(bytes, plan);
      if (last.blob.size <= TALK_GIF_MAX_BYTES) {
        return { blob: last.blob, width: last.width, height: last.height, contentType: "image/gif" };
      }
    }
    throw new Error("gif too big");
  }

  async function fitTalkGif(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const screen = gifScreenSize(bytes);
    if (!screen) return compressTalkImage(file);
    if (bytes.length <= TALK_GIF_MAX_BYTES) {
      return {
        blob: new Blob([bytes], { type: "image/gif" }),
        width: screen.width,
        height: screen.height,
        contentType: "image/gif",
      };
    }
    return shrinkTalkGif(bytes);
  }

  async function prepareTalkImage(file) {
    if (isTalkGif(file)) return fitTalkGif(file);
    return compressTalkImage(file);
  }

  function renderTalkPhotoPreview(form) {
    const box = document.getElementById("talk-photo-preview");
    if (!box) return;
    const photos = form?._talkPhotos || [];
    if (!photos.length) {
      box.innerHTML = "";
      return;
    }
    box.innerHTML = photos.map((photo) => `<img src="${esc(photo.previewUrl)}" alt="올릴 사진 미리보기" />`).join("");
  }

  async function queueTalkPhotos(input) {
    const form = input.closest("#post-form");
    if (!form) return;
    const token = (form._talkPhotoToken || 0) + 1;
    form._talkPhotoToken = token;
    form.dataset.compressing = "1";
    const files = [...(input.files || [])].filter(
      (file) => /^image\//.test(file.type) || /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name)
    );
    const chosen = files.slice(0, TALK_IMAGE_LIMIT);
    if (files.length > TALK_IMAGE_LIMIT) toast("사진은 4장까지 올릴 수 있어요.");
    const box = document.getElementById("talk-photo-preview");
    if (box) box.innerHTML = `<p class="hint">사진을 줄이는 중이에요.</p>`;
    const next = [];
    for (const file of chosen) {
      try {
        const compressed = await prepareTalkImage(file);
        compressed.previewUrl = URL.createObjectURL(compressed.blob);
        next.push(compressed);
      } catch (err) {
        toast(
          isTalkGif(file) && /gif too big/i.test(String(err?.message || err))
            ? "GIF가 너무 커요. 더 짧은 걸로 골라 주세요."
            : "한 장을 읽지 못했어요. JPG, PNG, GIF로 골라 주세요."
        );
      }
    }
    if (form._talkPhotoToken !== token) {
      next.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
      return;
    }
    (form._talkPhotos || []).forEach((photo) => {
      if (photo.previewUrl) URL.revokeObjectURL(photo.previewUrl);
    });
    form._talkPhotos = next;
    form.dataset.compressing = "";
    renderTalkPhotoPreview(form);
  }

  async function uploadTalkImages(postId, photos) {
    if (typeof firebase === "undefined" || !firebase.firestore) throw new Error("firestore");
    const images = [];
    try {
      for (const photo of photos) {
        const id = uid();
        const bytes = new Uint8Array(await photo.blob.arrayBuffer());
        await talkImageDoc(id).set({
          postId,
          width: photo.width,
          height: photo.height,
          contentType: photo.contentType || photo.blob.type || "image/jpeg",
          data: firebase.firestore.Blob.fromUint8Array(bytes),
        });
        talkImageUrls.set(id, URL.createObjectURL(photo.blob));
        images.push({ id, width: photo.width, height: photo.height });
      }
      return images;
    } catch (err) {
      await deleteTalkImageFiles(images);
      throw err;
    }
  }

  let firebaseStorageLoader = null;
  function ensureFirebaseStorage() {
    if (typeof firebase !== "undefined" && firebase.storage) return Promise.resolve();
    if (!firebaseStorageLoader) {
      firebaseStorageLoader = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage-compat.js";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("storage"));
        document.head.appendChild(script);
      });
    }
    return firebaseStorageLoader;
  }

  async function deleteTalkImageFiles(images) {
    if (!Array.isArray(images)) return;
    if (images.some((img) => img?.path)) {
      try {
        await ensureFirebaseStorage();
      } catch (_) {
        /* 예전 Storage 파일이 아니면 넘어갑니다. */
      }
    }
    await Promise.all(
      images.map(async (img) => {
        if (img?.id && typeof firebase !== "undefined" && firebase.firestore) {
          const cached = talkImageUrls.get(img.id);
          if (cached) URL.revokeObjectURL(cached);
          talkImageUrls.delete(img.id);
          try {
            await talkImageDoc(img.id).delete();
          } catch (_) {
            /* 이미 없는 사진은 넘어갑니다. */
          }
        }
        if (img?.path && typeof firebase !== "undefined" && firebase.storage) {
          try {
            await firebase.storage().ref(img.path).delete();
          } catch (_) {
            /* 이미 없는 파일은 넘어갑니다. */
          }
        }
      })
    );
  }

  async function talkImageInline(img) {
    let blob;
    const cachedUrl = img.id ? talkImageUrls.get(img.id) : "";
    if (cachedUrl) {
      const res = await fetch(cachedUrl);
      if (res.ok) blob = await res.blob();
    }
    if (!blob && img.url) {
      const res = await fetch(img.url);
      if (!res.ok) throw new Error("image");
      blob = await res.blob();
    } else if (!blob && img.id) {
      const snap = await talkImageDoc(img.id).get();
      const field = snap.data()?.data;
      if (!field || !field.toUint8Array) throw new Error("image");
      blob = new Blob([field.toUint8Array()], { type: snap.data().contentType || "image/jpeg" });
    }
    if (!blob) throw new Error("image");
    if (/gif/i.test(blob.type)) blob = await talkGifStill(blob);
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || "").split(",")[1] || "");
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    if (!data) throw new Error("image");
    return { inlineData: { mimeType: blob.type || "image/jpeg", data } };
  }

  function postForm(askGemini) {
    const me = currentUser() || PEOPLE_MEMBERS[0];
    openModal(`
      <h3>${askGemini ? "AI에게 물어보기" : "글 쓰기"}</h3>
      <form id="post-form" class="stack" action="#" method="post" data-ask-gemini="${askGemini ? "1" : ""}">
        <div class="post-author-pill"><span class="dot" style="background:${me.color}"></span>작성자: ${esc(me.name)} (${esc(me.role)})</div>
        <label>${askGemini ? "질문" : "내용"}
          <textarea name="body" rows="5" maxlength="2000" placeholder="${askGemini ? "예: 이 사진 속 식물이 뭐야?" : "가족에게 전할 말을 적어 주세요."}"></textarea>
        </label>
        <label>사진
          <input name="photos" type="file" accept="image/*" multiple />
        </label>
        <div id="talk-photo-preview" class="talk-photo-preview"></div>
        <p class="hint">사진과 GIF는 올리기 전에 자동으로 줄여요. GIF는 누르면 움직이며 보여요. 한 번에 4장까지.</p>
        ${askGemini ? `<p class="hint">올리면 Gemini가 글과 사진을 보고 댓글로 답해요. 날씨를 물으면 일정에 있는 가족 지역 예보를 참고해요.</p>` : ""}
        <div class="modal-actions">
          <button type="button" id="cancel-modal">취소</button>
          <button class="primary" type="button" id="save-post">${askGemini ? "물어보기" : "올리기"}</button>
        </div>
      </form>
    `);
  }

  async function savePostFromForm(form) {
    if (form.dataset.saving === "1") return;
    if (form.dataset.compressing === "1") return toast("사진을 줄이는 중이에요. 잠시만 기다려 주세요.");
    const fd = new FormData(form);
    let body = String(fd.get("body") || "").trim();
    const photos = Array.isArray(form._talkPhotos) ? form._talkPhotos : [];
    const askGemini = form.dataset.askGemini === "1";
    if (!body && !photos.length) return toast(askGemini ? "질문이나 사진을 넣어 주세요." : "내용이나 사진을 넣어 주세요.");
    if (!body && askGemini) body = "이 사진을 보고 알려 줘.";
    const memberId = state.currentUserId || getPreferredMemberId();
    const button = document.getElementById("save-post");
    form.dataset.saving = "1";
    if (button) button.disabled = true;
    const postId = uid();
    let images = [];
    try {
      if (photos.length) images = await uploadTalkImages(postId, photos);
    } catch (_) {
      form.dataset.saving = "";
      if (button) button.disabled = false;
      toast("사진을 올리지 못했어요. 잠시 후 다시 시도해 주세요.");
      return;
    }
    const post = {
      id: postId,
      memberId,
      title: "",
      body,
      images,
      createdAt: new Date().toISOString(),
      comments: [],
      askGemini,
      geminiStatus: askGemini ? "pending" : "",
    };
    state.posts.push(post);
    save();
    closeModal();
    state.tab = "talk";
    render();
    toast(askGemini ? "질문을 올렸습니다." : "글을 올렸습니다.");
    if (askGemini) replyAsGemini(post.id, "post");
  }

  function saveCommentFromForm(form) {
    const postId = form.dataset.postId;
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    const fd = new FormData(form);
    const body = String(fd.get("body") || "").trim();
    if (!body) return toast("댓글을 입력해 주세요.");
    const memberId = state.currentUserId || getPreferredMemberId();
    post.comments = Array.isArray(post.comments) ? post.comments : [];
    post.comments.push({
      id: uid(),
      memberId,
      body,
      createdAt: new Date().toISOString(),
    });
    save();
    render();
    toast("댓글을 달았습니다.");
    if (post.askGemini) replyAsGemini(post.id, "comment");
  }

  const GEMINI_SYSTEM_INSTRUCTION =
    "너는 채소가족허브 대화방에 댓글로 답하는 Gemini야. 가족은 유재상(아빠), 윤신정(엄마), 유수아(딸), 유수민(아들)이고, 반려동물은 피넛(크레스티드 게코)과 실버(실버 토이푸들)이야. 한국어로 다정하고 짧게 답해. 댓글이니 몇 문단을 넘기지 마. 처음 질문과 이어진 댓글을 모두 읽고, 마지막 가족 말에 답해. 사진이 함께 오면 그 사진을 직접 보고 답해. 사진에 보이지 않는 사실은 만들지 마. 날씨를 물으면 메시지에 적힌 예보만 사용하고, 예보에 없는 수치나 날짜는 만들지 마. 예보가 없으면 아직 이 기기의 예보를 모른다고 말해. 답은 문장을 끝까지 마무리해.";

  const GEMINI_MODEL_CANDIDATES = [
    { model: "gemini-3.5-flash-lite", thinkingLevel: "LOW", maxOutputTokens: 4096, timeoutMs: 22000 },
    { model: "gemini-4-hydrogen", thinkingLevel: "LOW", maxOutputTokens: 8192, timeoutMs: 28000 },
    { model: "gemini-3.8-flash", thinkingLevel: "LOW", maxOutputTokens: 8192, timeoutMs: 28000 },
  ];

  let geminiSdkPromise = null;
  const geminiModels = new Map();
  const geminiBrokenModels = new Set();
  const geminiBusy = new Set();
  const geminiFollowUp = new Set();

  function weatherBriefForGemini() {
    const region = getWeatherRegion();
    const keys = Object.keys(state.weatherByDate || {}).sort();
    if (!keys.length) {
      return `가족 지역: ${region.label}\n저장된 예보가 없습니다. 날씨 수치를 지어내지 마세요.`;
    }
    const lines = keys.slice(0, 7).map((key) => {
      const text = String(state.weatherByDate[key]?.text || "").replace(/\s+/g, " ").trim();
      return `${key}: ${text}`;
    });
    return `가족 지역: ${region.label}\n예보 출처: ${state.weatherMeta.source || "알 수 없음"}\n${lines.join("\n")}`;
  }

  async function ensureWeatherQuick() {
    if (Object.keys(state.weatherByDate || {}).length) return;
    await Promise.race([
      ensureWeather().catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 2500)),
    ]);
  }

  function withTimeout(promise, ms, label = "timeout") {
    let timer;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(label)), ms);
      }),
    ]).finally(() => clearTimeout(timer));
  }

  function geminiErrorMessage(err) {
    const raw = String(err?.message || err || "");
    if (/permission|PERMISSION_DENIED|API has not been used|unregistered|API key not valid/i.test(raw)) {
      return "Firebase에서 Gemini 사용 설정을 확인해 주세요.";
    }
    if (/safety|PROHIBITED|BLOCKLIST|RECITATION/i.test(raw)) {
      return "답변하기 어려운 내용이에요. 질문을 조금 바꿔 물어봐 주세요.";
    }
    if (/429|RESOURCE_EXHAUSTED|quota|rate limit/i.test(raw)) {
      return "지금 AI 요청이 많아 잠시 쉬고 있어요. 1분쯤 뒤 다시 물어봐 주세요.";
    }
    if (/timeout|Deadline|aborted/i.test(raw)) {
      return "응답 시간이 길어져 멈췄어요. 다시 물어보기 버튼을 눌러 주세요.";
    }
    if (/Failed to fetch|NetworkError|network|offline|ERR_INTERNET/i.test(raw)) {
      return "인터넷 연결이 불안정해요. 연결을 확인한 뒤 다시 물어봐 주세요.";
    }
    if (/not found|404/i.test(raw) && /model/i.test(raw)) {
      return "사용 가능한 Gemini 모델을 찾지 못했어요.";
    }
    return "Gemini 대답을 받지 못했어요. 잠시 후 다시 물어봐 주세요.";
  }

  function geminiSdk() {
    if (!geminiSdkPromise) {
      geminiSdkPromise = (async () => {
        const appMod = await import("https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js");
        const aiMod = await import("https://www.gstatic.com/firebasejs/12.11.0/firebase-ai.js");
        const existing = appMod.getApps().find((a) => a.name === "family-hub-ai");
        const firebaseApp = existing || appMod.initializeApp(window.FAMILY_HUB_FIREBASE, "family-hub-ai");
        const ai = aiMod.getAI(firebaseApp, { backend: new aiMod.GoogleAIBackend() });
        return { aiMod, ai };
      })().catch((err) => {
        geminiSdkPromise = null;
        throw err;
      });
    }
    return geminiSdkPromise;
  }

  async function getGeminiModel(spec) {
    if (geminiModels.has(spec.model)) return geminiModels.get(spec.model);
    const { aiMod, ai } = await geminiSdk();
    const level = aiMod.ThinkingLevel?.[spec.thinkingLevel] || spec.thinkingLevel;
    const model = aiMod.getGenerativeModel(ai, {
      model: spec.model,
      systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
      generationConfig: {
        maxOutputTokens: spec.maxOutputTokens,
        thinkingConfig: { thinkingLevel: level },
      },
    });
    geminiModels.set(spec.model, model);
    return model;
  }

  function extractGeminiText(result) {
    const resp = result?.response;
    const blockReason = resp?.promptFeedback?.blockReason;
    if (blockReason) throw new Error(`safety:${blockReason}`);
    let text = "";
    try {
      text = String(resp?.text?.() || "").trim();
    } catch (err) {
      const finishReason = resp?.candidates?.[0]?.finishReason;
      if (/SAFETY|RECITATION|PROHIBITED|BLOCKLIST/i.test(String(finishReason || err?.message || ""))) {
        throw new Error(`safety:${finishReason || "blocked"}`);
      }
      throw err;
    }
    if (text) return text;
    const finishReason = resp?.candidates?.[0]?.finishReason;
    if (/SAFETY|RECITATION|PROHIBITED|BLOCKLIST/i.test(String(finishReason || ""))) {
      throw new Error(`safety:${finishReason}`);
    }
    return "";
  }

  async function generateGeminiText(prompt, images) {
    const parts = [{ text: prompt }];
    for (const img of Array.isArray(images) ? images : []) {
      if (img && (img.url || img.id)) {
        try {
          parts.push(await talkImageInline(img));
        } catch (imgErr) {
          console.warn("[Gemini] image load skipped:", imgErr);
        }
      }
    }
    const payload = parts.length > 1 ? parts : prompt;
    const candidates = GEMINI_MODEL_CANDIDATES.filter((c) => !geminiBrokenModels.has(c.model));
    const list = candidates.length ? candidates : GEMINI_MODEL_CANDIDATES;
    let lastErr = new Error("empty");

    for (let pass = 0; pass < 2; pass++) {
      let hadTransient = false;
      for (const spec of list) {
        try {
          const model = await getGeminiModel(spec);
          const result = await withTimeout(model.generateContent(payload), spec.timeoutMs, "timeout");
          const text = extractGeminiText(result);
          if (text) return text;
          lastErr = new Error("empty");
          hadTransient = true;
        } catch (err) {
          lastErr = err;
          const raw = String(err?.message || err || "");
          console.warn(`[Gemini] ${spec.model} failed:`, raw);
          if (/permission|PERMISSION_DENIED|API has not been used|unregistered|API key not valid|safety:/i.test(raw)) {
            throw err;
          }
          if (/not found|404|INVALID_ARGUMENT/i.test(raw) && /model|thinking/i.test(raw)) {
            geminiBrokenModels.add(spec.model);
            geminiModels.delete(spec.model);
            continue;
          }
          if (/503|500|429|RESOURCE_EXHAUSTED|Deadline|timeout|high demand|empty|Failed to fetch|network/i.test(raw)) {
            hadTransient = true;
          }
        }
      }
      if (!hadTransient || pass === 1) break;
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
    throw lastErr;
  }

  const GEMINI_KID_IDS = new Set(["sua", "sumin"]);

  function geminiAskerId(post) {
    const comments = Array.isArray(post.comments) ? post.comments : [];
    for (let i = comments.length - 1; i >= 0; i--) {
      if (comments[i].memberId !== "gemini") return comments[i].memberId;
    }
    return post.memberId;
  }

  function geminiKidNote(memberId) {
    if (!GEMINI_KID_IDS.has(memberId)) return "";
    return "답변 지시: 초등학생이 이해할 수 있는 말로 답하세요. 대답에 링크, 인터넷 주소, URL은 넣지 마세요. 이 지시 문장은 답변에 쓰지 마세요.";
  }

  function stripGeminiLinks(text) {
    return String(text || "")
      .replace(/\[([^\]]+)\]\((https?:\/\/|www\.)[^)]+\)/gi, "$1")
      .replace(/https?:\/\/\S+/gi, "")
      .replace(/\bwww\.\S+/gi, "")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
  }

  function geminiThreadPrompt(post) {
    const author = memberById(post.memberId);
    const lines = [
      `오늘 날짜: ${ymd(new Date())}`,
      weatherBriefForGemini(),
      "",
      `처음 질문 (${author?.name || "가족"}, ${author?.role || ""}): ${post.body || "(글 없이 사진만)"}`,
      Array.isArray(post.images) && post.images.length ? `첨부 사진: ${post.images.length}장` : "",
    ];
    (post.comments || []).forEach((c) => {
      if (c.memberId === "gemini") lines.push(`Gemini: ${c.body}`);
      else {
        const who = memberById(c.memberId);
        lines.push(`${who?.name || "가족"} (${who?.role || ""}): ${c.body}`);
      }
    });
    lines.push("", "마지막 가족 말에 이어서 댓글로 답해 주세요.");
    const note = geminiKidNote(geminiAskerId(post));
    if (note) lines.push(note);
    return lines.join("\n");
  }

  function scheduleGeminiFollowUps() {
    const now = Date.now();
    state.posts.forEach((post) => {
      if (!post.askGemini || post.geminiStatus === "error") return;
      if (geminiBusy.has(post.id)) return;
      const comments = Array.isArray(post.comments) ? post.comments : [];
      const last = comments[comments.length - 1];
      if (last && last.memberId === "gemini") return;
      const claimAt = Number(post.geminiClaimAt || 0);
      if (post.geminiStatus === "pending" && claimAt && now - claimAt < 45000) return;
      replyAsGemini(post.id);
    });
  }

  async function claimGeminiTurn(postId, reason) {
    const local = state.posts.find((p) => p.id === postId);
    if (!local || !local.askGemini) return false;
    const localComments = Array.isArray(local.comments) ? local.comments : [];
    const lastLocal = localComments[localComments.length - 1];
    if (lastLocal && lastLocal.memberId === "gemini") return false;
    const isUserInitiated = reason === "post" || reason === "comment" || reason === "retry";
    const claim = uid();
    const now = Date.now();
    if (!familyRef || !db) {
      local.geminiClaim = claim;
      local.geminiClaimAt = now;
      return true;
    }
    if (isUserInitiated) {
      await flushSaveNow().catch(() => {});
    }
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const won = await db.runTransaction(async (tx) => {
          const snap = await tx.get(familyRef);
          if (!snap.exists) return true;
          const posts = Array.isArray(snap.data().posts) ? snap.data().posts : [];
          const idx = posts.findIndex((p) => p.id === postId);
          if (idx < 0) return true;
          const remote = posts[idx];
          const remoteComments = Array.isArray(remote.comments) ? remote.comments : [];
          const useLocal = localComments.length >= remoteComments.length;
          const merged = useLocal ? localComments : remoteComments;
          const mergedLast = merged[merged.length - 1];
          if (mergedLast && mergedLast.memberId === "gemini") return false;
          const claimAt = Number(remote.geminiClaimAt || 0);
          const pendingFresh = remote.geminiStatus === "pending" && remote.geminiClaim && now - claimAt < 45000;
          if (reason !== "retry" && pendingFresh && remote.geminiClaim !== local.geminiClaim) return false;
          posts[idx] = {
            ...remote,
            comments: merged,
            askGemini: true,
            geminiStatus: "pending",
            geminiError: "",
            geminiClaim: claim,
            geminiClaimAt: now,
          };
          tx.update(familyRef, { posts });
          return { claim, comments: merged };
        });
        if (!won || won === true) {
          if (!won) return false;
          local.geminiClaim = claim;
          local.geminiClaimAt = now;
          return true;
        }
        if (Array.isArray(won.comments) && won.comments.length > localComments.length) {
          local.comments = won.comments;
        }
        local.geminiClaim = won.claim;
        local.geminiClaimAt = now;
        return true;
      } catch (err) {
        console.warn("[Gemini] claim attempt failed:", err);
        if (attempt === 0) {
          await new Promise((resolve) => setTimeout(resolve, 350));
          continue;
        }
        if (isUserInitiated) {
          local.geminiClaim = claim;
          local.geminiClaimAt = now;
          return true;
        }
        return false;
      }
    }
    return false;
  }

  async function replyAsGemini(postId, reason) {
    if (geminiBusy.has(postId)) {
      if (reason === "comment") geminiFollowUp.add(postId);
      return;
    }
    const post = state.posts.find((p) => p.id === postId);
    if (!post || !post.askGemini) return;
    const last = (post.comments || [])[post.comments.length - 1];
    if (last?.memberId === "gemini") return;
    geminiBusy.add(postId);
    let claimed = false;
    try {
      claimed = await claimGeminiTurn(postId, reason);
      if (!claimed) return;
      const current = state.posts.find((p) => p.id === postId) || post;
      current.geminiStatus = "pending";
      current.geminiError = "";
      render();
      await ensureWeatherQuick();
      const freshForPrompt = state.posts.find((p) => p.id === postId) || post;
      const includedComments = (freshForPrompt.comments || []).length;
      let text = await generateGeminiText(geminiThreadPrompt(freshForPrompt), freshForPrompt.images);
      if (GEMINI_KID_IDS.has(geminiAskerId(freshForPrompt))) {
        text = stripGeminiLinks(text);
        if (!text) throw new Error("empty");
      }
      const fresh = state.posts.find((p) => p.id === postId);
      if (!fresh) return;
      fresh.comments = Array.isArray(fresh.comments) ? fresh.comments : [];
      if (fresh.comments.length > includedComments) geminiFollowUp.add(postId);
      fresh.comments.push({
        id: uid(),
        memberId: "gemini",
        body: text,
        createdAt: new Date().toISOString(),
      });
      fresh.geminiStatus = "done";
      fresh.geminiError = "";
      fresh.geminiClaim = "";
      fresh.geminiClaimAt = 0;
      save();
      render();
    } catch (err) {
      console.warn("[Gemini] reply failed:", err);
      const fresh = state.posts.find((p) => p.id === postId);
      if (fresh && fresh.geminiStatus !== "done") {
        fresh.geminiStatus = "error";
        fresh.geminiError = geminiErrorMessage(err);
        fresh.geminiClaim = "";
        fresh.geminiClaimAt = 0;
        save();
        render();
      }
      if (claimed) toast(geminiErrorMessage(err));
    } finally {
      geminiBusy.delete(postId);
      if (geminiFollowUp.has(postId)) {
        geminiFollowUp.delete(postId);
        replyAsGemini(postId, "comment");
      } else if (state.tab === "talk") {
        renderTalk();
      }
    }
  }

  function petById(id) {
    return PETS.find((p) => p.id === id);
  }

  function petDayCount(dateStr) {
    if (!dateStr) return null;
    const diff = Math.round((startOfDay(new Date()) - parseYmd(dateStr)) / 86400000);
    return diff >= 0 ? diff + 1 : diff;
  }

  function petDayLabel(dateStr) {
    const n = petDayCount(dateStr);
    if (n == null) return "날짜 미입력";
    return n > 0 ? `D+${n}` : `D${n}`;
  }

  function formatPetDate(dateStr) {
    if (!dateStr) return "미입력";
    const d = parseYmd(dateStr);
    return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`;
  }

  function formatPetWeight(pet, value) {
    const digits = pet.unit === "kg" ? 2 : 1;
    return `${Number(value.toFixed(digits))}${pet.unit}`;
  }

  function daysUntilNextBirthday(dateStr) {
    if (!dateStr) return null;
    const birth = parseYmd(dateStr);
    const today = startOfDay(new Date());
    const onYear = (y) => {
      const d = new Date(y, birth.getMonth(), birth.getDate());
      return d.getMonth() === birth.getMonth() ? d : new Date(y, birth.getMonth() + 1, 0);
    };
    let next = onYear(today.getFullYear());
    if (next < today) next = onYear(today.getFullYear() + 1);
    return Math.round((next - today) / 86400000);
  }

  function nextBirthdayLabel(dateStr) {
    const n = daysUntilNextBirthday(dateStr);
    if (n == null) return "날짜 미입력";
    return n === 0 ? "오늘 생일! 🎂" : `D-${n}`;
  }

  function charImg(v) {
    if (!v) return "";
    if (state.charLook === "classic" || !v.imgStyled) return v.img;
    return v.imgStyled;
  }

  function renderIntro() {
    const root = $("#intro-root");
    if (!root) return;
    const card = (id, name, meta) => {
      const v = VEGGIES[id];
      return `
        <button type="button" class="intro-card" data-intro-card="${id}" style="--tone:${v.tone};--tone-bg:${v.bg}">
          <span class="intro-char"><img src="${charImg(v)}" alt="" loading="lazy" /></span>
          <span class="intro-body">
            <span class="intro-badge">${esc(v.badge)}</span>
            <span class="intro-name">${esc(name)} <small>${esc(v.veg)}</small></span>
            <span class="intro-desc">${esc(v.desc).replace("\n", "<br />")}</span>
            ${meta ? `<span class="intro-meta">${meta}</span>` : ""}
          </span>
          <span class="intro-arrow" aria-hidden="true">→</span>
        </button>`;
    };
    const people = PEOPLE_MEMBERS.map((m) => {
      const info = state.profiles[m.id];
      return card(m.id, m.shortName, info.birthDate ? `🎂 다음 생일 ${nextBirthdayLabel(info.birthDate)}` : "");
    }).join("");
    const pets = PETS.map((p) => {
      const info = state.pets[p.id];
      const latest = info.weights[info.weights.length - 1];
      const bits = [];
      if (info.adoptDate) bits.push(`🏡 함께한 지 ${petDayLabel(info.adoptDate)}일`);
      if (latest) bits.push(`⚖️ ${formatPetWeight(p, latest.value)}`);
      return card(p.id, p.name, bits.join(" · "));
    }).join("");
    replaceHtml(root, people + pets);
  }

  function introProfileHead(id, title, sub) {
    const v = VEGGIES[id];
    return `<div class="profile-head" style="--tone:${v.tone};--tone-bg:${v.bg}">
        <span class="intro-char profile-char"><img src="${charImg(v)}" alt="" /></span>
        <div>
          <span class="intro-badge">${esc(v.badge)}</span>
          <h3 class="profile-name">${esc(title)}</h3>
          <p class="profile-sub">${esc(sub)}</p>
          <p class="profile-desc">${esc(v.desc).replace("\n", " ")}</p>
        </div>
      </div>`;
  }

  function openPersonProfile(memberId) {
    const m = PEOPLE_MEMBERS.find((x) => x.id === memberId);
    if (!m) return;
    const info = state.profiles[m.id];
    openModal(`
      <div class="profile-modal">
        ${introProfileHead(m.id, m.name, `${VEGGIES[m.id].veg} · ${m.role}`)}
        <dl class="pet-facts">
          <div><dt>생일</dt><dd>${formatPetDate(info.birthDate)}</dd></div>
          <div><dt>별명</dt><dd>${info.nickname ? esc(info.nickname) : "미입력"}</dd></div>
          <div class="pet-fact-wide"><dt>취미</dt><dd>${info.hobby ? esc(info.hobby) : "미입력"}</dd></div>
          <div><dt>태어난 지</dt><dd class="pet-dday">${petDayLabel(info.birthDate)}${info.birthDate ? "일" : ""}</dd></div>
          <div><dt>다음 생일</dt><dd class="pet-dday">${nextBirthdayLabel(info.birthDate)}</dd></div>
        </dl>
        <p class="hint">생일·별명·취미는 설정 &gt; 가족소개에서 바꿀 수 있어요.</p>
        <div class="modal-actions">
          <button type="button" id="cancel-modal">닫기</button>
        </div>
      </div>
    `);
  }

  function petWeightChartSvg(pet, weights) {
    if (!weights.length) return `<p class="hint pet-chart-empty">아직 체중 기록이 없어요. 아래에서 첫 기록을 남겨 보세요.</p>`;
    const W = 320;
    const H = 180;
    const pad = { l: 44, r: 14, t: 14, b: 28 };
    const times = weights.map((w) => parseYmd(w.date).getTime());
    const values = weights.map((w) => w.value);
    const tMin = Math.min(...times);
    const tMax = Math.max(...times);
    let vMin = Math.min(...values);
    let vMax = Math.max(...values);
    const span = vMax - vMin || Math.max(vMax * 0.1, 0.1);
    vMin -= span * 0.15;
    vMax += span * 0.15;
    const x = (t) => (tMax === tMin ? (pad.l + W - pad.r) / 2 : pad.l + ((t - tMin) / (tMax - tMin)) * (W - pad.l - pad.r));
    const y = (v) => pad.t + (1 - (v - vMin) / (vMax - vMin)) * (H - pad.t - pad.b);
    const pts = weights.map((w, i) => [x(times[i]), y(w.value)]);
    const line = pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
    const dots = pts
      .map(
        ([px, py], i) =>
          `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4"><title>${formatPetDate(weights[i].date)} · ${formatPetWeight(pet, weights[i].value)}</title></circle>`
      )
      .join("");
    const yTicks = [vMax, (vMax + vMin) / 2, vMin]
      .map((v) => `<text x="${pad.l - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${formatPetWeight(pet, v)}</text>
        <line x1="${pad.l}" x2="${W - pad.r}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="pet-chart-grid" />`)
      .join("");
    const first = weights[0].date;
    const last = weights[weights.length - 1].date;
    const xLabels =
      first === last
        ? `<text x="${(W / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle">${formatPetDate(first)}</text>`
        : `<text x="${pad.l}" y="${H - 8}" text-anchor="start">${formatPetDate(first)}</text>
           <text x="${W - pad.r}" y="${H - 8}" text-anchor="end">${formatPetDate(last)}</text>`;
    return `<svg class="pet-chart" viewBox="0 0 ${W} ${H}" style="--pet:${pet.color}" role="img" aria-label="${esc(pet.name)} 체중 그래프">
      ${yTicks}
      ${pts.length > 1 ? `<polyline points="${line}" />` : ""}
      ${dots}
      ${xLabels}
    </svg>`;
  }

  function openPetWeightModal(petId) {
    const pet = petById(petId);
    if (!pet) return;
    const info = state.pets[pet.id];
    const canEdit = canEditPetWeight();
    const rows = [...info.weights]
      .reverse()
      .map(
        (w) => `<li class="pet-weight-row">
          <span>${formatPetDate(w.date)}</span>
          <strong>${formatPetWeight(pet, w.value)}</strong>
          ${canEdit ? `<button type="button" class="danger tiny" data-del-weight="${pet.id}|${w.date}">삭제</button>` : ""}
        </li>`
      )
      .join("");
    openModal(`
      <div class="pet-weight-modal profile-modal" data-pet-modal="${pet.id}">
        ${introProfileHead(pet.id, pet.name, info.breed)}
        <dl class="pet-facts">
          <div><dt>생일</dt><dd>${formatPetDate(info.birthDate)}</dd></div>
          <div><dt>태어난 지</dt><dd class="pet-dday">${petDayLabel(info.birthDate)}${info.birthDate ? "일" : ""}</dd></div>
          <div><dt>우리 집에 온 날</dt><dd>${formatPetDate(info.adoptDate)}</dd></div>
          <div><dt>우리 집에 온 지</dt><dd class="pet-dday">${petDayLabel(info.adoptDate)}${info.adoptDate ? "일" : ""}</dd></div>
        </dl>
        <h4 class="profile-section-title">${pet.emoji} 체중 관리</h4>
        ${petWeightChartSvg(pet, info.weights)}
        ${
          canEdit
            ? `<form id="pet-weight-form" class="pet-weight-form" action="#" method="post">
                <input type="hidden" name="petId" value="${pet.id}" />
                <label>날짜 <input type="date" name="date" required value="${ymd(new Date())}" /></label>
                <label>체중 (${pet.unit})
                  <input type="number" name="value" required min="0" step="${pet.step}" inputmode="decimal" placeholder="${pet.unit === "kg" ? "예: 3.25" : "예: 45.5"}" />
                </label>
                <button class="primary" type="button" id="save-pet-weight">기록</button>
              </form>
              <p class="hint">같은 날짜로 다시 기록하면 그 날 체중이 바뀝니다.</p>`
            : ""
        }
        ${rows ? `<ol class="pet-weight-list">${rows}</ol>` : ""}
        <div class="modal-actions">
          <button type="button" id="cancel-modal">닫기</button>
        </div>
      </div>
    `);
  }

  function savePetWeightFromForm(form) {
    if (!canEditPetWeight()) return toast("체중 기록은 아빠·엄마만 관리할 수 있어요.");
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const pet = petById(fd.get("petId"));
    const value = Number(fd.get("value"));
    const date = String(fd.get("date") || "");
    if (!pet || !date || !Number.isFinite(value) || value <= 0) return toast("날짜와 체중을 확인해 주세요.");
    const info = state.pets[pet.id];
    info.weights = info.weights.filter((w) => w.date !== date);
    info.weights.push({ date, value });
    info.weights.sort((a, b) => a.date.localeCompare(b.date));
    save();
    toast(`${pet.name} ${formatPetWeight(pet, value)} 기록했어요.`);
    openPetWeightModal(pet.id);
    if (state.tab === "intro") renderIntro();
  }

  function deletePetWeight(key) {
    if (!canEditPetWeight()) return toast("체중 기록은 아빠·엄마만 관리할 수 있어요.");
    const [petId, date] = String(key).split("|");
    const pet = petById(petId);
    if (!pet) return;
    if (!window.confirm(`${formatPetDate(date)} 체중 기록을 삭제할까요?`)) return;
    state.pets[pet.id].weights = state.pets[pet.id].weights.filter((w) => w.date !== date);
    save();
    openPetWeightModal(pet.id);
    if (state.tab === "intro") renderIntro();
  }

  function renderIntroSettingsForm() {
    const form = $("#intro-settings-form");
    if (!form) return;
    const people = PEOPLE_MEMBERS.map((m) => {
      const info = state.profiles[m.id];
      return `<fieldset class="pet-settings-row" data-person-settings="${m.id}">
          <legend>${PERSON_EMOJI[m.role] || "🙂"} ${esc(m.shortName)}</legend>
          <label>생일 <input type="date" name="birthDate" value="${info.birthDate}" /></label>
          <label>별명 <input name="nickname" maxlength="30" value="${esc(info.nickname)}" /></label>
          <label>취미 <input name="hobby" maxlength="60" value="${esc(info.hobby)}" /></label>
        </fieldset>`;
    }).join("");
    const styledOn = state.charLook !== "classic";
    const look = `<fieldset class="pet-settings-row">
          <legend>캐릭터 그림</legend>
          <label><input type="radio" name="charLook" value="styled" ${styledOn ? "checked" : ""} /> 안경·진한 실버</label>
          <label><input type="radio" name="charLook" value="classic" ${styledOn ? "" : "checked"} /> 원래 그림</label>
          <p class="hint">땅콩·고구마 안경과 실버푸들 색입니다. 가족소개와 홈 화면에 같이 적용되고, 원래 그림으로 언제든 되돌릴 수 있어요.</p>
        </fieldset>`;
    form.innerHTML =
      look +
      people +
      PETS.map((p) => {
        const info = state.pets[p.id];
        return `<fieldset class="pet-settings-row" data-pet-settings="${p.id}">
          <legend>${p.emoji} ${esc(p.name)}</legend>
          <label>품종 <input name="breed" maxlength="30" value="${esc(info.breed)}" /></label>
          <label>생일 <input type="date" name="birthDate" value="${info.birthDate}" /></label>
          <label>우리 집에 온 날 <input type="date" name="adoptDate" value="${info.adoptDate}" /></label>
        </fieldset>`;
      }).join("") + `<button class="primary" type="button" id="save-intro">가족 정보 저장</button>`;
  }

  function saveIntroSettings() {
    document.querySelectorAll("[data-person-settings]").forEach((row) => {
      const info = state.profiles[row.dataset.personSettings];
      if (!info) return;
      info.birthDate = row.querySelector('[name="birthDate"]')?.value || "";
      info.nickname = String(row.querySelector('[name="nickname"]')?.value || "").trim().slice(0, 30);
      info.hobby = String(row.querySelector('[name="hobby"]')?.value || "").trim().slice(0, 60);
    });
    document.querySelectorAll("[data-pet-settings]").forEach((row) => {
      const pet = petById(row.dataset.petSettings);
      if (!pet) return;
      const info = state.pets[pet.id];
      info.breed = String(row.querySelector('[name="breed"]')?.value || "").trim() || pet.defaultBreed;
      info.birthDate = row.querySelector('[name="birthDate"]')?.value || "";
      info.adoptDate = row.querySelector('[name="adoptDate"]')?.value || "";
    });
    save();
    toast("가족 정보를 저장했어요.");
  }

  function renderSettings() {
    renderIntroSettingsForm();
    const rows = state.categories
      .map(
        (c) => `<div class="cat-edit-row" data-cat-id="${esc(c.id)}">
          <input class="cat-emoji" name="emoji" value="${esc(c.emoji)}" maxlength="4" aria-label="이모지" />
          <input class="cat-name" name="name" value="${esc(c.name)}" maxlength="20" required aria-label="항목 이름" />
          <input class="cat-rate" type="number" name="rate" min="0" step="50" value="${state.rates[c.id] || 0}" aria-label="금액" />
          <span class="cat-won">원</span>
          <button class="danger tiny" type="button" data-del-cat="${esc(c.id)}">삭제</button>
        </div>`
      )
      .join("");
    const region = getWeatherRegion();
    const keyVal = getWeatherServiceKey();
    $("#weather-form").innerHTML = `
      <label>지역
        <select id="weather-region">
          ${WEATHER_REGIONS.map((r) => `<option value="${r.id}" ${r.id === region.id ? "selected" : ""}>${r.label}</option>`).join("")}
        </select>
      </label>
      <label>기상청 API 키 (선택)
        <input id="weather-service-key" type="password" autocomplete="off" placeholder="공공데이터포털 Decoding 키" value="${esc(keyVal)}" />
      </label>
      <p class="hint">키가 있으면 기상청 단기예보를 쓰고, 없거나 실패하면 대체 예보를 표시합니다. <a href="https://www.data.go.kr/data/15084084/openapi.do" target="_blank" rel="noopener">키 발급 안내</a></p>
      <p class="hint">${state.weatherMeta.source ? `현재: ${esc(state.weatherMeta.source)}` : "아직 날씨를 불러오지 않았어요."}</p>
      <button class="primary" type="button" id="save-weather">날씨 설정 저장</button>
      <button type="button" id="refresh-weather">지금 새로고침</button>`;
    $("#rates-form").innerHTML = `
      <div class="todo-rate-box">
        <label>할 일 1개 완료 시 용돈
          <input type="number" id="todo-rate-input" name="todoRate" min="0" step="50" value="${state.todoRate || 0}" />
        </label>
        <p class="hint">할 일을 완료하면 체크한 날짜가 속한 기간(유수아: 월 단위, 유수민: 주 단위 월~일)의 용돈에 개수 × 이 금액이 더해집니다.</p>
      </div>
      <div class="cat-edit-head"><span>이모지</span><span>항목 이름</span><span>금액</span><span></span></div>
      ${rows || `<p class="hint">항목이 없습니다. 아래에서 추가해 주세요.</p>`}
      <div class="cat-edit-actions">
        <button type="button" id="add-category">항목 추가</button>
        <button class="primary" type="button" id="save-rates">항목·금액 저장</button>
      </div>`;
    const mealFields = MEAL_SLOTS.map((slot) => {
      if (slot.id === "lunch") {
        return `<label>${slot.emoji} ${slot.label}
          <textarea name="${slot.id}" rows="2" maxlength="200" placeholder="비우면 신서초 급식을 사용합니다"></textarea>
        </label>`;
      }
      return `<label>${slot.emoji} ${slot.label}
        <input name="${slot.id}" maxlength="40" placeholder="${slot.label} 메뉴" />
      </label>`;
    }).join("");
    const mealForm = document.getElementById("meal-form");
    if (mealForm) {
      const cfg = getSchoolMealConfig();
      mealForm.innerHTML = `
        <p class="hint">점심은 <strong>${esc(cfg.name)}</strong> 나이스 급식 API를 기본으로 불러옵니다. 직접 입력하면 그 값이 우선합니다.${
          cfg.key ? "" : " (현재 인증키 없음: 날짜별로 불러오도록 처리해 두었어요.)"
        }</p>
        <label>날짜
          <input type="date" name="date" required />
        </label>
        ${mealFields}
        <p class="hint" id="meal-school-hint"></p>
        <div class="meal-edit-actions">
          <button class="primary" type="button" id="save-meals">식단 저장</button>
          <button type="button" id="refresh-school-lunch">급식 다시 불러오기</button>
        </div>`;
      fillMealForm(state.selected);
    }
    updateCloudStatus();
    if (window.FamilyHubGcal) window.FamilyHubGcal.mount(document.getElementById("gcal-settings-root"));
  }

  function readTodoRateFromForm(form) {
    const raw = form?.querySelector('[name="todoRate"]')?.value;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? n : state.todoRate || 0;
  }

  function collectCategoriesFromForm(form) {
    const rows = [...form.querySelectorAll(".cat-edit-row")];
    const nextCats = [];
    const nextRates = {};
    for (const row of rows) {
      const id = row.dataset.catId || uid();
      const emoji = String(row.querySelector('[name="emoji"]')?.value || "⭐").trim() || "⭐";
      const name = String(row.querySelector('[name="name"]')?.value || "").trim();
      if (!name) {
        toast("항목 이름을 모두 입력해 주세요.");
        return null;
      }
      const rate = Number(row.querySelector('[name="rate"]')?.value || 0);
      nextCats.push({ id, emoji, name });
      nextRates[id] = Number.isFinite(rate) && rate >= 0 ? rate : 0;
    }
    if (!nextCats.length) {
      toast("최소 1개 항목이 필요해요.");
      return null;
    }
    return { categories: nextCats, rates: nextRates, todoRate: readTodoRateFromForm(form) };
  }

  function saveCategoriesFromForm(form) {
    const collected = collectCategoriesFromForm(form);
    if (!collected) return;
    state.categories = collected.categories;
    state.rates = collected.rates;
    state.todoRate = collected.todoRate;
    save();
    toast("도장 항목을 저장했습니다.");
    render();
  }

  function shuffleArray(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function quizStageIndex(answeredCount) {
    return Math.min(Math.floor(Math.max(0, answeredCount) / QUIZ_STAGE_LIMIT), QUIZ_STAGE_SECONDS.length - 1);
  }

  function quizSecondsForRound(answeredCount) {
    return QUIZ_STAGE_SECONDS[quizStageIndex(answeredCount)];
  }

  function quizStageNumber(answeredCount) {
    return quizStageIndex(answeredCount) + 1;
  }

  function didQuizStageUp(answeredCountAfter) {
    if (answeredCountAfter <= 0) return false;
    return quizStageIndex(answeredCountAfter) > quizStageIndex(answeredCountAfter - 1);
  }

  function quizStageUpHtml(stageUp) {
    if (!stageUp) return "";
    return `
      <div class="poke-card quiz-stage-up">
        <p class="quiz-stage-up-kicker">LEVEL UP</p>
        <p class="quiz-stage-up-num">${stageUp.stage}단계</p>
        <p class="quiz-stage-up-detail">${stageUp.label ? `${esc(stageUp.label)}<br/>` : ""}제한시간 <strong>${stageUp.seconds}초</strong>${
          stageUp.points ? ` · 문제당 <strong>${stageUp.points}점</strong>` : ""
        }</p>
        <p class="hint">조금만 더 집중해 보세요!</p>
      </div>`;
  }

  function quizRulesHintHtml() {
    return `정답 <strong>${QUIZ_POINTS}점</strong> · <strong>${QUIZ_MAX_WRONG}회</strong> 틀리면 탈락<br/>1단계 5초(10문제) → 2단계 4초 → 3단계 3초 → 4단계 2초 → 5단계 1초(제한 없음)`;
  }

  function timesStageIndex(answeredCount) {
    let remaining = Math.max(0, answeredCount);
    for (let i = 0; i < TIMES_STAGES.length; i++) {
      const count = TIMES_STAGES[i].count;
      if (!Number.isFinite(count) || remaining < count) return i;
      remaining -= count;
    }
    return TIMES_STAGES.length - 1;
  }

  function timesStageConfig(answeredCount) {
    return TIMES_STAGES[timesStageIndex(answeredCount)];
  }

  function timesSecondsForRound(answeredCount) {
    return timesStageConfig(answeredCount).seconds;
  }

  function timesPointsForRound(answeredCount) {
    return timesStageConfig(answeredCount).points;
  }

  function timesStageNumber(answeredCount) {
    return timesStageIndex(answeredCount) + 1;
  }

  function didTimesStageUp(answeredCountAfter) {
    if (answeredCountAfter <= 0) return false;
    return timesStageIndex(answeredCountAfter) > timesStageIndex(answeredCountAfter - 1);
  }

  function timesRulesHintHtml() {
    return `1회 틀리면 탈락<br/>1단계 5초 · 0·1·2·3·5단 5문제 5점 → 2단계 4·6·8단 추가 10문제 6점 → 3단계 0~9단 10문제 7점 → 4단계 4초 10문제 9점 → 5단계 3초 · 실패할 때까지 10점`;
  }

  async function fetchPokeNameKo(id) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
    if (!res.ok) throw new Error(`species ${id}`);
    const species = await res.json();
    const ko = (species.names || []).find((n) => n.language?.name === "ko");
    return { id, nameKo: ko?.name || species.name };
  }

  async function ensurePokeNamePool() {
    if (state.pokeNamePool.length >= POKE_MAX_ID) return;
    if (state.pokeNamePoolLoading) {
      while (state.pokeNamePoolLoading) await new Promise((r) => setTimeout(r, 80));
      return;
    }
    state.pokeNamePoolLoading = true;
    try {
      const pool = [];
      const batchSize = 25;
      for (let start = 1; start <= POKE_MAX_ID; start += batchSize) {
        const end = Math.min(start + batchSize - 1, POKE_MAX_ID);
        const batch = await Promise.all(
          Array.from({ length: end - start + 1 }, (_, i) => fetchPokeNameKo(start + i))
        );
        pool.push(...batch);
      }
      state.pokeNamePool = pool;
    } catch (_) {
      /* pool partial ok */
    } finally {
      state.pokeNamePoolLoading = false;
    }
  }

  function pokeNameSimilarity(nameA, nameB, idA, idB) {
    let score = 0;
    if (!nameA || !nameB) return score;
    if (nameA[0] === nameB[0]) score += 5;
    if (Math.abs(nameA.length - nameB.length) <= 1) score += 3;
    if (nameA.slice(-1) === nameB.slice(-1)) score += 2;
    if (Math.abs(idA - idB) <= 3) score += 3;
    else if (Math.abs(idA - idB) <= 12) score += 1;
    for (let i = 0; i < nameA.length - 1; i++) {
      const chunk = nameA.slice(i, i + 2);
      if (chunk.length === 2 && nameB.includes(chunk)) score += 1;
    }
    return score + Math.random() * 0.3;
  }

  function buildPokeChoices(correctId) {
    const correct = state.pokeNamePool.find((p) => p.id === correctId);
    if (!correct) return [];
    const others = state.pokeNamePool.filter((p) => p.id !== correctId);
    const ranked = others
      .map((p) => ({ ...p, score: pokeNameSimilarity(correct.nameKo, p.nameKo, correctId, p.id) }))
      .sort((a, b) => b.score - a.score);
    const wrong = [];
    const used = new Set([correctId]);
    for (const p of ranked) {
      if (wrong.length >= 3) break;
      if (!used.has(p.id)) {
        wrong.push(p);
        used.add(p.id);
      }
    }
    let guard = 0;
    while (wrong.length < 3 && guard++ < 50) {
      const pick = others[Math.floor(Math.random() * others.length)];
      if (pick && !used.has(pick.id)) {
        wrong.push(pick);
        used.add(pick.id);
      }
    }
    return shuffleArray([correct, ...wrong.slice(0, 3)]);
  }

  function addPokeRankEntry(entry) {
    state.pokeRank.push({
      name: String(entry?.name || "").trim(),
      score: Number(entry?.score) || 0,
      rounds: Number(entry?.rounds) || 0,
      reason: String(entry?.reason || ""),
      at: String(entry?.at || new Date().toISOString()),
    });
    if (state.pokeRank.length > 100) state.pokeRank = state.pokeRank.slice(-100);
    persistLocalRanks();
    save();
  }

  function getPokeRankBoard(limit = QUIZ_RANK_TOP) {
    const sorted = [...state.pokeRank].sort(
      (a, b) => b.score - a.score || String(b.at || "").localeCompare(String(a.at || ""))
    );
    return limit ? sorted.slice(0, limit) : sorted;
  }

  function pokeRankMedal(rank) {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return rank;
  }

  function schedulePokeAdvance() {
    clearPokeAdvance();
    const g = state.pokeGame;
    const s = state.pokeSession;
    const isCorrect = g.pickedId === g.id;
    let delay = QUIZ_WRONG_DELAY_MS;
    if (s.wrongCount >= QUIZ_MAX_WRONG) delay = QUIZ_FAIL_DELAY_MS;
    else if (isCorrect) delay = QUIZ_CORRECT_DELAY_MS;
    pokeAdvanceTimeout = setTimeout(() => {
      pokeAdvanceTimeout = null;
      if (s.phase !== "playing" || !g.answered) return;
      if (s.wrongCount >= QUIZ_MAX_WRONG) endPokeSession();
      else if (isCorrect && didQuizStageUp(s.round)) showPokeStageUp();
      else loadRandomPokemon();
    }, delay);
  }

  function showPokeStageUp() {
    const g = state.pokeGame;
    const s = state.pokeSession;
    clearPokeTimer();
    clearPokeAdvance();
    g.stageUp = {
      stage: quizStageNumber(s.round),
      seconds: quizSecondsForRound(s.round),
    };
    g.id = null;
    g.loading = false;
    g.error = "";
    renderPokeGame();
    toast(`${g.stageUp.stage}단계! 제한시간 ${g.stageUp.seconds}초`);
    pokeAdvanceTimeout = setTimeout(() => {
      pokeAdvanceTimeout = null;
      if (s.phase !== "playing") return;
      g.stageUp = null;
      loadRandomPokemon();
    }, QUIZ_STAGE_UP_MS);
  }

  function clearPokeAdvance() {
    if (pokeAdvanceTimeout != null) {
      clearTimeout(pokeAdvanceTimeout);
      pokeAdvanceTimeout = null;
    }
  }

  function clearPokeTimer() {
    if (pokeTimerId != null) {
      clearInterval(pokeTimerId);
      pokeTimerId = null;
    }
  }

  function refreshPokeCountdownDom() {
    const el = document.getElementById("poke-countdown");
    if (!el) return;
    const g = state.pokeGame;
    el.textContent = `${g.countdown}초`;
    el.classList.toggle("is-warn", g.countdown <= 2);
  }

  function startPokeTimer() {
    clearPokeTimer();
    const g = state.pokeGame;
    const s = state.pokeSession;
    g.countdown = quizSecondsForRound(s.round);
    refreshPokeCountdownDom();
    pokeTimerId = setInterval(() => {
      if (s.phase !== "playing" || g.answered || !g.id) {
        clearPokeTimer();
        return;
      }
      g.countdown -= 1;
      if (g.countdown <= 0) {
        clearPokeTimer();
        handlePokeTimeout();
        return;
      }
      refreshPokeCountdownDom();
    }, 1000);
  }

  function resolvePokeAnswer(isCorrect, pickedId) {
    const g = state.pokeGame;
    const s = state.pokeSession;
    if (s.phase !== "playing" || !g.id || g.answered) return;
    clearPokeTimer();
    g.answered = true;
    g.pickedId = pickedId;
    g.revealed = true;
    s.round += 1;
    g.feedback = isCorrect ? "correct" : "wrong";
    if (isCorrect) {
      s.score += QUIZ_POINTS;
      g.message = `정답! +${QUIZ_POINTS}점 🎉`;
      toast(`정답! ${g.nameKo}`);
    } else {
      s.wrongCount += 1;
      if (pickedId == null) {
        g.message = "시간 초과! ⏰";
      } else {
        const picked = g.choices.find((c) => c.id === pickedId);
        g.message = picked ? `"${picked.nameKo}"(은)는 틀렸어요!` : "틀렸어요!";
      }
      if (s.wrongCount >= QUIZ_MAX_WRONG) {
        g.message = "틀려서 탈락! 💥";
        s.endReason = "fail";
      }
      toast(`정답은 ${g.nameKo}입니다.`);
    }
    renderPokeGame();
    schedulePokeAdvance();
  }

  function handlePokeTimeout() {
    resolvePokeAnswer(false, null);
  }

  function pokeRankListHtml() {
    const board = getPokeRankBoard();
    if (!board.length) return `<li class="poke-rank-empty">아직 기록이 없어요.</li>`;
    return board
      .map(
        (e, i) => `<li class="poke-rank-row rank-${i + 1}">
          <span class="poke-rank-num">${pokeRankMedal(i + 1)}</span>
          <span class="poke-rank-name">${esc(e.name)}</span>
          <span class="poke-rank-score">${e.score}점</span>
        </li>`
      )
      .join("");
  }

  function openPokeRankModal() {
    openModal(`
      <div class="poke-rank-modal">
        <h3 class="poke-setup-title">Rank TOP ${QUIZ_RANK_TOP}</h3>
        <p class="hint">가족 공유 순위입니다. 점수가 높은 순으로 보여요.</p>
        <ol class="poke-rank-list">${pokeRankListHtml()}</ol>
        <div class="modal-actions">
          <button type="button" id="cancel-modal">닫기</button>
        </div>
      </div>
    `);
  }

  function renderPokeSetupHtml() {
    const s = state.pokeSession;
    const opts = POKE_PLAYER_OPTIONS.map(
      (p) =>
        `<label class="check-row poke-player-opt">
          <input type="radio" name="playerId" value="${p.id}" ${p.id === s.playerId ? "checked" : ""} />
          <span>${esc(p.name)}</span>
        </label>`
    ).join("");
    return `
      <div class="poke-card poke-setup">
        <h3 class="poke-setup-title">참가자 선택</h3>
        <form id="poke-setup-form" class="stack" action="#" method="post">
          <div class="poke-player-list">${opts}</div>
          <label id="poke-other-wrap" class="poke-other-wrap" style="${s.playerId === "other" ? "" : "display:none"}">
            이름
            <input name="customName" maxlength="12" placeholder="이름을 입력하세요" />
          </label>
          <p class="hint">${quizRulesHintHtml()}</p>
          <div class="poke-actions">
            <button class="primary" type="button" id="poke-start-session">게임 시작</button>
            <button class="primary poke-open-rank-btn" type="button">순위 보기</button>
          </div>
        </form>
      </div>`;
  }

  function renderPokeRankHtml() {
    const s = state.pokeSession;
    return `
      <div class="poke-card poke-rank-card">
        <h3 class="poke-setup-title">게임 종료</h3>
        <p class="poke-last-result"><strong>${esc(s.playerName)}</strong> · ${s.score}점 · ${s.round}문제</p>
        <p class="hint">틀려서 게임이 끝났어요.</p>
        <h4 class="poke-rank-heading">Rank TOP ${QUIZ_RANK_TOP}</h4>
        <ol class="poke-rank-list">${pokeRankListHtml()}</ol>
        <div class="poke-actions">
          <button class="primary" type="button" id="poke-play-again">다시 하기</button>
          <button class="primary poke-open-rank-btn" type="button">순위 보기</button>
        </div>
      </div>`;
  }

  function renderPokeGame() {
    const root = $("#poke-game-root");
    if (!root) return;
    const s = state.pokeSession;
    if (s.phase === "setup") {
      root.innerHTML = renderPokeSetupHtml();
      return;
    }
    if (s.phase === "ended") {
      root.innerHTML = renderPokeRankHtml();
      return;
    }
    const g = state.pokeGame;
    if (g.stageUp) {
      root.innerHTML = `
        <div class="poke-scorebar">
          <span>참가 <strong>${esc(s.playerName)}</strong></span>
          <span>점수 <strong>${s.score}</strong></span>
        </div>
        ${quizStageUpHtml(g.stageUp)}`;
      return;
    }
    if (g.loading) {
      root.innerHTML = `<div class="poke-card"><p class="hint">포켓몬을 불러오는 중… (${esc(s.playerName)} · ${s.round + 1}번째 문제)</p></div>`;
      return;
    }
    if (g.error) {
      root.innerHTML = `<div class="poke-card">
        <p class="hint">${esc(g.error)}</p>
        <button class="primary" type="button" id="poke-retry-btn">다시 불러오기</button>
        <button type="button" id="poke-back-setup">참가자 선택</button>
      </div>`;
      return;
    }
    if (!g.id) {
      root.innerHTML = `<div class="poke-card"><p class="hint">문제를 준비하는 중…</p></div>`;
      return;
    }
    const revealedClass = g.revealed ? "is-revealed" : "is-silhouette";
    const choiceHtml = (g.choices || [])
      .map((c) => {
        let cls = "poke-choice";
        if (g.answered) {
          if (c.id === g.id) cls += " is-correct";
          else if (c.id === g.pickedId) cls += " is-wrong";
          else cls += " is-dim";
        }
        return `<button type="button" class="${cls}" data-poke-choice="${c.id}" ${g.answered ? "disabled" : ""}>${esc(c.nameKo)}</button>`;
      })
      .join("");
    const sessionEnded = g.answered && s.wrongCount >= QUIZ_MAX_WRONG;
    const limitSec = quizSecondsForRound(s.round);
    const cardFx = [
      g.feedback ? `poke-card--${g.feedback}` : "",
      !g.answered && g.countdown <= Math.min(2, limitSec) ? "poke-card--urgent" : "",
      sessionEnded ? "poke-card--fail" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const countdownHtml = g.answered
      ? ""
      : `<span class="poke-countdown${g.countdown <= Math.min(2, limitSec) ? " is-warn" : ""}" id="poke-countdown">${g.countdown || limitSec}초</span>`;
    const scoreFx = g.feedback === "correct" ? " poke-score-pop" : "";
    root.innerHTML = `
      <div class="poke-scorebar">
        <span>참가 <strong>${esc(s.playerName)}</strong></span>
        <span>단계 <strong>${quizStageNumber(s.round)}</strong></span>
        <span>문제 <strong>${s.round + 1}</strong>번째</span>
        <span class="poke-score${scoreFx}">점수 <strong>${s.score}</strong></span>
        ${countdownHtml}
      </div>
      <div class="poke-card ${cardFx}">
        <div class="poke-stage">
          <img class="poke-sprite ${revealedClass}${g.feedback === "correct" ? " is-pop" : ""}${g.feedback === "wrong" ? " is-shake" : ""}" src="${esc(g.image)}" alt="포켓몬" draggable="false" />
        </div>
        <p class="poke-prompt">${g.revealed ? `정답은 <strong>${esc(g.nameKo)}</strong>!` : "보기에서 이름을 골라 주세요"}</p>
        ${g.message ? `<p class="poke-message poke-message--${g.feedback || "idle"}">${esc(g.message)}</p>` : ""}
        <div class="poke-choices">${choiceHtml}</div>
      </div>`;
  }

  function resetPokeToSetup() {
    clearPokeTimer();
    clearPokeAdvance();
    state.pokeSession = {
      phase: "setup",
      playerId: state.pokeSession.playerId || "jaesang",
      playerName: "",
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    };
    state.pokeGame.id = null;
    state.pokeGame.error = "";
    state.pokeGame.stageUp = null;
    renderPokeGame();
  }

  function startPokeSession(playerId, customName) {
    const opt = POKE_PLAYER_OPTIONS.find((p) => p.id === playerId) || POKE_PLAYER_OPTIONS[0];
    let playerName = opt.name;
    if (playerId === "other") {
      playerName = String(customName || "").trim();
      if (!playerName) return toast("기타를 선택했으면 이름을 입력해 주세요.");
    }
    state.pokeSession = {
      phase: "playing",
      playerId,
      playerName,
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    };
    loadRandomPokemon();
  }

  function endPokeSession() {
    const s = state.pokeSession;
    if (s.phase !== "playing") return;
    clearPokeTimer();
    clearPokeAdvance();
    if (!s.endReason) s.endReason = "fail";
    addPokeRankEntry({
      name: s.playerName,
      score: s.score,
      rounds: s.round,
      reason: s.endReason,
      at: new Date().toISOString(),
    });
    s.phase = "ended";
    state.pokeGame.id = null;
    renderPokeGame();
  }

  async function loadRandomPokemon() {
    const g = state.pokeGame;
    const s = state.pokeSession;
    if (s.phase !== "playing") return;
    clearPokeTimer();
    clearPokeAdvance();
    g.loading = true;
    g.error = "";
    g.message = "";
    g.feedback = "";
    g.revealed = false;
    g.answered = false;
    g.pickedId = null;
    g.choices = [];
    g.stageUp = null;
    renderPokeGame();
    const id = Math.floor(Math.random() * POKE_MAX_ID) + 1;
    try {
      await ensurePokeNamePool();
      const [pokeRes, speciesRes] = await Promise.all([
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`),
        fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`),
      ]);
      if (!pokeRes.ok || !speciesRes.ok) throw new Error("포켓몬 정보를 가져오지 못했어요.");
      const poke = await pokeRes.json();
      const species = await speciesRes.json();
      const ko = (species.names || []).find((n) => n.language?.name === "ko");
      const en = (species.names || []).find((n) => n.language?.name === "en");
      const image =
        poke.sprites?.other?.["official-artwork"]?.front_default ||
        poke.sprites?.front_default ||
        "";
      if (!image) throw new Error("포켓몬 그림이 없어요. 다시 시도해 주세요.");
      g.id = poke.id;
      g.image = image;
      g.nameKo = ko?.name || poke.name;
      g.nameEn = en?.name || poke.name;
      if (!state.pokeNamePool.some((p) => p.id === g.id)) {
        state.pokeNamePool.push({ id: g.id, nameKo: g.nameKo });
      }
      g.choices = buildPokeChoices(g.id);
      if (g.choices.length < 4) throw new Error("보기를 만들지 못했어요. 다시 시도해 주세요.");
      g.loading = false;
      renderPokeGame();
      startPokeTimer();
    } catch (err) {
      g.loading = false;
      g.id = null;
      g.error = err.message || String(err);
      renderPokeGame();
    }
  }

  function pickPokeChoice(choiceId) {
    const g = state.pokeGame;
    const s = state.pokeSession;
    if (s.phase !== "playing" || !g.id || g.answered) return;
    resolvePokeAnswer(Number(choiceId) === g.id, Number(choiceId));
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function buildTimesChoices(a, b) {
    const correct = a * b;
    const used = new Set([correct]);
    const candidates = [
      a * (b + 1),
      a * (b - 1),
      (a + 1) * b,
      (a - 1) * b,
      a * b + a,
      a * b - a,
      a * b + b,
      a * b - b,
      (a + 1) * (b + 1),
      (a - 1) * (b - 1),
      a * b + 1,
      a * b - 1,
      a * b + 2,
      a * b - 2,
      correct + 10,
      correct - 10,
    ];
    const wrong = [];
    const minWrong = correct === 0 ? 0 : 1;
    for (const n of shuffleArray(candidates)) {
      if (wrong.length >= 3) break;
      if (!Number.isFinite(n) || n < minWrong || n > 100 || used.has(n)) continue;
      wrong.push(n);
      used.add(n);
    }
    let guard = 0;
    while (wrong.length < 3 && guard++ < 80) {
      const n = randInt(Math.max(minWrong, correct - 12), correct + 12);
      if (used.has(n) || n < minWrong) continue;
      wrong.push(n);
      used.add(n);
    }
    return shuffleArray([correct, ...wrong.slice(0, 3)]);
  }

  function addTimesRankEntry(entry) {
    state.timesRank.push({
      name: String(entry?.name || "").trim(),
      score: Number(entry?.score) || 0,
      rounds: Number(entry?.rounds) || 0,
      reason: String(entry?.reason || ""),
      at: String(entry?.at || new Date().toISOString()),
    });
    if (state.timesRank.length > 100) state.timesRank = state.timesRank.slice(-100);
    persistLocalRanks();
    save();
  }

  function getTimesRankBoard(limit = QUIZ_RANK_TOP) {
    const sorted = [...state.timesRank].sort(
      (a, b) => b.score - a.score || String(b.at || "").localeCompare(String(a.at || ""))
    );
    return limit ? sorted.slice(0, limit) : sorted;
  }

  function scheduleTimesAdvance() {
    clearTimesAdvance();
    const g = state.timesGame;
    const s = state.timesSession;
    const isCorrect = g.picked === g.answer;
    let delay = QUIZ_WRONG_DELAY_MS;
    if (s.wrongCount >= QUIZ_MAX_WRONG) delay = QUIZ_FAIL_DELAY_MS;
    else if (isCorrect) delay = QUIZ_CORRECT_DELAY_MS;
    timesAdvanceTimeout = setTimeout(() => {
      timesAdvanceTimeout = null;
      if (s.phase !== "playing" || !g.answered) return;
      if (s.wrongCount >= QUIZ_MAX_WRONG) endTimesSession();
      else if (isCorrect && didTimesStageUp(s.round)) showTimesStageUp();
      else loadTimesQuestion();
    }, delay);
  }

  function showTimesStageUp() {
    const g = state.timesGame;
    const s = state.timesSession;
    clearTimesTimer();
    clearTimesAdvance();
    g.stageUp = {
      stage: timesStageNumber(s.round),
      seconds: timesSecondsForRound(s.round),
      points: timesPointsForRound(s.round),
    };
    g.answer = null;
    renderTimesGame();
    toast(`${g.stageUp.stage}단계! 제한시간 ${g.stageUp.seconds}초 · 문제당 ${g.stageUp.points}점`);
    timesAdvanceTimeout = setTimeout(() => {
      timesAdvanceTimeout = null;
      if (s.phase !== "playing") return;
      g.stageUp = null;
      loadTimesQuestion();
    }, QUIZ_STAGE_UP_MS);
  }

  function clearTimesAdvance() {
    if (timesAdvanceTimeout != null) {
      clearTimeout(timesAdvanceTimeout);
      timesAdvanceTimeout = null;
    }
  }

  function clearTimesTimer() {
    if (timesTimerId != null) {
      clearInterval(timesTimerId);
      timesTimerId = null;
    }
  }

  function refreshTimesCountdownDom() {
    const el = document.getElementById("times-countdown");
    if (!el) return;
    const g = state.timesGame;
    el.textContent = `${g.countdown}초`;
    el.classList.toggle("is-warn", g.countdown <= 2);
  }

  function startTimesTimer() {
    clearTimesTimer();
    const g = state.timesGame;
    const s = state.timesSession;
    g.countdown = timesSecondsForRound(s.round);
    refreshTimesCountdownDom();
    timesTimerId = setInterval(() => {
      if (s.phase !== "playing" || g.answered || g.answer == null) {
        clearTimesTimer();
        return;
      }
      g.countdown -= 1;
      if (g.countdown <= 0) {
        clearTimesTimer();
        handleTimesTimeout();
        return;
      }
      refreshTimesCountdownDom();
    }, 1000);
  }

  function resolveTimesAnswer(isCorrect, picked) {
    const g = state.timesGame;
    const s = state.timesSession;
    if (s.phase !== "playing" || g.answer == null || g.answered) return;
    clearTimesTimer();
    g.answered = true;
    g.picked = picked;
    const points = timesPointsForRound(s.round);
    s.round += 1;
    g.feedback = isCorrect ? "correct" : "wrong";
    if (isCorrect) {
      s.score += points;
      g.message = `정답! +${points}점 🎉`;
      toast(`정답! ${g.a} × ${g.b} = ${g.answer}`);
    } else {
      s.wrongCount += 1;
      if (picked == null) g.message = "시간 초과! ⏰";
      else g.message = `"${picked}"(은)는 틀렸어요!`;
      if (s.wrongCount >= QUIZ_MAX_WRONG) {
        g.message = "틀려서 탈락! 💥";
        s.endReason = "fail";
      }
      toast(`정답은 ${g.answer}입니다.`);
    }
    renderTimesGame();
    scheduleTimesAdvance();
  }

  function handleTimesTimeout() {
    resolveTimesAnswer(false, null);
  }

  function timesRankListHtml() {
    const board = getTimesRankBoard();
    if (!board.length) return `<li class="poke-rank-empty">아직 기록이 없어요.</li>`;
    return board
      .map(
        (e, i) => `<li class="poke-rank-row rank-${i + 1}">
          <span class="poke-rank-num">${pokeRankMedal(i + 1)}</span>
          <span class="poke-rank-name">${esc(e.name)}</span>
          <span class="poke-rank-score">${e.score}점</span>
        </li>`
      )
      .join("");
  }

  function openTimesRankModal() {
    openModal(`
      <div class="poke-rank-modal">
        <h3 class="poke-setup-title">구구단 Rank TOP ${QUIZ_RANK_TOP}</h3>
        <p class="hint">가족 공유 순위입니다. 점수가 높은 순으로 보여요.</p>
        <ol class="poke-rank-list">${timesRankListHtml()}</ol>
        <div class="modal-actions">
          <button type="button" id="cancel-modal">닫기</button>
        </div>
      </div>
    `);
  }

  function renderTimesSetupHtml() {
    const s = state.timesSession;
    const opts = POKE_PLAYER_OPTIONS.map(
      (p) =>
        `<label class="check-row poke-player-opt">
          <input type="radio" name="playerId" value="${p.id}" ${p.id === s.playerId ? "checked" : ""} />
          <span>${esc(p.name)}</span>
        </label>`
    ).join("");
    return `
      <div class="poke-card poke-setup">
        <h3 class="poke-setup-title">참가자 선택</h3>
        <form id="times-setup-form" class="stack" action="#" method="post">
          <div class="poke-player-list">${opts}</div>
          <label id="times-other-wrap" class="poke-other-wrap" style="${s.playerId === "other" ? "" : "display:none"}">
            이름
            <input name="customName" maxlength="12" placeholder="이름을 입력하세요" />
          </label>
          <p class="hint">${timesRulesHintHtml()}</p>
          <div class="poke-actions">
            <button class="primary" type="button" id="times-start-session">게임 시작</button>
            <button class="primary times-open-rank-btn" type="button">순위 보기</button>
          </div>
        </form>
      </div>`;
  }

  function renderTimesRankHtml() {
    const s = state.timesSession;
    return `
      <div class="poke-card poke-rank-card">
        <h3 class="poke-setup-title">게임 종료</h3>
        <p class="poke-last-result"><strong>${esc(s.playerName)}</strong> · ${s.score}점 · ${s.round}문제</p>
        <p class="hint">틀려서 게임이 끝났어요.</p>
        <h4 class="poke-rank-heading">Rank TOP ${QUIZ_RANK_TOP}</h4>
        <ol class="poke-rank-list">${timesRankListHtml()}</ol>
        <div class="poke-actions">
          <button class="primary" type="button" id="times-play-again">다시 하기</button>
          <button class="primary times-open-rank-btn" type="button">순위 보기</button>
        </div>
      </div>`;
  }

  function renderTimesGame() {
    const root = $("#times-game-root");
    if (!root) return;
    const s = state.timesSession;
    if (s.phase === "setup") {
      root.innerHTML = renderTimesSetupHtml();
      return;
    }
    if (s.phase === "ended") {
      root.innerHTML = renderTimesRankHtml();
      return;
    }
    const g = state.timesGame;
    if (g.stageUp) {
      root.innerHTML = `
        <div class="poke-scorebar">
          <span>참가 <strong>${esc(s.playerName)}</strong></span>
          <span>점수 <strong>${s.score}</strong></span>
        </div>
        ${quizStageUpHtml(g.stageUp)}`;
      return;
    }
    if (g.answer == null) {
      root.innerHTML = `<div class="poke-card"><p class="hint">문제를 준비하는 중…</p></div>`;
      return;
    }
    const choiceHtml = (g.choices || [])
      .map((n) => {
        let cls = "poke-choice";
        if (g.answered) {
          if (n === g.answer) cls += " is-correct";
          else if (n === g.picked) cls += " is-wrong";
          else cls += " is-dim";
        }
        return `<button type="button" class="${cls}" data-times-choice="${n}" ${g.answered ? "disabled" : ""}>${n}</button>`;
      })
      .join("");
    const sessionEnded = g.answered && s.wrongCount >= QUIZ_MAX_WRONG;
    const stageRound = g.answered ? Math.max(0, s.round - 1) : s.round;
    const limitSec = timesSecondsForRound(stageRound);
    const cardFx = [
      g.feedback ? `poke-card--${g.feedback}` : "",
      !g.answered && g.countdown <= Math.min(2, limitSec) ? "poke-card--urgent" : "",
      sessionEnded ? "poke-card--fail" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const countdownHtml = g.answered
      ? ""
      : `<span class="poke-countdown${g.countdown <= Math.min(2, limitSec) ? " is-warn" : ""}" id="times-countdown">${g.countdown || limitSec}초</span>`;
    const scoreFx = g.feedback === "correct" ? " poke-score-pop" : "";
    const eqFx = g.feedback === "correct" ? " is-pop" : g.feedback === "wrong" ? " is-shake" : "";
    const prompt = g.answered
      ? `정답은 <strong>${g.answer}</strong>!`
      : "보기에서 정답을 골라 주세요";
    root.innerHTML = `
      <div class="poke-scorebar">
        <span>참가 <strong>${esc(s.playerName)}</strong></span>
        <span>단계 <strong>${timesStageNumber(stageRound)}</strong></span>
        <span>문제 <strong>${g.answered ? s.round : s.round + 1}</strong>번째</span>
        <span class="poke-score${scoreFx}">점수 <strong>${s.score}</strong></span>
        ${countdownHtml}
      </div>
      <div class="poke-card ${cardFx}">
        <div class="times-stage">
          <div class="times-equation${eqFx}">${g.a} × ${g.b} = ?</div>
        </div>
        <p class="poke-prompt">${prompt}</p>
        ${g.message ? `<p class="poke-message poke-message--${g.feedback || "idle"}">${esc(g.message)}</p>` : ""}
        <div class="poke-choices">${choiceHtml}</div>
      </div>`;
  }

  function resetTimesToSetup() {
    clearTimesTimer();
    clearTimesAdvance();
    state.timesSession = {
      phase: "setup",
      playerId: state.timesSession.playerId || "jaesang",
      playerName: "",
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    };
    state.timesGame.answer = null;
    state.timesGame.message = "";
    state.timesGame.stageUp = null;
    renderTimesGame();
  }

  function startTimesSession(playerId, customName) {
    const opt = POKE_PLAYER_OPTIONS.find((p) => p.id === playerId) || POKE_PLAYER_OPTIONS[0];
    let playerName = opt.name;
    if (playerId === "other") {
      playerName = String(customName || "").trim();
      if (!playerName) return toast("기타를 선택했으면 이름을 입력해 주세요.");
    }
    state.timesSession = {
      phase: "playing",
      playerId,
      playerName,
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    };
    loadTimesQuestion();
  }

  function endTimesSession() {
    const s = state.timesSession;
    if (s.phase !== "playing") return;
    clearTimesTimer();
    clearTimesAdvance();
    if (!s.endReason) s.endReason = "fail";
    addTimesRankEntry({
      name: s.playerName,
      score: s.score,
      rounds: s.round,
      reason: s.endReason,
      at: new Date().toISOString(),
    });
    s.phase = "ended";
    state.timesGame.answer = null;
    renderTimesGame();
  }

  function loadTimesQuestion() {
    const g = state.timesGame;
    const s = state.timesSession;
    if (s.phase !== "playing") return;
    clearTimesTimer();
    clearTimesAdvance();
    const tables = timesStageConfig(s.round).tables;
    const table = tables[randInt(0, tables.length - 1)];
    const other = randInt(TIMES_OTHER_MIN, TIMES_OTHER_MAX);
    let a = table;
    let b = other;
    if (Math.random() < 0.5) {
      a = other;
      b = table;
    }
    let guard = 0;
    while (g.a === a && g.b === b && guard++ < 12) {
      const nextTable = tables[randInt(0, tables.length - 1)];
      const nextOther = randInt(TIMES_OTHER_MIN, TIMES_OTHER_MAX);
      a = Math.random() < 0.5 ? nextTable : nextOther;
      b = a === nextTable ? nextOther : nextTable;
    }
    g.a = a;
    g.b = b;
    g.answer = a * b;
    g.choices = buildTimesChoices(a, b);
    g.answered = false;
    g.picked = null;
    g.message = "";
    g.feedback = "";
    g.stageUp = null;
    renderTimesGame();
    startTimesTimer();
  }

  function pickTimesChoice(value) {
    const g = state.timesGame;
    const s = state.timesSession;
    if (s.phase !== "playing" || g.answer == null || g.answered) return;
    const n = Number(value);
    resolveTimesAnswer(n === g.answer, n);
  }

  function mathStageIndex(answeredCount) {
    let remaining = Math.max(0, answeredCount);
    for (let i = 0; i < MATH_STAGES.length; i++) {
      const count = MATH_STAGES[i].count;
      if (!Number.isFinite(count) || remaining < count) return i;
      remaining -= count;
    }
    return MATH_STAGES.length - 1;
  }

  function mathStageConfig(answeredCount) {
    return MATH_STAGES[mathStageIndex(answeredCount)];
  }

  function mathSecondsForRound(answeredCount) {
    return mathStageConfig(answeredCount).seconds;
  }

  function mathPointsForRound(answeredCount) {
    return mathStageConfig(answeredCount).points;
  }

  function mathStageNumber(answeredCount) {
    return mathStageIndex(answeredCount) + 1;
  }

  function didMathStageUp(answeredCountAfter) {
    if (answeredCountAfter <= 0) return false;
    return mathStageIndex(answeredCountAfter) > mathStageIndex(answeredCountAfter - 1);
  }

  function mathRulesHintHtml() {
    return `1회 틀리면 탈락 · 모든 단계 5초<br/>1단계 한 자리 덧셈·뺄셈 10문제 2점 → 2단계 두 자리+한 자리 10문제 4점 → 3단계 두 자리−한 자리 10문제 6점 → 4단계 두 자리 덧셈·뺄셈 10문제 8점 → 5단계 세 자리 덧셈·뺄셈 · 실패할 때까지 10점`;
  }

  function makeMathProblem(kind) {
    if (kind === "add1") {
      let a = randInt(0, 9);
      let b = randInt(0, 9);
      if (a === 0 && b === 0) b = randInt(1, 9);
      return { a, b, op: "+", answer: a + b };
    }
    if (kind === "sub1") {
      const a = randInt(0, 9);
      const b = randInt(0, a);
      return { a, b, op: "−", answer: a - b };
    }
    if (kind === "add21") {
      const a = randInt(10, 99);
      const b = randInt(0, 9);
      return { a, b, op: "+", answer: a + b };
    }
    if (kind === "sub21") {
      const a = randInt(10, 99);
      const b = randInt(0, 9);
      return { a, b, op: "−", answer: a - b };
    }
    if (kind === "add2") {
      const a = randInt(10, 99);
      const b = randInt(10, 99);
      return { a, b, op: "+", answer: a + b };
    }
    if (kind === "sub2") {
      let a = randInt(10, 99);
      let b = randInt(10, 99);
      if (b > a) [a, b] = [b, a];
      return { a, b, op: "−", answer: a - b };
    }
    if (kind === "add3") {
      const a = randInt(100, 999);
      const b = randInt(100, 999);
      return { a, b, op: "+", answer: a + b };
    }
    let a = randInt(100, 999);
    let b = randInt(100, 999);
    if (b > a) [a, b] = [b, a];
    return { a, b, op: "−", answer: a - b };
  }

  function buildMathChoices(answer) {
    const used = new Set([answer]);
    const span = answer >= 100 ? 40 : answer >= 10 ? 12 : 5;
    const deltas = [];
    for (let d = 1; d <= span; d++) deltas.push(d, -d);
    const wrong = [];
    for (const delta of shuffleArray(deltas)) {
      if (wrong.length >= 3) break;
      const n = answer + delta;
      if (!Number.isInteger(n) || n < 0 || used.has(n)) continue;
      wrong.push(n);
      used.add(n);
    }
    let guard = 0;
    while (wrong.length < 3 && guard++ < 40) {
      const n = answer + randInt(1, span);
      if (used.has(n)) continue;
      wrong.push(n);
      used.add(n);
    }
    return shuffleArray([answer, ...wrong.slice(0, 3)]);
  }

  function addMathRankEntry(entry) {
    state.mathRank.push({
      name: String(entry?.name || "").trim(),
      score: Number(entry?.score) || 0,
      rounds: Number(entry?.rounds) || 0,
      reason: String(entry?.reason || ""),
      at: String(entry?.at || new Date().toISOString()),
    });
    if (state.mathRank.length > 100) state.mathRank = state.mathRank.slice(-100);
    persistLocalRanks();
    save();
  }

  function getMathRankBoard(limit = QUIZ_RANK_TOP) {
    const sorted = [...state.mathRank].sort(
      (a, b) => b.score - a.score || String(b.at || "").localeCompare(String(a.at || ""))
    );
    return limit ? sorted.slice(0, limit) : sorted;
  }

  function clearMathAdvance() {
    if (mathAdvanceTimeout != null) {
      clearTimeout(mathAdvanceTimeout);
      mathAdvanceTimeout = null;
    }
  }

  function clearMathTimer() {
    if (mathTimerId != null) {
      clearInterval(mathTimerId);
      mathTimerId = null;
    }
  }

  function refreshMathCountdownDom() {
    const el = document.getElementById("math-countdown");
    if (!el) return;
    const g = state.mathGame;
    el.textContent = `${g.countdown}초`;
    el.classList.toggle("is-warn", g.countdown <= 2);
  }

  function startMathTimer() {
    clearMathTimer();
    const g = state.mathGame;
    const s = state.mathSession;
    g.countdown = mathSecondsForRound(s.round);
    refreshMathCountdownDom();
    mathTimerId = setInterval(() => {
      if (s.phase !== "playing" || g.answered || g.answer == null) {
        clearMathTimer();
        return;
      }
      g.countdown -= 1;
      if (g.countdown <= 0) {
        clearMathTimer();
        resolveMathAnswer(false, null);
        return;
      }
      refreshMathCountdownDom();
    }, 1000);
  }

  function scheduleMathAdvance() {
    clearMathAdvance();
    const g = state.mathGame;
    const s = state.mathSession;
    const isCorrect = g.picked === g.answer;
    let delay = QUIZ_WRONG_DELAY_MS;
    if (s.wrongCount >= QUIZ_MAX_WRONG) delay = QUIZ_FAIL_DELAY_MS;
    else if (isCorrect) delay = QUIZ_CORRECT_DELAY_MS;
    mathAdvanceTimeout = setTimeout(() => {
      mathAdvanceTimeout = null;
      if (s.phase !== "playing" || !g.answered) return;
      if (s.wrongCount >= QUIZ_MAX_WRONG) endMathSession();
      else if (isCorrect && didMathStageUp(s.round)) showMathStageUp();
      else loadMathQuestion();
    }, delay);
  }

  function showMathStageUp() {
    const g = state.mathGame;
    const s = state.mathSession;
    clearMathTimer();
    clearMathAdvance();
    const cfg = mathStageConfig(s.round);
    g.stageUp = {
      stage: mathStageNumber(s.round),
      seconds: cfg.seconds,
      points: cfg.points,
      label: cfg.label,
    };
    g.answer = null;
    renderMathGame();
    toast(`${g.stageUp.stage}단계! ${cfg.label} · ${cfg.seconds}초 · 문제당 ${cfg.points}점`);
    mathAdvanceTimeout = setTimeout(() => {
      mathAdvanceTimeout = null;
      if (s.phase !== "playing") return;
      g.stageUp = null;
      loadMathQuestion();
    }, QUIZ_STAGE_UP_MS);
  }

  function resolveMathAnswer(isCorrect, picked) {
    const g = state.mathGame;
    const s = state.mathSession;
    if (s.phase !== "playing" || g.answer == null || g.answered) return;
    clearMathTimer();
    g.answered = true;
    g.picked = picked;
    const points = mathPointsForRound(s.round);
    s.round += 1;
    g.feedback = isCorrect ? "correct" : "wrong";
    if (isCorrect) {
      s.score += points;
      g.message = `정답! +${points}점 🎉`;
      toast(`정답! ${g.a} ${g.op} ${g.b} = ${g.answer}`);
    } else {
      s.wrongCount += 1;
      if (picked == null) g.message = "시간 초과! ⏰";
      else g.message = `"${picked}"(은)는 틀렸어요!`;
      if (s.wrongCount >= QUIZ_MAX_WRONG) {
        g.message = "틀려서 탈락! 💥";
        s.endReason = "fail";
      }
      toast(`정답은 ${g.answer}입니다.`);
    }
    renderMathGame();
    scheduleMathAdvance();
  }

  function mathRankListHtml() {
    const board = getMathRankBoard();
    if (!board.length) return `<li class="poke-rank-empty">아직 기록이 없어요.</li>`;
    return board
      .map(
        (e, i) => `<li class="poke-rank-row rank-${i + 1}">
          <span class="poke-rank-num">${pokeRankMedal(i + 1)}</span>
          <span class="poke-rank-name">${esc(e.name)}</span>
          <span class="poke-rank-score">${e.score}점</span>
        </li>`
      )
      .join("");
  }

  function openMathRankModal() {
    openModal(`
      <div class="poke-rank-modal">
        <h3 class="poke-setup-title">덧셈뺄셈 Rank TOP ${QUIZ_RANK_TOP}</h3>
        <p class="hint">가족 공유 순위입니다. 점수가 높은 순으로 보여요.</p>
        <ol class="poke-rank-list">${mathRankListHtml()}</ol>
        <div class="modal-actions">
          <button type="button" id="cancel-modal">닫기</button>
        </div>
      </div>
    `);
  }

  function renderMathSetupHtml() {
    const s = state.mathSession;
    const opts = POKE_PLAYER_OPTIONS.map(
      (p) =>
        `<label class="check-row poke-player-opt">
          <input type="radio" name="playerId" value="${p.id}" ${p.id === s.playerId ? "checked" : ""} />
          <span>${esc(p.name)}</span>
        </label>`
    ).join("");
    return `
      <div class="poke-card poke-setup">
        <h3 class="poke-setup-title">참가자 선택</h3>
        <form id="math-setup-form" class="stack" action="#" method="post">
          <div class="poke-player-list">${opts}</div>
          <label id="math-other-wrap" class="poke-other-wrap" style="${s.playerId === "other" ? "" : "display:none"}">
            이름
            <input name="customName" maxlength="12" placeholder="이름을 입력하세요" />
          </label>
          <p class="hint">${mathRulesHintHtml()}</p>
          <div class="poke-actions">
            <button class="primary" type="button" id="math-start-session">게임 시작</button>
            <button class="primary math-open-rank-btn" type="button">순위 보기</button>
          </div>
        </form>
      </div>`;
  }

  function renderMathRankHtml() {
    const s = state.mathSession;
    return `
      <div class="poke-card poke-rank-card">
        <h3 class="poke-setup-title">게임 종료</h3>
        <p class="poke-last-result"><strong>${esc(s.playerName)}</strong> · ${s.score}점 · ${s.round}문제</p>
        <p class="hint">틀려서 게임이 끝났어요.</p>
        <h4 class="poke-rank-heading">Rank TOP ${QUIZ_RANK_TOP}</h4>
        <ol class="poke-rank-list">${mathRankListHtml()}</ol>
        <div class="poke-actions">
          <button class="primary" type="button" id="math-play-again">다시 하기</button>
          <button class="primary math-open-rank-btn" type="button">순위 보기</button>
        </div>
      </div>`;
  }

  function renderMathGame() {
    const root = $("#math-game-root");
    if (!root) return;
    const s = state.mathSession;
    if (s.phase === "setup") {
      root.innerHTML = renderMathSetupHtml();
      return;
    }
    if (s.phase === "ended") {
      root.innerHTML = renderMathRankHtml();
      return;
    }
    const g = state.mathGame;
    if (g.stageUp) {
      root.innerHTML = `
        <div class="poke-scorebar">
          <span>참가 <strong>${esc(s.playerName)}</strong></span>
          <span>점수 <strong>${s.score}</strong></span>
        </div>
        ${quizStageUpHtml(g.stageUp)}`;
      return;
    }
    if (g.answer == null) {
      root.innerHTML = `<div class="poke-card"><p class="hint">문제를 준비하는 중…</p></div>`;
      return;
    }
    const choiceHtml = (g.choices || [])
      .map((n) => {
        let cls = "poke-choice";
        if (g.answered) {
          if (n === g.answer) cls += " is-correct";
          else if (n === g.picked) cls += " is-wrong";
          else cls += " is-dim";
        }
        return `<button type="button" class="${cls}" data-math-choice="${n}" ${g.answered ? "disabled" : ""}>${n}</button>`;
      })
      .join("");
    const sessionEnded = g.answered && s.wrongCount >= QUIZ_MAX_WRONG;
    const stageRound = g.answered ? Math.max(0, s.round - 1) : s.round;
    const limitSec = mathSecondsForRound(stageRound);
    const cardFx = [
      g.feedback ? `poke-card--${g.feedback}` : "",
      !g.answered && g.countdown <= Math.min(2, limitSec) ? "poke-card--urgent" : "",
      sessionEnded ? "poke-card--fail" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const countdownHtml = g.answered
      ? ""
      : `<span class="poke-countdown${g.countdown <= Math.min(2, limitSec) ? " is-warn" : ""}" id="math-countdown">${g.countdown || limitSec}초</span>`;
    const scoreFx = g.feedback === "correct" ? " poke-score-pop" : "";
    const eqFx = g.feedback === "correct" ? " is-pop" : g.feedback === "wrong" ? " is-shake" : "";
    const prompt = g.answered ? `정답은 <strong>${g.answer}</strong>!` : "보기에서 정답을 골라 주세요";
    root.innerHTML = `
      <div class="poke-scorebar">
        <span>참가 <strong>${esc(s.playerName)}</strong></span>
        <span>단계 <strong>${mathStageNumber(stageRound)}</strong></span>
        <span>문제 <strong>${g.answered ? s.round : s.round + 1}</strong>번째</span>
        <span class="poke-score${scoreFx}">점수 <strong>${s.score}</strong></span>
        ${countdownHtml}
      </div>
      <div class="poke-card ${cardFx}">
        <div class="times-stage">
          <div class="times-equation math-equation${eqFx}">${g.a} ${g.op} ${g.b} = ?</div>
        </div>
        <p class="poke-prompt">${prompt}</p>
        ${g.message ? `<p class="poke-message poke-message--${g.feedback || "idle"}">${esc(g.message)}</p>` : ""}
        <div class="poke-choices">${choiceHtml}</div>
      </div>`;
  }

  function resetMathToSetup() {
    clearMathTimer();
    clearMathAdvance();
    state.mathSession = {
      phase: "setup",
      playerId: state.mathSession.playerId || "jaesang",
      playerName: "",
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    };
    state.mathGame.answer = null;
    state.mathGame.message = "";
    state.mathGame.stageUp = null;
    renderMathGame();
  }

  function startMathSession(playerId, customName) {
    const opt = POKE_PLAYER_OPTIONS.find((p) => p.id === playerId) || POKE_PLAYER_OPTIONS[0];
    let playerName = opt.name;
    if (playerId === "other") {
      playerName = String(customName || "").trim();
      if (!playerName) return toast("기타를 선택했으면 이름을 입력해 주세요.");
    }
    state.mathSession = {
      phase: "playing",
      playerId,
      playerName,
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    };
    loadMathQuestion();
  }

  function endMathSession() {
    const s = state.mathSession;
    if (s.phase !== "playing") return;
    clearMathTimer();
    clearMathAdvance();
    if (!s.endReason) s.endReason = "fail";
    addMathRankEntry({
      name: s.playerName,
      score: s.score,
      rounds: s.round,
      reason: s.endReason,
      at: new Date().toISOString(),
    });
    s.phase = "ended";
    state.mathGame.answer = null;
    renderMathGame();
  }

  function loadMathQuestion() {
    const g = state.mathGame;
    const s = state.mathSession;
    if (s.phase !== "playing") return;
    clearMathTimer();
    clearMathAdvance();
    const kinds = mathStageConfig(s.round).kinds;
    let problem = makeMathProblem(kinds[randInt(0, kinds.length - 1)]);
    let guard = 0;
    while (g.a === problem.a && g.b === problem.b && g.op === problem.op && guard++ < 12) {
      problem = makeMathProblem(kinds[randInt(0, kinds.length - 1)]);
    }
    g.a = problem.a;
    g.b = problem.b;
    g.op = problem.op;
    g.answer = problem.answer;
    g.choices = buildMathChoices(problem.answer);
    g.answered = false;
    g.picked = null;
    g.message = "";
    g.feedback = "";
    g.stageUp = null;
    renderMathGame();
    startMathTimer();
  }

  function pickMathChoice(value) {
    const g = state.mathGame;
    const s = state.mathSession;
    if (s.phase !== "playing" || g.answer == null || g.answered) return;
    const n = Number(value);
    resolveMathAnswer(n === g.answer, n);
  }

  function oxAnswerLabel(answer) {
    return answer === "True" ? "O · 참" : "X · 거짓";
  }

  function pokeNameKoById(id) {
    return state.pokeNamePool.find((p) => p.id === id)?.nameKo || `도감 ${id}번`;
  }

  async function fetchPokemonForOx(id) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) throw new Error(`포켓몬 ${id}번을 불러오지 못했어요.`);
    return res.json();
  }

  function buildOxFromPokemon(poke) {
    const id = Number(poke.id);
    const name = pokeNameKoById(id);
    const types = (poke.types || []).map((t) => t.type?.name).filter(Boolean);
    const typeKoList = types.map((t) => POKE_TYPE_KO[t] || t);
    const heightM = (Number(poke.height) / 10).toFixed(1);
    const weightKg = (Number(poke.weight) / 10).toFixed(1);
    const hp = poke.stats?.find((s) => s.stat?.name === "hp")?.base_stat;
    const allTypes = Object.values(POKE_TYPE_KO);

    const makers = [
      () => {
        let shown = id;
        let truth = true;
        if (Math.random() < 0.5) {
          truth = false;
          do {
            shown = randInt(1, POKE_MAX_ID);
          } while (shown === id);
        }
        return {
          question: `${name}의 전국도감 번호는 ${shown}번이다.`,
          answer: truth ? "True" : "False",
          category: "도감 번호",
          difficulty: "",
        };
      },
      () => {
        const real = typeKoList[0] || "노말";
        let shown = real;
        let truth = true;
        if (Math.random() < 0.5) {
          const others = allTypes.filter((t) => !typeKoList.includes(t));
          shown = others[randInt(0, others.length - 1)] || "페어리";
          truth = false;
        }
        return {
          question: `${name}의 타입에 「${shown}」이(가) 있다.`,
          answer: truth ? "True" : "False",
          category: "타입",
          difficulty: "",
        };
      },
      () => {
        const dual = types.length >= 2;
        if (Math.random() < 0.5) {
          return {
            question: `${name}은(는) 타입이 두 개이다.`,
            answer: dual ? "True" : "False",
            category: "타입",
            difficulty: "",
          };
        }
        return {
          question: `${name}은(는) 타입이 한 개뿐이다.`,
          answer: dual ? "False" : "True",
          category: "타입",
          difficulty: "",
        };
      },
      () => {
        let shown = heightM;
        let truth = true;
        if (Math.random() < 0.5) {
          truth = false;
          const delta = [0.3, 0.5, 1.0, 1.5][randInt(0, 3)];
          const next = Math.max(0.1, Number(heightM) + (Math.random() < 0.5 ? delta : -delta));
          shown = next.toFixed(1);
          if (shown === heightM) shown = (Number(heightM) + 0.5).toFixed(1);
        }
        return {
          question: `${name}의 키는 ${shown}m이다.`,
          answer: truth ? "True" : "False",
          category: "키",
          difficulty: "",
        };
      },
      () => {
        let shown = weightKg;
        let truth = true;
        if (Math.random() < 0.5) {
          truth = false;
          const delta = [2, 5, 10, 20][randInt(0, 3)];
          const next = Math.max(0.1, Number(weightKg) + (Math.random() < 0.5 ? delta : -delta));
          shown = next.toFixed(1);
          if (shown === weightKg) shown = (Number(weightKg) + 3).toFixed(1);
        }
        return {
          question: `${name}의 몸무게는 ${shown}kg이다.`,
          answer: truth ? "True" : "False",
          category: "몸무게",
          difficulty: "",
        };
      },
      () => {
        if (!Number.isFinite(hp)) {
          return {
            question: `${name}은(는) 1세대 포켓몬이다.`,
            answer: id <= 151 ? "True" : "False",
            category: "세대",
            difficulty: "",
          };
        }
        let shown = hp;
        let truth = true;
        if (Math.random() < 0.5) {
          truth = false;
          do {
            shown = Math.max(1, hp + randInt(-30, 30));
          } while (shown === hp);
        }
        return {
          question: `${name}의 기초 HP는 ${shown}이다.`,
          answer: truth ? "True" : "False",
          category: "능력치",
          difficulty: "",
        };
      },
    ];
    return makers[randInt(0, makers.length - 1)]();
  }

  async function makeOneOxQuestion() {
    await ensurePokeNamePool();
    const id = randInt(1, POKE_MAX_ID);
    const poke = await fetchPokemonForOx(id);
    return buildOxFromPokemon(poke);
  }

  async function refillOxQueue() {
    if (oxQueue.length >= 4) return;
    if (oxFetchPromise) return oxFetchPromise;
    oxFetchPromise = (async () => {
      const need = Math.max(OX_FETCH_AMOUNT - oxQueue.length, 3);
      const batch = await Promise.all(Array.from({ length: need }, () => makeOneOxQuestion().catch(() => null)));
      batch.filter(Boolean).forEach((q) => oxQueue.push(q));
      if (!oxQueue.length) throw new Error("포켓몬 OX 문제를 만들지 못했어요.");
    })().finally(() => {
      oxFetchPromise = null;
    });
    return oxFetchPromise;
  }

  function addOxRankEntry(entry) {
    state.oxRank.push({
      name: String(entry?.name || "").trim(),
      score: Number(entry?.score) || 0,
      rounds: Number(entry?.rounds) || 0,
      reason: String(entry?.reason || ""),
      at: String(entry?.at || new Date().toISOString()),
    });
    if (state.oxRank.length > 100) state.oxRank = state.oxRank.slice(-100);
    persistLocalRanks();
    save();
  }

  function getOxRankBoard(limit = QUIZ_RANK_TOP) {
    const sorted = [...state.oxRank].sort(
      (a, b) => b.score - a.score || String(b.at || "").localeCompare(String(a.at || ""))
    );
    return limit ? sorted.slice(0, limit) : sorted;
  }

  function clearOxAdvance() {
    if (oxAdvanceTimeout != null) {
      clearTimeout(oxAdvanceTimeout);
      oxAdvanceTimeout = null;
    }
  }

  function clearOxTimer() {
    if (oxTimerId != null) {
      clearInterval(oxTimerId);
      oxTimerId = null;
    }
  }

  function refreshOxCountdownDom() {
    const el = document.getElementById("ox-countdown");
    if (!el) return;
    const g = state.oxGame;
    el.textContent = `${g.countdown}초`;
    el.classList.toggle("is-warn", g.countdown <= 2);
  }

  function startOxTimer() {
    clearOxTimer();
    const g = state.oxGame;
    const s = state.oxSession;
    g.countdown = quizSecondsForRound(s.round);
    refreshOxCountdownDom();
    oxTimerId = setInterval(() => {
      if (s.phase !== "playing" || g.answered || !g.answer) {
        clearOxTimer();
        return;
      }
      g.countdown -= 1;
      if (g.countdown <= 0) {
        clearOxTimer();
        handleOxTimeout();
        return;
      }
      refreshOxCountdownDom();
    }, 1000);
  }

  function scheduleOxAdvance() {
    clearOxAdvance();
    const g = state.oxGame;
    const s = state.oxSession;
    const isCorrect = g.picked === g.answer;
    let delay = QUIZ_WRONG_DELAY_MS;
    if (s.wrongCount >= QUIZ_MAX_WRONG) delay = QUIZ_FAIL_DELAY_MS;
    else if (isCorrect) delay = QUIZ_CORRECT_DELAY_MS;
    oxAdvanceTimeout = setTimeout(() => {
      oxAdvanceTimeout = null;
      if (s.phase !== "playing" || !g.answered) return;
      if (s.wrongCount >= QUIZ_MAX_WRONG) endOxSession();
      else if (isCorrect && didQuizStageUp(s.round)) showOxStageUp();
      else loadOxQuestion();
    }, delay);
  }

  function showOxStageUp() {
    const g = state.oxGame;
    const s = state.oxSession;
    clearOxTimer();
    clearOxAdvance();
    g.stageUp = {
      stage: quizStageNumber(s.round),
      seconds: quizSecondsForRound(s.round),
    };
    g.answer = null;
    g.question = "";
    g.loading = false;
    g.error = "";
    renderOxGame();
    toast(`${g.stageUp.stage}단계! 제한시간 ${g.stageUp.seconds}초`);
    oxAdvanceTimeout = setTimeout(() => {
      oxAdvanceTimeout = null;
      if (s.phase !== "playing") return;
      g.stageUp = null;
      loadOxQuestion();
    }, QUIZ_STAGE_UP_MS);
  }

  function resolveOxAnswer(isCorrect, picked) {
    const g = state.oxGame;
    const s = state.oxSession;
    if (s.phase !== "playing" || !g.answer || g.answered) return;
    clearOxTimer();
    g.answered = true;
    g.picked = picked;
    s.round += 1;
    g.feedback = isCorrect ? "correct" : "wrong";
    if (isCorrect) {
      s.score += QUIZ_POINTS;
      g.message = `정답! +${QUIZ_POINTS}점 🎉`;
      toast(`정답! ${oxAnswerLabel(g.answer)}`);
    } else {
      s.wrongCount += 1;
      if (picked == null) g.message = "시간 초과! ⏰";
      else g.message = `"${oxAnswerLabel(picked)}"(은)는 틀렸어요!`;
      if (s.wrongCount >= QUIZ_MAX_WRONG) {
        g.message = "틀려서 탈락! 💥";
        s.endReason = "fail";
      }
      toast(`정답은 ${oxAnswerLabel(g.answer)}입니다.`);
    }
    renderOxGame();
    scheduleOxAdvance();
  }

  function handleOxTimeout() {
    resolveOxAnswer(false, null);
  }

  function oxRankListHtml() {
    const board = getOxRankBoard();
    if (!board.length) return `<li class="poke-rank-empty">아직 기록이 없어요.</li>`;
    return board
      .map(
        (e, i) => `<li class="poke-rank-row rank-${i + 1}">
          <span class="poke-rank-num">${pokeRankMedal(i + 1)}</span>
          <span class="poke-rank-name">${esc(e.name)}</span>
          <span class="poke-rank-score">${e.score}점</span>
        </li>`
      )
      .join("");
  }

  function openOxRankModal() {
    openModal(`
      <div class="poke-rank-modal">
        <h3 class="poke-setup-title">포켓몬 OX Rank TOP ${QUIZ_RANK_TOP}</h3>
        <p class="hint">가족 공유 순위입니다. 점수가 높은 순으로 보여요.</p>
        <ol class="poke-rank-list">${oxRankListHtml()}</ol>
        <div class="modal-actions">
          <button type="button" id="cancel-modal">닫기</button>
        </div>
      </div>
    `);
  }

  function renderOxSetupHtml() {
    const s = state.oxSession;
    const opts = POKE_PLAYER_OPTIONS.map(
      (p) =>
        `<label class="check-row poke-player-opt">
          <input type="radio" name="playerId" value="${p.id}" ${p.id === s.playerId ? "checked" : ""} />
          <span>${esc(p.name)}</span>
        </label>`
    ).join("");
    return `
      <div class="poke-card poke-setup">
        <h3 class="poke-setup-title">참가자 선택</h3>
        <form id="ox-setup-form" class="stack" action="#" method="post">
          <div class="poke-player-list">${opts}</div>
          <label id="ox-other-wrap" class="poke-other-wrap" style="${s.playerId === "other" ? "" : "display:none"}">
            이름
            <input name="customName" maxlength="12" placeholder="이름을 입력하세요" />
          </label>
          <p class="hint">${quizRulesHintHtml()}<br/>포켓몬 정보로 만든 한국어 참/거짓 퀴즈</p>
          <div class="poke-actions">
            <button class="primary" type="button" id="ox-start-session">게임 시작</button>
            <button class="primary ox-open-rank-btn" type="button">순위 보기</button>
          </div>
        </form>
      </div>`;
  }

  function renderOxRankHtml() {
    const s = state.oxSession;
    return `
      <div class="poke-card poke-rank-card">
        <h3 class="poke-setup-title">게임 종료</h3>
        <p class="poke-last-result"><strong>${esc(s.playerName)}</strong> · ${s.score}점 · ${s.round}문제</p>
        <p class="hint">틀려서 게임이 끝났어요.</p>
        <h4 class="poke-rank-heading">Rank TOP ${QUIZ_RANK_TOP}</h4>
        <ol class="poke-rank-list">${oxRankListHtml()}</ol>
        <div class="poke-actions">
          <button class="primary" type="button" id="ox-play-again">다시 하기</button>
          <button class="primary ox-open-rank-btn" type="button">순위 보기</button>
        </div>
      </div>`;
  }

  function renderOxGame() {
    const root = $("#ox-game-root");
    if (!root) return;
    const s = state.oxSession;
    if (s.phase === "setup") {
      root.innerHTML = renderOxSetupHtml();
      return;
    }
    if (s.phase === "ended") {
      root.innerHTML = renderOxRankHtml();
      return;
    }
    const g = state.oxGame;
    if (g.stageUp) {
      root.innerHTML = `
        <div class="poke-scorebar">
          <span>참가 <strong>${esc(s.playerName)}</strong></span>
          <span>점수 <strong>${s.score}</strong></span>
        </div>
        ${quizStageUpHtml(g.stageUp)}`;
      return;
    }
    if (g.loading) {
      root.innerHTML = `<div class="poke-card"><p class="hint">포켓몬 퀴즈를 불러오는 중… (${esc(s.playerName)} · ${s.round + 1}번째)</p></div>`;
      return;
    }
    if (g.error) {
      root.innerHTML = `<div class="poke-card">
        <p class="hint">${esc(g.error)}</p>
        <button class="primary" type="button" id="ox-retry-btn">다시 불러오기</button>
        <button type="button" id="ox-back-setup">참가자 선택</button>
      </div>`;
      return;
    }
    if (!g.answer || !g.question) {
      root.innerHTML = `<div class="poke-card"><p class="hint">문제를 준비하는 중…</p></div>`;
      return;
    }
    const sessionEnded = g.answered && s.wrongCount >= QUIZ_MAX_WRONG;
    const limitSec = quizSecondsForRound(s.round);
    const cardFx = [
      g.feedback ? `poke-card--${g.feedback}` : "",
      !g.answered && g.countdown <= Math.min(2, limitSec) ? "poke-card--urgent" : "",
      sessionEnded ? "poke-card--fail" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const countdownHtml = g.answered
      ? ""
      : `<span class="poke-countdown${g.countdown <= Math.min(2, limitSec) ? " is-warn" : ""}" id="ox-countdown">${g.countdown || limitSec}초</span>`;
    const scoreFx = g.feedback === "correct" ? " poke-score-pop" : "";
    const choiceCls = (val) => {
      let cls = `ox-choice ${val === "True" ? "ox-choice-o" : "ox-choice-x"}`;
      if (g.answered) {
        if (val === g.answer) cls += " is-correct";
        else if (val === g.picked) cls += " is-wrong";
        else cls += " is-dim";
      }
      return cls;
    };
    const meta = [g.category, g.difficulty].filter(Boolean).join(" · ");
    root.innerHTML = `
      <div class="poke-scorebar">
        <span>참가 <strong>${esc(s.playerName)}</strong></span>
        <span>단계 <strong>${quizStageNumber(s.round)}</strong></span>
        <span>문제 <strong>${s.round + 1}</strong>번째</span>
        <span class="poke-score${scoreFx}">점수 <strong>${s.score}</strong></span>
        ${countdownHtml}
      </div>
      <div class="poke-card ${cardFx}">
        <div class="ox-stage">
          ${meta ? `<p class="ox-meta">${esc(meta)}</p>` : ""}
          <p class="ox-question${g.feedback === "correct" ? " is-pop" : g.feedback === "wrong" ? " is-shake" : ""}">${esc(g.question)}</p>
        </div>
        <p class="poke-prompt">${g.answered ? `정답은 <strong>${oxAnswerLabel(g.answer)}</strong>!` : "O(참) 또는 X(거짓)을 골라 주세요"}</p>
        ${g.message ? `<p class="poke-message poke-message--${g.feedback || "idle"}">${esc(g.message)}</p>` : ""}
        <div class="ox-choices">
          <button type="button" class="${choiceCls("True")}" data-ox-choice="True" ${g.answered ? "disabled" : ""}>O<br/><small>참</small></button>
          <button type="button" class="${choiceCls("False")}" data-ox-choice="False" ${g.answered ? "disabled" : ""}>X<br/><small>거짓</small></button>
        </div>
      </div>`;
  }

  function resetOxToSetup() {
    clearOxTimer();
    clearOxAdvance();
    state.oxSession = {
      phase: "setup",
      playerId: state.oxSession.playerId || "jaesang",
      playerName: "",
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    };
    state.oxGame.answer = null;
    state.oxGame.question = "";
    state.oxGame.error = "";
    state.oxGame.loading = false;
    state.oxGame.stageUp = null;
    renderOxGame();
  }

  function startOxSession(playerId, customName) {
    const opt = POKE_PLAYER_OPTIONS.find((p) => p.id === playerId) || POKE_PLAYER_OPTIONS[0];
    let playerName = opt.name;
    if (playerId === "other") {
      playerName = String(customName || "").trim();
      if (!playerName) return toast("기타를 선택했으면 이름을 입력해 주세요.");
    }
    state.oxSession = {
      phase: "playing",
      playerId,
      playerName,
      round: 0,
      score: 0,
      wrongCount: 0,
      endReason: "",
    };
    loadOxQuestion();
  }

  function endOxSession() {
    const s = state.oxSession;
    if (s.phase !== "playing") return;
    clearOxTimer();
    clearOxAdvance();
    if (!s.endReason) s.endReason = "fail";
    addOxRankEntry({
      name: s.playerName,
      score: s.score,
      rounds: s.round,
      reason: s.endReason,
      at: new Date().toISOString(),
    });
    s.phase = "ended";
    state.oxGame.answer = null;
    state.oxGame.question = "";
    renderOxGame();
  }

  async function loadOxQuestion() {
    const g = state.oxGame;
    const s = state.oxSession;
    if (s.phase !== "playing") return;
    clearOxTimer();
    clearOxAdvance();
    g.loading = true;
    g.error = "";
    g.message = "";
    g.feedback = "";
    g.answered = false;
    g.picked = null;
    g.question = "";
    g.answer = null;
    g.stageUp = null;
    renderOxGame();
    try {
      if (oxQueue.length < 3) await refillOxQueue();
      if (!oxQueue.length) await refillOxQueue();
      const next = oxQueue.shift();
      if (!next) throw new Error("문제가 더 없어요. 잠시 후 다시 시도해 주세요.");
      g.question = next.question;
      g.answer = next.answer;
      g.category = next.category;
      g.difficulty = next.difficulty;
      g.loading = false;
      renderOxGame();
      startOxTimer();
      if (oxQueue.length < 3) refillOxQueue().catch(() => {});
    } catch (err) {
      g.loading = false;
      g.answer = null;
      g.error = err.message || String(err);
      renderOxGame();
    }
  }

  function pickOxChoice(value) {
    const g = state.oxGame;
    const s = state.oxSession;
    if (s.phase !== "playing" || !g.answer || g.answered) return;
    const picked = value === "True" ? "True" : "False";
    resolveOxAnswer(picked === g.answer, picked);
  }

  function typeGraphemes(value) {
    return Array.from(String(value || "").normalize("NFC"));
  }

  function clearTypeTimer() {
    if (typeTimerId != null) {
      clearInterval(typeTimerId);
      typeTimerId = null;
    }
  }

  function typeElapsedMs() {
    const started = state.typeGame.startedAt;
    if (!started) return 0;
    return Math.max(0, Date.now() - started);
  }

  function typeStats(correct, errors, elapsedMs) {
    const seconds = Math.max(elapsedMs / 1000, 1);
    const cpm = correct > 0 && elapsedMs >= 1000 ? Math.round((correct / seconds) * 60) : 0;
    const accuracy = correct + errors > 0 ? correct / (correct + errors) : 1;
    const score = Math.round(cpm * accuracy);
    return { cpm, accuracy, score };
  }

  function pickTypePassage() {
    const current = state.typeGame.text;
    const pool = TYPE_PASSAGES.filter((p) => p.text !== current);
    const list = pool.length ? pool : TYPE_PASSAGES;
    return list[Math.floor(Math.random() * list.length)];
  }

  function typePassageHtml(value) {
    const target = typeGraphemes(state.typeGame.text);
    const typed = typeGraphemes(value);
    let matched = 0;
    while (matched < typed.length && matched < target.length && typed[matched] === target[matched]) matched += 1;
    return target
      .map((ch, i) => {
        let cls = "type-ch";
        if (i < matched) cls += " is-done";
        else if (i === matched) cls += " is-now";
        if (i < typed.length && typed[i] !== target[i]) cls += " is-bad";
        const shown = ch === " " ? " " : esc(ch);
        return `<span class="${cls}">${shown}</span>`;
      })
      .join("");
  }

  function updateTypeProgress(rawValue) {
    const passage = document.getElementById("type-passage");
    const stats = document.getElementById("type-live-stats");
    if (!passage) return;
    const value = String(rawValue || "");
    passage.innerHTML = typePassageHtml(value);
    const correct = Math.min(typeGraphemes(value).length, typeGraphemes(state.typeGame.text).length);
    const matched = (() => {
      const target = typeGraphemes(state.typeGame.text);
      const typed = typeGraphemes(value);
      let n = 0;
      while (n < typed.length && n < target.length && typed[n] === target[n]) n += 1;
      return n;
    })();
    const live = typeStats(matched, state.typeSession.errors, typeElapsedMs());
    if (stats) {
      const acc = Math.round(live.accuracy * 100);
      stats.textContent = `시간 ${(typeElapsedMs() / 1000).toFixed(1)}초 · 분당 ${live.cpm}자 · 정확도 ${acc}% · 오타 ${state.typeSession.errors}`;
    }
    return matched;
  }

  function finishTypeRound() {
    if (state.typeSession.phase !== "playing") return;
    clearTypeTimer();
    const correct = typeGraphemes(state.typeGame.text).length;
    const stats = typeStats(correct, state.typeSession.errors, typeElapsedMs());
    state.typeSession.elapsedMs = typeElapsedMs();
    state.typeSession.cpm = stats.cpm;
    state.typeSession.accuracy = stats.accuracy;
    state.typeSession.score = stats.score;
    state.typeSession.phase = "ended";
    state.typeRank.push({
      name: state.typeSession.playerName,
      score: stats.score,
      rounds: correct,
      reason: `${stats.cpm}타 ${Math.round(stats.accuracy * 100)}%`,
      at: new Date().toISOString(),
    });
    if (state.typeRank.length > 100) state.typeRank = state.typeRank.slice(-100);
    persistLocalRanks();
    save();
    renderTypeGame();
    toast(`${stats.score}점 · 분당 ${stats.cpm}자`);
  }

  function handleTypeInput(el) {
    const s = state.typeSession;
    if (s.phase !== "playing" || !el) return;
    if (!state.typeGame.startedAt && el.value) {
      state.typeGame.startedAt = Date.now();
      clearTypeTimer();
      typeTimerId = setInterval(() => {
        const input = document.getElementById("type-input");
        if (state.typeSession.phase === "playing") updateTypeProgress(input ? input.value : "");
      }, 200);
    }
    if (state.typeGame.composing) {
      updateTypeProgress(el.value);
      return;
    }
    const target = typeGraphemes(state.typeGame.text);
    const typed = typeGraphemes(el.value);
    let matched = 0;
    while (matched < typed.length && matched < target.length && typed[matched] === target[matched]) matched += 1;
    if (typed.length > matched) {
      s.errors += typed.length - matched;
      el.value = target.slice(0, matched).join("");
    }
    updateTypeProgress(el.value);
    if (matched === target.length && typeGraphemes(el.value).length === target.length) finishTypeRound();
  }

  function bindTypeInput(el) {
    if (!el || el.dataset.bound === "1") return;
    el.dataset.bound = "1";
    el.addEventListener("compositionstart", () => {
      state.typeGame.composing = true;
    });
    el.addEventListener("compositionend", () => {
      state.typeGame.composing = false;
      handleTypeInput(el);
    });
    el.addEventListener("input", () => handleTypeInput(el));
    el.addEventListener("paste", (e) => e.preventDefault());
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") e.preventDefault();
    });
  }

  function renderTypeSetupHtml() {
    const s = state.typeSession;
    const opts = POKE_PLAYER_OPTIONS.map(
      (p) =>
        `<label class="check-row poke-player-opt">
          <input type="radio" name="playerId" value="${p.id}" ${p.id === s.playerId ? "checked" : ""} />
          <span>${esc(p.name)}</span>
        </label>`
    ).join("");
    return `
      <div class="poke-card poke-setup">
        <h3 class="poke-setup-title">참가자 선택</h3>
        <form id="type-setup-form" class="stack" action="#" method="post">
          <div class="poke-player-list">${opts}</div>
          <label id="type-other-wrap" class="poke-other-wrap" style="${s.playerId === "other" ? "" : "display:none"}">
            이름
            <input name="customName" maxlength="12" placeholder="이름을 입력하세요" />
          </label>
          <p class="hint">점수 = 분당 글자 수 × 정확도. 오타가 많을수록 정확도가 낮아져요.<br/>교과서 원문은 공개 API가 없어서, 초등 국어·사회·과학 주제로 적은 짧은 글을 사용해요.</p>
          <div class="poke-actions">
            <button class="primary" type="button" id="type-start-session">게임 시작</button>
            <button class="primary type-open-rank-btn" type="button">순위 보기</button>
          </div>
        </form>
      </div>`;
  }

  function typeRankListHtml() {
    const sorted = [...state.typeRank].sort((a, b) => b.score - a.score || String(b.at || "").localeCompare(String(a.at || "")));
    const board = sorted.slice(0, QUIZ_RANK_TOP);
    if (!board.length) return `<li class="poke-rank-empty">아직 기록이 없어요.</li>`;
    return board
      .map(
        (e, i) => `<li class="poke-rank-row rank-${i + 1}">
          <span class="poke-rank-num">${pokeRankMedal(i + 1)}</span>
          <span class="poke-rank-name">${esc(e.name)}</span>
          <span class="poke-rank-score">${e.score}점</span>
        </li>`
      )
      .join("");
  }

  function openTypeRankModal() {
    openModal(`
      <div class="poke-rank-modal">
        <h3 class="poke-setup-title">타자왕 Rank TOP ${QUIZ_RANK_TOP}</h3>
        <p class="hint">가족 공유 순위입니다. 점수가 높은 순으로 보여요.</p>
        <ol class="poke-rank-list">${typeRankListHtml()}</ol>
        <div class="modal-actions">
          <button type="button" id="cancel-modal">닫기</button>
        </div>
      </div>
    `);
  }

  function renderTypeRankHtml() {
    const s = state.typeSession;
    const acc = Math.round((s.accuracy || 0) * 100);
    return `
      <div class="poke-card poke-rank-card">
        <h3 class="poke-setup-title">타자 완료</h3>
        <p class="poke-last-result"><strong>${esc(s.playerName)}</strong> · ${s.score}점</p>
        <p class="hint">분당 ${s.cpm}자 · 정확도 ${acc}% · 오타 ${s.errors} · ${(s.elapsedMs / 1000).toFixed(1)}초</p>
        <h4 class="poke-rank-heading">Rank TOP ${QUIZ_RANK_TOP}</h4>
        <ol class="poke-rank-list">${typeRankListHtml()}</ol>
        <div class="poke-actions">
          <button class="primary" type="button" id="type-play-again">다시 하기</button>
          <button class="primary type-open-rank-btn" type="button">순위 보기</button>
        </div>
      </div>`;
  }

  function renderTypeGame() {
    const root = $("#type-game-root");
    if (!root) return;
    const s = state.typeSession;
    if (s.phase === "setup") {
      root.innerHTML = renderTypeSetupHtml();
      return;
    }
    if (s.phase === "ended") {
      root.innerHTML = renderTypeRankHtml();
      return;
    }
    if (document.getElementById("type-input")) {
      updateTypeProgress(document.getElementById("type-input").value);
      return;
    }
    root.innerHTML = `
      <div class="poke-card type-card">
        <p class="type-subject">${esc(state.typeGame.subject)}</p>
        <p class="type-passage" id="type-passage">${typePassageHtml("")}</p>
        <label class="type-label">따라 입력
          <textarea id="type-input" class="type-input" rows="3" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="여기부터 입력하세요"></textarea>
        </label>
        <p class="hint" id="type-live-stats">첫 글자를 입력하면 시간이 시작돼요.</p>
      </div>`;
    const input = document.getElementById("type-input");
    bindTypeInput(input);
    input?.focus();
  }

  function resetTypeToSetup() {
    clearTypeTimer();
    state.typeSession = {
      phase: "setup",
      playerId: state.typeSession.playerId || "jaesang",
      playerName: "",
      errors: 0,
      score: 0,
      cpm: 0,
      accuracy: 0,
      elapsedMs: 0,
    };
    state.typeGame.composing = false;
    state.typeGame.startedAt = 0;
    renderTypeGame();
  }

  function startTypeSession(playerId, customName) {
    const opt = POKE_PLAYER_OPTIONS.find((p) => p.id === playerId) || POKE_PLAYER_OPTIONS[0];
    let playerName = opt.name;
    if (playerId === "other") {
      playerName = String(customName || "").trim();
      if (!playerName) return toast("기타를 선택했으면 이름을 입력해 주세요.");
    }
    const passage = pickTypePassage();
    clearTypeTimer();
    state.typeGame = {
      subject: passage.subject,
      text: passage.text,
      composing: false,
      startedAt: 0,
    };
    state.typeSession = {
      phase: "playing",
      playerId,
      playerName,
      errors: 0,
      score: 0,
      cpm: 0,
      accuracy: 1,
      elapsedMs: 0,
    };
    renderTypeGame();
  }

  function setActiveGame(gameId) {
    const next = gameId === "times" || gameId === "poke" || gameId === "ox" || gameId === "type" || gameId === "math" ? gameId : null;
    if (state.activeGame === next) {
      renderGameTab();
      return;
    }
    if (state.pokeSession.phase === "playing") resetPokeToSetup();
    else {
      clearPokeTimer();
      clearPokeAdvance();
    }
    if (state.timesSession.phase === "playing") resetTimesToSetup();
    else {
      clearTimesTimer();
      clearTimesAdvance();
    }
    if (state.mathSession.phase === "playing") resetMathToSetup();
    else {
      clearMathTimer();
      clearMathAdvance();
    }
    if (state.oxSession.phase === "playing") resetOxToSetup();
    else {
      clearOxTimer();
      clearOxAdvance();
    }
    if (state.typeSession.phase === "playing") resetTypeToSetup();
    else clearTypeTimer();
    state.activeGame = next;
    renderGameTab();
  }

  function renderGameTab() {
    const active = state.activeGame;
    const menu = $("#game-menu");
    const pokePanel = $("#game-panel-poke");
    const timesPanel = $("#game-panel-times");
    const mathPanel = $("#game-panel-math");
    const oxPanel = $("#game-panel-ox");
    const typePanel = $("#game-panel-type");
    const inGame = active === "poke" || active === "times" || active === "math" || active === "ox" || active === "type";
    if (menu) menu.hidden = inGame;
    if (pokePanel) pokePanel.hidden = active !== "poke";
    if (timesPanel) timesPanel.hidden = active !== "times";
    if (mathPanel) mathPanel.hidden = active !== "math";
    if (oxPanel) oxPanel.hidden = active !== "ox";
    if (typePanel) typePanel.hidden = active !== "type";
    if (active === "poke") {
      renderPokeGame();
      ensurePokeNamePool();
    } else if (active === "times") {
      renderTimesGame();
    } else if (active === "math") {
      renderMathGame();
    } else if (active === "ox") {
      renderOxGame();
      ensurePokeNamePool();
    } else if (active === "type") {
      renderTypeGame();
    }
  }

  function applyHomeArt() {
    const styled = state.charLook !== "classic";
    document.body.classList.toggle("char-styled", styled);
    const img = document.querySelector(".home-hero-img");
    const source = document.querySelector(".home-hero picture source");
    if (img) img.src = styled ? "img/home-portrait-styled.jpg" : "img/home-portrait.jpg";
    if (source) source.srcset = styled ? "img/home-wide-styled.jpg" : "img/home-wide.jpg";
  }

  function render() {
    applyHomeArt();
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("is-active", t.dataset.tab === state.tab));
    document.querySelectorAll(".drawer-item").forEach((t) => t.classList.toggle("is-active", t.dataset.goTab === state.tab));
    document.body.dataset.tab = state.tab;
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-active", v.id === `view-${state.tab}`));
    if (state.tab === "calendar") {
      renderTypeFilters();
      renderMemberFilters();
      renderCalendar();
    } else if (state.tab === "todos") {
      renderMemberFilters();
      renderTodos();
    } else if (state.tab === "stamps") renderStampBoard();
    else if (state.tab === "intro") renderIntro();
    else if (state.tab === "talk") renderTalk();
    else if (state.tab === "game") renderGameTab();
    else if (state.tab === "settings") renderSettings();
    persistTab();
    publishWidgetSnapshot();
  }

  let lastWidgetJson = "";

  function seoulTodayYmd() {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Seoul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).formatToParts(new Date());
      const bag = {};
      parts.forEach((part) => {
        bag[part.type] = part.value;
      });
      if (bag.year && bag.month && bag.day) return `${bag.year}-${bag.month}-${bag.day}`;
    } catch (_) {
      /* use the phone's local date */
    }
    return ymd(new Date());
  }

  function publishWidgetSnapshot() {
    const builder = window.FamilyHubWidgetSnapshot;
    const cap = window.Capacitor;
    if (!builder || !cap || typeof cap.isNativePlatform !== "function" || !cap.isNativePlatform()) return;
    const plugin = cap.Plugins && cap.Plugins.FamilyHubWidget;
    if (!plugin || typeof plugin.setSnapshot !== "function") return;
    let json = "";
    try {
      json = JSON.stringify(builder.build(state.events, seoulTodayYmd()));
    } catch (_) {
      return;
    }
    if (!json || json === lastWidgetJson) return;
    lastWidgetJson = json;
    Promise.resolve(plugin.setSnapshot({ json })).catch(() => {
      lastWidgetJson = "";
    });
  }

  function addMonthsYmd(dateStr, months) {
    const d = parseYmd(dateStr || ymd(new Date()));
    const out = new Date(d);
    out.setMonth(out.getMonth() + months);
    return ymd(out);
  }

  function eventForm(existing, kind, occurrenceDate) {
    const occDate = occurrenceDate || (existing && existing.date) || ymd(state.selected);
    const allowedMembers = allowedEventMembers((existing && existing.kind) || kind || "schedule");
    if (!allowedMembers.length) return toast("권한이 없습니다.");
    const defaultMemberId = allowedMembers.some((m) => m.id === state.currentUserId)
      ? state.currentUserId
      : allowedMembers[0].id;
    const base = existing || {
      kind: kind || "schedule",
      title: "",
      memberId: defaultMemberId,
      date: occDate,
      allDay: true,
      startTime: "16:00",
      endTime: "18:00",
      endDate: "",
      repeat: "none",
      weekdays: [],
      repeatUntil: "",
      note: "",
    };
    const ev = existing ? getOccurrence(existing, parseYmd(occDate)) : base;
    if (existing && !canEditEvent(ev.memberId)) {
      return toast("이 일정은 수정할 권한이 없어요.");
    }
    const series = existing || base;
    const startDateVal = existing && !isRecurring(existing) ? series.date || occDate : occDate;
    const endDateVal = series.endDate || "";
    const recurring = isRecurring(existing);
    const weekdayChecks = [1, 2, 3, 4, 5, 6, 0]
      .map((n) => {
        const checked = (base.weekdays || []).includes(n) ? "checked" : "";
        return `<label class="check-chip"><input type="checkbox" name="wd" value="${n}" ${checked} /><span>${WEEKDAYS[n]}</span></label>`;
      })
      .join("");
    openModal(`
      <h3>${existing ? "일정 수정" : ev.kind === "todo" ? "할 일 추가" : "일정 추가"}</h3>
      <form id="event-form" class="stack" action="#" method="post">
        <input type="hidden" name="id" value="${existing ? existing.id : ""}" />
        <input type="hidden" name="kind" value="${ev.kind}" />
        <input type="hidden" name="occurrenceDate" value="${occDate}" />
        ${
          recurring
            ? `<div class="scope-box">
                <p class="hint scope-title">반복 일정입니다. 적용 범위를 선택하세요.</p>
                <label class="scope-option"><input type="radio" name="scope" value="one" checked /><span>이 일정만 (${occDate})</span></label>
                <label class="scope-option"><input type="radio" name="scope" value="all" /><span>반복 전체</span></label>
              </div>`
            : `<input type="hidden" name="scope" value="all" />`
        }
        <label>제목 <input name="title" required value="${ev.title || ""}" placeholder="예: 영어 학원, 숙제" /></label>
        <label>가족
          <select name="memberId">
            ${allowedMembers
              .map(
                (m) =>
                  `<option value="${m.id}" ${m.id === ev.memberId ? "selected" : ""}>${esc(memberOptionLabel(m))}</option>`
              )
              .join("")}
          </select>
        </label>
        <div class="row-2">
          <label>시작일 <input type="date" name="date" required value="${startDateVal}" /></label>
          <label id="end-date-wrap" style="${recurring ? "display:none" : ""}">종료일
            <input type="date" name="endDate" value="${endDateVal || startDateVal}" />
          </label>
        </div>
        <p class="hint" id="end-date-hint" style="${recurring ? "display:none" : ""}">종료일을 시작일보다 뒤로 두면 그 기간 동안 표시됩니다.</p>
        <label class="check-row">
          <input type="checkbox" name="allDay" ${ev.allDay ? "checked" : ""} />
          <span>하루 종일 (시간 없이)</span>
        </label>
        <div class="row-2" id="time-fields" style="${ev.allDay ? "display:none" : ""}">
          <label>시작 <input type="time" name="startTime" value="${ev.startTime || "09:00"}" /></label>
          <label>종료 <input type="time" name="endTime" value="${ev.endTime || "10:00"}" /></label>
        </div>
        <div id="series-fields" style="${recurring ? "display:none" : ""}">
          <label>반복
            <select name="repeat">
              <option value="none" ${base.repeat === "none" ? "selected" : ""}>없음</option>
              <option value="daily" ${base.repeat === "daily" ? "selected" : ""}>매일</option>
              <option value="weekly" ${base.repeat === "weekly" ? "selected" : ""}>매주 (요일 선택)</option>
              <option value="monthly" ${base.repeat === "monthly" ? "selected" : ""}>매월 같은 날</option>
            </select>
          </label>
          <div id="weekday-wrap" style="${base.repeat === "weekly" ? "" : "display:none"}">
            <div class="weekdays-pick">${weekdayChecks}</div>
          </div>
          <label id="repeat-until-wrap" style="${base.repeat === "none" ? "display:none" : ""}">반복 종료일
            <input type="date" name="repeatUntil" value="${base.repeatUntil || ""}" />
          </label>
        </div>
        <label>메모 <textarea name="note" rows="2">${ev.note || ""}</textarea></label>
        <div class="modal-actions">
          ${
            existing
              ? recurring
                ? `<button class="danger" type="button" id="delete-event-one">이 날만 삭제</button>
                   <button class="danger" type="button" id="delete-event-all">전체 삭제</button>`
                : `<button class="danger" type="button" id="delete-event-all">삭제</button>`
              : ""
          }
          <button type="button" id="cancel-modal">취소</button>
          <button class="primary" type="button" id="save-event">저장</button>
        </div>
      </form>
    `);
  }

  function readEventFields(form) {
    const fd = new FormData(form);
    const date = fd.get("date");
    let endDate = String(fd.get("endDate") || "").trim();
    const repeat = fd.get("repeat") || "none";
    if (repeat !== "none") endDate = "";
    else if (!endDate || endDate < date) endDate = date;
    if (endDate === date) endDate = "";
    return {
      title: String(fd.get("title")).trim(),
      memberId: fd.get("memberId"),
      date,
      endDate,
      allDay: fd.get("allDay") === "on",
      startTime: fd.get("startTime"),
      endTime: fd.get("endTime"),
      repeat,
      weekdays: [...form.querySelectorAll("[name=wd]:checked")].map((el) => Number(el.value)),
      repeatUntil: fd.get("repeatUntil") || "",
      note: String(fd.get("note") || ""),
    };
  }

  function saveEventFromForm(form) {
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const id = fd.get("id");
    const scope = fd.get("scope") || "all";
    const occurrenceDate = fd.get("occurrenceDate") || fd.get("date");
    const fields = readEventFields(form);
    const existing = id ? state.events.find((x) => x.id === id) : null;
    if (!canEditEvent(fields.memberId)) {
      return toast("이 가족의 일정·할 일은 추가하거나 수정할 수 없어요.");
    }
    if (existing) {
      const existingOcc = getOccurrence(existing, parseYmd(occurrenceDate));
      if (!canEditEvent(existingOcc.memberId)) {
        return toast("이 일정은 수정할 권한이 없어요.");
      }
    }

    if (existing && isRecurring(existing) && scope === "one") {
      existing.excludeDates = existing.excludeDates || [];
      existing.overrides = existing.overrides || {};
      const targetDate = fields.date;
      if (targetDate !== occurrenceDate) {
        if (!existing.excludeDates.includes(occurrenceDate)) existing.excludeDates.push(occurrenceDate);
        delete existing.overrides[occurrenceDate];
        if (existing.doneDates && existing.doneDates[occurrenceDate]) {
          existing.doneDates[targetDate] = existing.doneDates[occurrenceDate];
          delete existing.doneDates[occurrenceDate];
        }
      }
      // If editing a generated occurrence on a date that still comes from series rule,
      // override that date. Also exclude if the base series would still show old date when moved.
      existing.overrides[targetDate] = {
        title: fields.title,
        memberId: fields.memberId,
        allDay: fields.allDay,
        startTime: fields.startTime,
        endTime: fields.endTime,
        note: fields.note,
      };
      existing.updatedAt = new Date().toISOString();
      // When date unchanged, keep occurrence in series with override only (don't exclude).
      // When date changed, old date excluded above; new date may also match series — override covers it.
      state.selected = parseYmd(targetDate);
      save();
      closeModal();
      render();
      toast("이 일정만 수정했습니다.");
      return;
    }

    const payload = {
      id: id || uid(),
      kind: fd.get("kind"),
      ...fields,
      doneDates: (existing && existing.doneDates) || {},
      excludeDates: scope === "all" && fields.repeat === "none" ? [] : (existing && existing.excludeDates) || [],
      overrides: scope === "all" && fields.repeat === "none" ? {} : (existing && existing.overrides) || {},
      updatedAt: new Date().toISOString(),
    };
    if (existing && existing.gcalId) payload.gcalId = existing.gcalId;
    if (existing && existing.gcalImported) payload.gcalImported = true;
    if (existing && existing.gcalSyncedAt) payload.gcalSyncedAt = existing.gcalSyncedAt;
    if (existing && scope === "all" && fields.repeat !== "none") {
      // Keep exceptions when editing the whole series template.
      payload.excludeDates = existing.excludeDates || [];
      payload.overrides = existing.overrides || {};
    }
    const idx = state.events.findIndex((x) => x.id === payload.id);
    if (idx >= 0) state.events[idx] = payload;
    else state.events.push(payload);
    state.selected = parseYmd(payload.date);
    save();
    closeModal();
    render();
    toast("저장했습니다.");
  }

  async function deleteEventOccurrence(scope) {
    const form = document.getElementById("event-form");
    if (!form) return;
    const fd = new FormData(form);
    const id = fd.get("id");
    const occurrenceDate = fd.get("occurrenceDate") || fd.get("date");
    const existing = state.events.find((x) => x.id === id);
    if (!existing) return;
    const occ = getOccurrence(existing, parseYmd(occurrenceDate));
    if (!canEditEvent(occ.memberId)) {
      return toast("이 일정은 삭제할 권한이 없어요.");
    }

    if (scope === "one" && isRecurring(existing)) {
      existing.excludeDates = existing.excludeDates || [];
      if (!existing.excludeDates.includes(occurrenceDate)) existing.excludeDates.push(occurrenceDate);
      if (existing.overrides) delete existing.overrides[occurrenceDate];
      save();
      closeModal();
      render();
      toast("이 날 일정만 삭제했습니다.");
      return;
    }

    state.events = state.events.filter((ev) => ev.id !== id);
    save();
    closeModal();
    render();
    toast(isRecurring(existing) ? "반복 일정을 모두 삭제했습니다." : "일정을 지웠습니다.");
  }

  async function saveStampFromForm(form) {
    if (!canManageAllowance()) return toast("용돈 도장은 아빠·엄마만 찍을 수 있어요.");
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const draft = {
      id: uid(),
      date: fd.get("date"),
      memberId: fd.get("memberId"),
      categoryId: fd.get("categoryId"),
      note: String(fd.get("note") || ""),
    };
    setPreferredMemberId(draft.memberId);
    state.stamps.push(draft);
    state.selected = parseYmd(draft.date);
    save();
    closeModal();
    render();
    toast("도장을 찍었습니다.");
  }

  function stampForm(presetMember, presetCat) {
    if (!canManageAllowance()) return toast("용돈 도장은 아빠·엄마만 찍을 수 있어요.");
    const defaultKid = getPreferredMemberId(ALLOWANCE_MEMBERS);
    openModal(`
      <h3>용돈 찍기</h3>
      <form id="stamp-form" class="stack" action="#" method="post">
        <label>날짜 <input type="date" name="date" required value="${ymd(state.selected)}" /></label>
        <label>가족
          <select name="memberId">
            ${ALLOWANCE_MEMBERS.map((m) => `<option value="${m.id}" ${m.id === (presetMember || defaultKid) ? "selected" : ""}>${m.name} (${m.role})</option>`).join("")}
          </select>
        </label>
        <label>항목
          <select name="categoryId">
            ${state.categories.map((c) => `<option value="${c.id}" ${c.id === (presetCat || state.categories[0]?.id) ? "selected" : ""}>${c.emoji} ${c.name}</option>`).join("")}
          </select>
        </label>
        <label>메모 (기타일 때 유용) <input name="note" placeholder="예: 장보기 도와줌" /></label>
        <div class="modal-actions">
          <button type="button" id="cancel-modal">취소</button>
          <button class="primary" type="button" id="save-stamp">도장 찍기</button>
        </div>
      </form>
    `);
  }

  function shiftPeriod(dir) {
    const d = new Date(state.cursor);
    if (state.tab !== "calendar" || state.calView === "month") d.setMonth(d.getMonth() + dir);
    else if (state.calView === "week") d.setDate(d.getDate() + 7 * dir);
    else d.setDate(d.getDate() + dir);
    state.cursor = startOfDay(d);
    if (state.tab === "calendar" && state.calView !== "day") {
      /* keep selected if still visible; otherwise follow cursor */
    }
    if (state.calView === "day") state.selected = state.cursor;
    render();
  }

  async function goToTab(next) {
    if (!TABS.includes(next)) return;
    if (next === "settings" && !canAccessSettings()) {
      toast("설정은 관리자만 들어갈 수 있어요.");
      return;
    }
    state.tab = next;
    if (next === "game") {
      if (state.pokeSession.phase === "playing") {
        clearPokeTimer();
        clearPokeAdvance();
        state.pokeSession.phase = "setup";
        state.pokeSession.round = 0;
        state.pokeSession.score = 0;
        state.pokeSession.wrongCount = 0;
        state.pokeGame.id = null;
      }
      if (state.timesSession.phase === "playing") {
        clearTimesTimer();
        clearTimesAdvance();
        state.timesSession.phase = "setup";
        state.timesSession.round = 0;
        state.timesSession.score = 0;
        state.timesSession.wrongCount = 0;
        state.timesGame.answer = null;
      }
      if (state.mathSession.phase === "playing") {
        clearMathTimer();
        clearMathAdvance();
        state.mathSession.phase = "setup";
        state.mathSession.round = 0;
        state.mathSession.score = 0;
        state.mathSession.wrongCount = 0;
        state.mathGame.answer = null;
        state.mathGame.stageUp = null;
      }
      if (state.oxSession.phase === "playing") {
        clearOxTimer();
        clearOxAdvance();
        state.oxSession.phase = "setup";
        state.oxSession.round = 0;
        state.oxSession.score = 0;
        state.oxSession.wrongCount = 0;
        state.oxGame.answer = null;
        state.oxGame.question = "";
        state.oxGame.stageUp = null;
      }
      if (state.typeSession.phase === "playing") {
        clearTypeTimer();
        state.typeSession.phase = "setup";
        state.typeSession.errors = 0;
        state.typeSession.score = 0;
        state.typeGame.startedAt = 0;
      }
      state.activeGame = null;
    }
    render();
    window.scrollTo(0, 0);
  }

  function navIcon(name) {
    return `<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">${NAV_ICONS[name] || ""}</svg>`;
  }

  function renderDrawerUser() {
    const box = $("#drawer-user");
    if (!box) return;
    const me = currentUser();
    if (!me) {
      box.innerHTML = "";
      return;
    }
    const roleLabel = isAdminUser() ? "관리자" : me.role;
    box.innerHTML = `
      <div class="drawer-user-info">
        <span class="dot" style="background:${me.color}"></span>
        <span>${esc(me.name)}</span>
        <span class="drawer-user-role">${esc(roleLabel)}</span>
      </div>
      <button type="button" id="logout-btn" class="drawer-logout-btn">로그아웃</button>`;
  }

  function renderNav() {
    const tabs = $(".tabs");
    if (tabs) {
      tabs.innerHTML = NAV_ITEMS.filter((it) => !it.drawerOnly)
        .map((it) => `<button class="tab" data-tab="${it.tab}" type="button">${navIcon(it.tab)}<span>${it.label}</span></button>`)
        .join("");
    }
    const drawer = $("#drawer-nav");
    if (drawer) {
      const visibleItems = NAV_ITEMS.filter((it) => it.tab !== "settings" || canAccessSettings());
      drawer.innerHTML = visibleItems
        .map(
          (it) =>
            `${it.drawerOnly ? '<hr class="drawer-divider" />' : ""}<button type="button" class="drawer-item" data-go-tab="${it.tab}">${navIcon(it.tab)}<span>${it.label}</span></button>`
        )
        .join("");
    }
    renderDrawerUser();
  }

  function openDrawer() {
    const d = $("#nav-drawer");
    if (!d) return;
    d.hidden = false;
    requestAnimationFrame(() => d.classList.add("is-open"));
  }

  function closeDrawer() {
    const d = $("#nav-drawer");
    if (!d || d.hidden) return;
    d.classList.remove("is-open");
    setTimeout(() => {
      if (!d.classList.contains("is-open")) d.hidden = true;
    }, 220);
  }

  function loginFromForm(form) {
    const fd = new FormData(form);
    const userId = String(fd.get("userId") || "").trim();
    const password = String(fd.get("password") || "").trim();
    const autoLogin = fd.get("autoLogin") === "on";
    const errorEl = $("#login-error");
    const account = authenticateAccount(userId, password);
    if (!account) {
      if (errorEl) {
        errorEl.textContent = !userId || !password ? "아이디와 비밀번호를 모두 입력해 주세요." : "아이디 또는 비밀번호가 맞지 않아요.";
        errorEl.hidden = false;
      }
      const pwInput = form.querySelector('[name="password"]');
      if (pwInput) {
        pwInput.value = "";
        pwInput.focus();
      }
      return;
    }
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
    persistAuthSession(account.memberId, autoLogin);
    syncDefaultGamePlayers();
    renderNav();
    const splash = $("#splash");
    if (splash) splash.classList.add("is-leaving");
    setTimeout(() => document.documentElement.classList.add("started"), 450);
    goToTab("home");
    const me = currentUser();
    toast(isAdminUser() ? `관리자 ${me.name}님, 반가워요!` : `${me.name}(${me.role})님, 반가워요!`);
  }

  function logoutUser() {
    closeDrawer();
    closeModal();
    persistAuthSession("", false);
    state.tab = "home";
    renderNav();
    render();
    const splash = $("#splash");
    if (splash) splash.classList.remove("is-leaving");
    document.documentElement.classList.remove("started");
    const form = $("#login-form");
    if (form) {
      const pw = form.querySelector('[name="password"]');
      if (pw) pw.value = "";
      const err = $("#login-error");
      if (err) {
        err.textContent = "";
        err.hidden = true;
      }
      const idInput = form.querySelector('[name="userId"]');
      if (idInput) requestAnimationFrame(() => idInput.focus());
    }
    toast("로그아웃했습니다.");
  }

  function bind() {
    const on = (sel, event, handler) => {
      const el = typeof sel === "string" ? document.querySelector(sel) : sel;
      if (!el) return;
      el.addEventListener(event, handler);
    };

    on(".tabs", "click", (e) => {
      const tab = e.target.closest(".tab");
      if (tab) goToTab(tab.dataset.tab);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    on("#prev-period", "click", () => shiftPeriod(-1));
    on("#next-period", "click", () => shiftPeriod(1));
    on("#today-btn", "click", () => {
      state.cursor = startOfDay(new Date());
      state.selected = state.cursor;
      render();
    });
    on(".view-switch", "click", (e) => {
      const btn = e.target.closest("[data-cal-view]");
      if (!btn) return;
      state.calView = btn.dataset.calView;
      if (state.calView === "day") state.cursor = state.selected;
      render();
    });
    on("#add-todo-list-btn", "click", () => eventForm(null, "todo"));
    on("#add-stamp-btn", "click", () => stampForm());
    on("#add-post-btn", "click", () => postForm(false));
    on("#ask-gemini-btn", "click", () => postForm(true));
    on("#todo-today-btn", "click", () => {
      state.cursor = startOfDay(new Date());
      state.selected = state.cursor;
      state.todoFutureExtra = 0;
      render();
    });
    document.body.addEventListener("click", (e) => {
      if (e.target.id === "todo-show-more") {
        state.todoFutureExtra = (state.todoFutureExtra || 0) + TODO_MORE_STEP;
        render();
      }
    });

    on("#type-filters", "change", (e) => {
      const id = e.target.dataset.type;
      if (!id) return;
      state.typeFilter[id] = e.target.checked;
      render();
    });

    document.body.addEventListener("change", (e) => {
      if (e.target.name === "photos" && e.target.closest("#post-form")) {
        queueTalkPhotos(e.target);
      }
      if (e.target.name === "charLook" && e.target.closest("#intro-settings-form")) {
        const next = e.target.value === "classic" ? "classic" : "styled";
        if (state.charLook !== next) {
          state.charLook = next;
          save();
          applyHomeArt();
          if (state.tab === "intro") renderIntro();
          toast(next === "classic" ? "원래 그림으로 되돌렸어요." : "안경·실버 그림으로 바꿨어요.");
        }
        return;
      }
      const id = e.target.dataset.member;
      if (id) {
        state.memberFilter[id] = e.target.checked;
        render();
        return;
      }
      if (e.target.closest("#meal-form")?.querySelector('[name="date"]') === e.target) {
        fillMealForm(parseYmd(e.target.value));
      }
    });

    document.body.addEventListener("click", async (e) => {
      const photoOpen = e.target.closest(".talk-photo-open");
      if (photoOpen) {
        await openTalkPhoto(photoOpen);
        return;
      }
      if (e.target.id === "photo-viewer-download") {
        await downloadTalkPhoto();
        return;
      }
      if (e.target.id === "photo-viewer-close") {
        closeTalkPhoto();
        return;
      }
      const cell = e.target.closest("#calendar-root [data-date], .week-day-card[data-date], .day-cell[data-date]");
      if (cell && !e.target.closest("button") && !e.target.closest("input") && !e.target.closest(".todo-day")) {
        state.selected = parseYmd(cell.dataset.date);
        if (state.calView === "day") state.cursor = state.selected;
        const openModalDetail = state.tab === "calendar";
        render();
        if (openModalDetail) {
          try {
            await openDayDetailModal(state.selected);
          } catch (err) {
            toast(err.message || "날짜 상세를 열지 못했어요.");
          }
        }
        return;
      }
      if (e.target.id === "panel-add-event") eventForm(null, "schedule");
      if (e.target.id === "panel-add-todo") eventForm(null, "todo");
      if (e.target.id === "panel-add-stamp") stampForm();
      if (e.target.id === "goto-meal-settings") {
        if (!canAccessSettings()) return toast("설정은 관리자만 들어갈 수 있어요.");
        closeModal();
        state.tab = "settings";
        render();
        fillMealForm(state.selected);
        document.getElementById("meal-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (e.target.id === "save-meals") {
        const form = document.getElementById("meal-form");
        if (form) saveMealsFromForm(form);
      }
      if (e.target.id === "refresh-school-lunch") {
        await ensureSchoolLunches(state.selected || state.cursor, true);
        fillMealForm(state.selected || new Date());
        if (state.schoolLunchMeta.error) toast(state.schoolLunchMeta.error);
        else toast("신서초 급식을 불러왔어요.");
        if (state.tab === "settings") renderSettings();
      }
      if (e.target.id === "save-event") {
        const form = document.getElementById("event-form");
        if (form) saveEventFromForm(form);
      }
      if (e.target.id === "save-stamp") {
        const form = document.getElementById("stamp-form");
        if (form) saveStampFromForm(form);
      }
      if (e.target.id === "save-post") {
        const form = document.getElementById("post-form");
        if (form) await savePostFromForm(form);
      }
      const geminiRetry = e.target.closest("[data-gemini-retry]");
      if (geminiRetry) replyAsGemini(geminiRetry.dataset.geminiRetry, "retry");
      if (e.target.id === "save-weather") {
        const regionSel = $("#weather-region");
        const keyInput = $("#weather-service-key");
        if (regionSel) {
          try {
            localStorage.setItem(WEATHER_REGION_KEY, regionSel.value);
          } catch (_) {
            /* ignore */
          }
        }
        if (keyInput) {
          try {
            localStorage.setItem(WEATHER_KEY_STORAGE, keyInput.value.trim());
          } catch (_) {
            /* ignore */
          }
        }
        toast("날씨 설정을 저장했어요.");
        ensureWeather(true);
      }
      if (e.target.id === "refresh-weather") {
        ensureWeather(true);
        toast("날씨를 다시 불러오는 중이에요.");
      }
      if (e.target.id === "poke-start-session") {
        const form = document.getElementById("poke-setup-form");
        if (!form) return;
        const fd = new FormData(form);
        startPokeSession(fd.get("playerId") || "jaesang", fd.get("customName"));
      }
      if (e.target.id === "poke-retry-btn") loadRandomPokemon();
      if (e.target.id === "poke-back-setup" || e.target.id === "poke-play-again") resetPokeToSetup();
      if (e.target.id === "poke-open-rank" || e.target.closest(".poke-open-rank-btn")) openPokeRankModal();
      const pokeChoice = e.target.closest("[data-poke-choice]");
      if (pokeChoice) pickPokeChoice(pokeChoice.dataset.pokeChoice);
      if (e.target.id === "game-back-menu" || e.target.id === "game-back-menu-times" || e.target.id === "game-back-menu-math" || e.target.id === "game-back-menu-ox" || e.target.id === "game-back-menu-type") {
        setActiveGame(null);
      }
      const gamePick = e.target.closest("[data-game]");
      if (gamePick && (gamePick.classList.contains("game-menu-btn") || gamePick.classList.contains("game-pick-btn"))) {
        setActiveGame(gamePick.dataset.game);
      }
      if (e.target.id === "times-start-session") {
        const form = document.getElementById("times-setup-form");
        if (!form) return;
        const fd = new FormData(form);
        startTimesSession(fd.get("playerId") || "jaesang", fd.get("customName"));
      }
      if (e.target.id === "times-back-setup" || e.target.id === "times-play-again") resetTimesToSetup();
      if (e.target.id === "times-open-rank" || e.target.closest(".times-open-rank-btn")) openTimesRankModal();
      const timesChoice = e.target.closest("[data-times-choice]");
      if (timesChoice) pickTimesChoice(timesChoice.dataset.timesChoice);
      if (e.target.id === "math-start-session") {
        const form = document.getElementById("math-setup-form");
        if (!form) return;
        const fd = new FormData(form);
        startMathSession(fd.get("playerId") || "jaesang", fd.get("customName"));
      }
      if (e.target.id === "math-play-again") resetMathToSetup();
      if (e.target.id === "math-open-rank" || e.target.closest(".math-open-rank-btn")) openMathRankModal();
      const mathChoice = e.target.closest("[data-math-choice]");
      if (mathChoice) pickMathChoice(mathChoice.dataset.mathChoice);
      const introCard = e.target.closest("[data-intro-card]");
      if (introCard) {
        const id = introCard.dataset.introCard;
        if (petById(id)) openPetWeightModal(id);
        else openPersonProfile(id);
      }
      const goTab = e.target.closest("[data-go-tab]");
      if (goTab) {
        closeDrawer();
        goToTab(goTab.dataset.goTab);
      }
      if (e.target.closest("[data-drawer-open]")) openDrawer();
      if (e.target.closest("[data-drawer-close]")) closeDrawer();
      if (e.target.closest("#logout-btn")) {
        logoutUser();
        return;
      }
      if (e.target.id === "save-pet-weight") {
        const form = document.getElementById("pet-weight-form");
        if (form) savePetWeightFromForm(form);
      }
      const delWeight = e.target.closest("[data-del-weight]");
      if (delWeight) deletePetWeight(delWeight.dataset.delWeight);
      if (e.target.id === "save-intro") saveIntroSettings();
      if (e.target.id === "ox-start-session") {
        const form = document.getElementById("ox-setup-form");
        if (!form) return;
        const fd = new FormData(form);
        startOxSession(fd.get("playerId") || "jaesang", fd.get("customName"));
      }
      if (e.target.id === "ox-retry-btn") loadOxQuestion();
      if (e.target.id === "ox-back-setup" || e.target.id === "ox-play-again") resetOxToSetup();
      if (e.target.id === "ox-open-rank" || e.target.closest(".ox-open-rank-btn")) openOxRankModal();
      if (e.target.id === "type-start-session") {
        const form = document.getElementById("type-setup-form");
        if (!form) return;
        const fd = new FormData(form);
        startTypeSession(fd.get("playerId") || "jaesang", fd.get("customName"));
      }
      if (e.target.id === "type-play-again") startTypeSession(state.typeSession.playerId, state.typeSession.playerName);
      if (e.target.id === "type-open-rank" || e.target.closest(".type-open-rank-btn")) openTypeRankModal();
      const oxChoice = e.target.closest("[data-ox-choice]");
      if (oxChoice) pickOxChoice(oxChoice.dataset.oxChoice);
      if (e.target.id === "save-rates") {
        const form = document.getElementById("rates-form");
        if (form) saveCategoriesFromForm(form);
      }
      if (e.target.id === "add-category") {
        const form = document.getElementById("rates-form");
        if (!form) return;
        const rows = [...form.querySelectorAll(".cat-edit-row")];
        state.categories = rows.map((row) => ({
          id: row.dataset.catId || uid(),
          emoji: String(row.querySelector('[name="emoji"]')?.value || "⭐").trim() || "⭐",
          name: String(row.querySelector('[name="name"]')?.value || "").trim() || "새 항목",
        }));
        state.rates = Object.fromEntries(
          rows.map((row, i) => {
            const id = state.categories[i].id;
            return [id, Number(row.querySelector('[name="rate"]')?.value || 0)];
          })
        );
        state.todoRate = readTodoRateFromForm(form);
        const id = `cat_${uid().replace(/-/g, "").slice(0, 8)}`;
        state.categories.push({ id, name: "새 항목", emoji: "⭐" });
        state.rates[id] = 500;
        renderSettings();
        const lastName = document.querySelector("#rates-form .cat-edit-row:last-of-type .cat-name");
        if (lastName) {
          lastName.focus();
          lastName.select();
        }
      }
      const delCat = e.target.closest("[data-del-cat]");
      if (delCat) {
        const id = delCat.dataset.delCat;
        const cat = categoryById(id);
        const used = state.stamps.some((s) => s.categoryId === id);
        const msg = used
          ? `"${cat.name}" 항목을 삭제할까요? 이미 찍힌 도장은 남겨 두고, 목록에서만 빠집니다.`
          : `"${cat.name}" 항목을 삭제할까요?`;
        if (!window.confirm(msg)) return;
        const form = document.getElementById("rates-form");
        if (form) {
          const draft = collectCategoriesFromForm(form);
          if (draft) {
            state.categories = draft.categories;
            state.rates = draft.rates;
          }
        }
        state.categories = state.categories.filter((c) => c.id !== id);
        delete state.rates[id];
        if (!state.categories.length) {
          state.categories = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
          state.rates = { ...DEFAULT_RATES };
        }
        save();
        render();
        toast("항목을 삭제했습니다.");
      }
      if (e.target.id === "cancel-modal") {
        closeModal();
      }
      if (e.target.id === "delete-event" || e.target.id === "delete-event-all") {
        await deleteEventOccurrence("all");
      }
      if (e.target.id === "delete-event-one") {
        await deleteEventOccurrence("one");
      }
      const edit = e.target.closest("[data-edit-event]");
      if (edit) {
        const ev = state.events.find((x) => x.id === edit.dataset.editEvent);
        if (ev) eventForm(ev, ev.kind, edit.dataset.occurrenceDate || ymd(state.selected));
      }
      const delStamp = e.target.closest("[data-del-stamp]");
      if (delStamp) {
        if (!canManageAllowance()) return toast("용돈 도장은 아빠·엄마만 취소할 수 있어요.");
        state.stamps = state.stamps.filter((s) => s.id !== delStamp.dataset.delStamp);
        save();
        render();
        toast("도장을 취소했습니다.");
      }
      const delPost = e.target.closest("[data-del-post]");
      if (delPost) {
        const removed = state.posts.find((p) => p.id === delPost.dataset.delPost);
        if (!removed) return;
        if (!canDeletePost(removed)) return toast("본인이 쓴 글만 삭제할 수 있어요.");
        state.posts = state.posts.filter((p) => p.id !== delPost.dataset.delPost);
        save();
        render();
        toast("글을 삭제했습니다.");
        deleteTalkImageFiles(removed?.images);
        return;
      }
      const delComment = e.target.closest("[data-del-comment]");
      if (delComment) {
        const post = state.posts.find((p) => p.id === delComment.dataset.postId);
        if (post) {
          const target = (post.comments || []).find((c) => c.id === delComment.dataset.delComment);
          if (!target) return;
          if (!canDeleteComment(target)) return toast("본인이 쓴 댓글만 삭제할 수 있어요.");
          post.comments = (post.comments || []).filter((c) => c.id !== delComment.dataset.delComment);
          save();
          render();
          toast("댓글을 삭제했습니다.");
        }
        return;
      }
      const stampNav = e.target.closest("[data-stamp-nav]");
      if (stampNav) {
        const dir = Number(stampNav.dataset.dir) || 0;
        if (stampNav.dataset.stampNav === "week") {
          state.stampWeekCursor = addDays(state.stampWeekCursor, dir * 7);
        } else {
          state.stampMonthCursor = new Date(
            state.stampMonthCursor.getFullYear(),
            state.stampMonthCursor.getMonth() + dir,
            1
          );
        }
        renderStampBoard();
        return;
      }

      const stampToday = e.target.closest("[data-stamp-today]");
      if (stampToday) {
        if (stampToday.dataset.stampToday === "week") {
          state.stampWeekCursor = startOfDay(new Date());
        } else {
          state.stampMonthCursor = startOfDay(new Date());
        }
        renderStampBoard();
        return;
      }

      const quick = e.target.closest("[data-quick-stamp]");
      if (quick) stampForm(quick.dataset.quickStamp, quick.dataset.cat);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("#photo-viewer") && !$("#photo-viewer").hidden) {
        e.preventDefault();
        closeTalkPhoto();
      }
    });

    document.body.addEventListener("input", (e) => {
      if (e.target.closest("#login-form")) {
        const err = $("#login-error");
        if (err && !err.hidden) {
          err.textContent = "";
          err.hidden = true;
        }
      }
    });
    document.body.addEventListener("change", (e) => {
      const box = e.target.closest("[data-toggle-todo]");
      if (!box) return;
      const ev = state.events.find((x) => x.id === box.dataset.toggleTodo);
      if (!ev) return;
      const occ = getOccurrence(ev, parseYmd(box.dataset.date));
      if (!canToggleTodo(occ.memberId)) {
        box.checked = !box.checked;
        return toast("본인 할 일만 완료 체크할 수 있어요.");
      }
      ev.doneDates = ev.doneDates || {};
      if (box.checked) ev.doneDates[box.dataset.date] = ymd(new Date());
      else delete ev.doneDates[box.dataset.date];
      ev.updatedAt = new Date().toISOString();
      save();
      render();
      if (document.querySelector(".day-modal")) openDayDetailModal(state.selected);
    });

    $("#modal-backdrop").addEventListener("click", (e) => {
      if (e.target === $("#modal-backdrop")) {
        closeModal();
      }
    });

    document.body.addEventListener("change", (e) => {
      if (e.target.name === "playerId" && e.target.closest("#poke-setup-form")) {
        state.pokeSession.playerId = e.target.value;
        const wrap = $("#poke-other-wrap");
        if (wrap) wrap.style.display = e.target.value === "other" ? "" : "none";
      }
      if (e.target.name === "playerId" && e.target.closest("#times-setup-form")) {
        state.timesSession.playerId = e.target.value;
        const wrap = $("#times-other-wrap");
        if (wrap) wrap.style.display = e.target.value === "other" ? "" : "none";
      }
      if (e.target.name === "playerId" && e.target.closest("#math-setup-form")) {
        state.mathSession.playerId = e.target.value;
        const wrap = $("#math-other-wrap");
        if (wrap) wrap.style.display = e.target.value === "other" ? "" : "none";
      }
      if (e.target.name === "playerId" && e.target.closest("#ox-setup-form")) {
        state.oxSession.playerId = e.target.value;
        const wrap = $("#ox-other-wrap");
        if (wrap) wrap.style.display = e.target.value === "other" ? "" : "none";
      }
      if (e.target.name === "playerId" && e.target.closest("#type-setup-form")) {
        state.typeSession.playerId = e.target.value;
        const wrap = $("#type-other-wrap");
        if (wrap) wrap.style.display = e.target.value === "other" ? "" : "none";
      }
      if (e.target.name === "allDay") {
        const wrap = $("#time-fields");
        if (wrap) wrap.style.display = e.target.checked ? "none" : "";
      }
      if (e.target.name === "repeat") {
        const weekdayWrap = $("#weekday-wrap");
        const untilWrap = $("#repeat-until-wrap");
        const endDateWrap = $("#end-date-wrap");
        const endDateHint = $("#end-date-hint");
        const untilInput = document.querySelector("#event-form [name=repeatUntil]");
        const dateInput = document.querySelector("#event-form [name=date]");
        const eventId = document.querySelector("#event-form [name=id]")?.value;
        if (weekdayWrap) weekdayWrap.style.display = e.target.value === "weekly" ? "" : "none";
        if (untilWrap) untilWrap.style.display = e.target.value === "none" ? "none" : "";
        if (endDateWrap) endDateWrap.style.display = e.target.value === "none" ? "" : "none";
        if (endDateHint) endDateHint.style.display = e.target.value === "none" ? "" : "none";
        if (untilInput && e.target.value !== "none") {
          // 새 일정이거나 종료일이 비어 있으면 기본 +3개월
          if (!eventId || !untilInput.value) {
            untilInput.value = addMonthsYmd(dateInput?.value || ymd(state.selected), 3);
          }
        }
      }
      if (e.target.name === "date") {
        const endInput = document.querySelector("#event-form [name=endDate]");
        if (endInput && endInput.value && endInput.value < e.target.value) endInput.value = e.target.value;
      }
      if (e.target.name === "scope") {
        const seriesFields = $("#series-fields");
        const endDateWrap = $("#end-date-wrap");
        const endDateHint = $("#end-date-hint");
        const dateInput = document.querySelector("#event-form [name=date]");
        const endInput = document.querySelector("#event-form [name=endDate]");
        const occInput = document.querySelector("#event-form [name=occurrenceDate]");
        const repeatSelect = document.querySelector("#event-form [name=repeat]");
        const id = document.querySelector("#event-form [name=id]")?.value;
        const existing = state.events.find((x) => x.id === id);
        if (seriesFields) seriesFields.style.display = e.target.value === "all" ? "" : "none";
        if (dateInput && occInput) {
          if (e.target.value === "all" && existing) dateInput.value = existing.date;
          else dateInput.value = occInput.value;
        }
        const repeatVal = repeatSelect?.value || existing?.repeat || "none";
        const showEnd = e.target.value === "all" && repeatVal === "none";
        if (endDateWrap) endDateWrap.style.display = showEnd ? "" : "none";
        if (endDateHint) endDateHint.style.display = showEnd ? "" : "none";
        if (showEnd && endInput && existing?.endDate) endInput.value = existing.endDate;
      }
    });

    document.addEventListener("submit", async (e) => {
      const formId = e.target && e.target.id;
      const isComment = e.target && e.target.classList && e.target.classList.contains("comment-form");
      if (!["login-form", "event-form", "stamp-form", "rates-form", "post-form", "pet-weight-form", "intro-settings-form", "type-setup-form"].includes(formId) && !isComment) return;
      e.preventDefault();
      if (formId === "login-form") {
        loginFromForm(e.target);
        return;
      }
      if (formId === "event-form") {
        saveEventFromForm(e.target);
      }
      if (formId === "stamp-form") {
        saveStampFromForm(e.target);
      }
      if (formId === "post-form") {
        await savePostFromForm(e.target);
      }
      if (formId === "pet-weight-form") savePetWeightFromForm(e.target);
      if (formId === "intro-settings-form") saveIntroSettings();
      if (formId === "type-setup-form") {
        const fd = new FormData(e.target);
        startTypeSession(fd.get("playerId") || "jaesang", fd.get("customName"));
      }
      if (isComment) {
        saveCommentFromForm(e.target);
      }
      if (e.target.id === "rates-form") {
        saveCategoriesFromForm(e.target);
      }
    }, true);
  }

  window.FamilyHubGcalHost = {
    ready() {
      return !isFirebaseConfigured() || state.cloudHydrated;
    },
    events() {
      return state.events;
    },
    memberName(id) {
      return memberById(id)?.name || "";
    },
    memberTag(id) {
      return memberById(id)?.shortName || "";
    },
    saveQuiet: saveQuietFromGcal,
    setSyncing(on) {
      if (on) state.gcalSyncing = true;
      else if (!gcalHoldSyncing) state.gcalSyncing = false;
    },
    toast,
    refresh() {
      render();
    },
    newId: uid,
  };

  function warmWeatherCache() {
    const region = getWeatherRegion();
    const cached = loadWeatherCache(region.id);
    if (!cached?.byDate) return;
    state.weatherByDate = cached.byDate;
    state.weatherMeta = { source: cached.source || "", label: region.label, error: "" };
  }

  function warmSchoolLunchCache() {
    const cached = loadSchoolLunchCache();
    if (!cached?.byDate || !Object.keys(cached.byDate).length) return;
    state.schoolLunches = { ...state.schoolLunches, ...cached.byDate };
    state.schoolLunchMeta = {
      loading: false,
      error: "",
      school: cached.school || getSchoolMealConfig().name,
      range: cached.range || "",
    };
  }

  syncDefaultGamePlayers();
  hydrateLocalRanks();
  warmWeatherCache();
  warmSchoolLunchCache();
  renderNav();
  bind();
  connectFirebase();
  const cachedFamily = readFamilyCache();
  if (cachedFamily) applyRemoteData(cachedFamily, { fromCache: true });
  else render();
  initCloud();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        /* ignore SW errors on file:// */
      });
    });
  }
})();
