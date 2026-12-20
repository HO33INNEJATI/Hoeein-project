
const translations = {
  fa: {
    name: "حسین",
    home: "خانه",
    about: "درباره من",
    interests: "علایق",
    projects: "پروژه‌ها",
    hello: "سلام، من",
    am: "هستم.",
    welcome: "به فضای شخصی من خوش آمدید",
    subtitle: "علاقه‌مند به تکنولوژی، طراحی و برنامه‌نویسی",
    intro: "فضایی برای نمایش علایق، ایده‌ها و مسیر خلاقانه من.",
    discover: "بیشتر درباره من",
    seeProjects: "مشاهده پروژه‌ها",
    creative: "ذهن خلاق",
    who: "معرفی کوتاه",
    aboutTitle: "همیشه در حال یادگیری و ساختن",
    aboutText: "من حسین هستم و به تکنولوژی، برنامه‌نویسی، طراحی و یادگیری موضوعات جدید علاقه دارم. دوست دارم ایده‌هایم را به پروژه‌های واقعی تبدیل کنم.",
    curious: "کنجکاو و یادگیرنده",
    ambitious: "هدفمند و آینده‌نگر",
    interestDescription: "موضوعاتی که دوست دارم کشف کنم و درباره‌شان یاد بگیرم.",
    searchInterest: "جست‌وجوی علاقه...",
    customInterest: "علاقه دلخواه...",
    add: "افزودن",
    availableInterests: "علایق پیشنهادی",
    chooseHint: "برای انتخاب کلیک کن",
    selectedInterests: "انتخاب‌های من",
    clearAll: "پاک کردن همه",
    projectOne: "ساخت فضای شخصی با طراحی مدرن و امکانات تعاملی.",
    projectTwo: "ایده‌های خلاقانه در طراحی و ساخت محتوای بصری.",
    projectThree: "ایده‌ها و پروژه‌هایی که در آینده توسعه می‌دهم.",
    tasks: "برنامه روزانه",
    taskDescription: "کارهای خودت را بنویس و پیشرفتت را دنبال کن.",
    taskPlaceholder: "کار جدید را بنویس...",
    addTask: "افزودن کار",
    weatherTitle: "آب‌وهوای شهر",
    cityPlaceholder: "نام شهر را وارد کن",
    checkWeather: "بررسی آب‌وهوا",
    weatherDefault: "نام شهر را وارد کن تا وضعیت هوا نمایش داده شود.",
    rights: "تمامی حقوق محفوظ است.",
    madeWith: "ساخته شده با علاقه و خلاقیت",
    empty: "موردی پیدا نشد.",
    emptySelected: "هنوز علاقه‌ای انتخاب نکرده‌ای.",
    emptyTasks: "هنوز کاری اضافه نکرده‌ای.",
    completed: "انجام‌شده",
    remaining: "باقی‌مانده",
    loading: "در حال دریافت اطلاعات...",
    cityError: "شهر موردنظر پیدا نشد.",
    weatherError: "دریافت اطلاعات آب‌وهوا ناموفق بود.",
    weatherClear: "آسمان صاف",
    weatherCloudy: "نیمه‌ابری",
    weatherFog: "مه‌آلود",
    weatherRain: "بارانی",
    weatherSnow: "برفی",
    weatherStorm: "طوفانی",
    categories: [
      "همه", "تکنولوژی", "برنامه‌نویسی", "ورزش",
      "سرگرمی", "خودرو", "هنر و طراحی", "علم و یادگیری"
    ]
  },

  en: {
    name: "Hossein",
    home: "Home",
    about: "About Me",
    interests: "Interests",
    projects: "Projects",
    hello: "Hello, I'm",
    am: ".",
    welcome: "Welcome to my personal space",
    subtitle: "Interested in technology, design and programming",
    intro: "A space to showcase my interests, ideas and creative journey.",
    discover: "Discover More",
    seeProjects: "View Projects",
    creative: "Creative Mind",
    who: "A little introduction",
    aboutTitle: "Always learning and creating",
    aboutText: "I'm Hossein. I'm interested in technology, programming, design and learning new things. I enjoy turning my ideas into real projects.",
    curious: "Curious and always learning",
    ambitious: "Ambitious and future-focused",
    interestDescription: "Things I enjoy exploring and learning about.",
    searchInterest: "Search interests...",
    customInterest: "Your own interest...",
    add: "Add",
    availableInterests: "Suggested Interests",
    chooseHint: "Click to select",
    selectedInterests: "My Selections",
    clearAll: "Clear All",
    projectOne: "Building a personal space with modern design and interactive features.",
    projectTwo: "Creative ideas in design and visual content creation.",
    projectThree: "Ideas and projects I plan to develop in the future.",
    tasks: "Daily Planner",
    taskDescription: "Write your tasks and track your progress.",
    taskPlaceholder: "Write a new task...",
    addTask: "Add Task",
    weatherTitle: "City Weather",
    cityPlaceholder: "Enter a city name",
    checkWeather: "Check Weather",
    weatherDefault: "Enter a city to see its weather.",
    rights: "All rights reserved.",
    madeWith: "Made with passion and creativity",
    empty: "Nothing found.",
    emptySelected: "You haven't selected any interests yet.",
    emptyTasks: "You haven't added any tasks yet.",
    completed: "Completed",
    remaining: "Remaining",
    loading: "Loading information...",
    cityError: "City not found.",
    weatherError: "Unable to get weather information.",
    weatherClear: "Clear sky",
    weatherCloudy: "Partly cloudy",
    weatherFog: "Foggy",
    weatherRain: "Rainy",
    weatherSnow: "Snowy",
    weatherStorm: "Stormy",
    categories: [
      "All", "Technology", "Programming", "Sports",
      "Entertainment", "Cars", "Art & Design", "Science & Learning"
    ]
  }
};

// فهرست علایق
const interestData = [
  {
    category: 1,
    fa: ["هوش مصنوعی", "کامپیوتر", "موبایل", "اینترنت", "رباتیک", "امنیت سایبری", "گجت‌ها", "تکنولوژی آینده"],
    en: ["Artificial Intelligence", "Computers", "Smartphones", "Internet", "Robotics", "Cybersecurity", "Gadgets", "Future Technology"]
  },
  {
    category: 2,
    fa: ["جاوااسکریپت", "HTML", "CSS", "پایتون", "طراحی وب", "اپلیکیشن‌سازی", "توسعه نرم‌افزار", "گیت‌هاب"],
    en: ["JavaScript", "HTML", "CSS", "Python", "Web Design", "App Development", "Software Development", "GitHub"]
  },
  {
    category: 3,
    fa: ["فوتبال", "بدنسازی", "شنا", "بسکتبال", "والیبال", "فرمول یک", "تنیس", "ورزش‌های الکترونیکی"],
    en: ["Football", "Fitness", "Swimming", "Basketball", "Volleyball", "Formula 1", "Tennis", "Esports"]
  },
  {
    category: 4,
    fa: ["بازی کامپیوتری", "ماینکرفت", "فیلم", "سینما", "موسیقی", "سفر", "بازی موبایل", "عکاسی"],
    en: ["PC Gaming", "Minecraft", "Movies", "Cinema", "Music", "Travel", "Mobile Games", "Photography"]
  },
  {
    category: 5,
    fa: ["مرسدس بنز", "بی‌ام‌و", "پورشه", "لامبورگینی", "خودروهای اسپرت", "خودروهای کلاسیک", "تیونینگ", "خودروهای برقی"],
    en: ["Mercedes-Benz", "BMW", "Porsche", "Lamborghini", "Sports Cars", "Classic Cars", "Car Tuning", "Electric Cars"]
  },
  {
    category: 6,
    fa: ["گرافیک", "فتوشاپ", "پاورپوینت", "طراحی رابط کاربری", "طراحی لوگو", "تدوین ویدیو", "انیمیشن", "طراحی سه‌بعدی"],
    en: ["Graphic Design", "Photoshop", "PowerPoint", "UI Design", "Logo Design", "Video Editing", "Animation", "3D Design"]
  },
  {
    category: 7,
    fa: ["ریاضیات", "فیزیک", "نجوم", "روان‌شناسی", "زبان انگلیسی", "تاریخ", "اقتصاد", "کتاب‌خوانی"],
    en: ["Mathematics", "Physics", "Astronomy", "Psychology", "English", "History", "Economics", "Reading"]
  }
];

// ذخیره امن اطلاعات
function loadData(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

let language = localStorage.getItem("language") || "fa";
let activeCategory = 0;

let selectedInterests = loadData("selectedInterests", []);
let customInterests = loadData("customInterests", []);
let tasks = loadData("tasks", []);

// Supabase: فقط کلید عمومی (Publishable) در مرورگر قرار می‌گیرد.
const SUPABASE_URL = "https://aukjyougbhedmkuccdxl.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_SQrhUKQTzfIEJJLAMDXf7g_OUfq7tpI";
const SETTINGS_KEY = "portfolio_settings";
const supabaseClient = window.supabase?.createClient
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

let isAdmin = false;
let currentAdminUser = null;
let themeColor = localStorage.getItem("themeColor") || "#c5c6c8";
let remoteSaveTimer = null;

function t(key) {
  return translations[language][key] ?? key;
}

function saveData() {
  localStorage.setItem("selectedInterests", JSON.stringify(selectedInterests));
  localStorage.setItem("customInterests", JSON.stringify(customInterests));
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("language", language);
  localStorage.setItem("themeColor", themeColor);

  // تغییرات فقط برای مدیر تأییدشده به دیتابیس فرستاده می‌شود.
  if (isAdmin && supabaseClient) {
    clearTimeout(remoteSaveTimer);
    remoteSaveTimer = setTimeout(saveSettingsToSupabase, 450);
  }
}

function getSettingsPayload() {
  return {
    selectedInterests,
    customInterests,
    tasks,
    language,
    themeColor
  };
}

async function saveSettingsToSupabase() {
  if (!isAdmin || !supabaseClient) return;

  const { error } = await supabaseClient
    .from("site_settings")
    .upsert({ key: SETTINGS_KEY, value: getSettingsPayload() }, { onConflict: "key" });

  if (error) {
    console.error("Supabase settings save error:", error.message);
    showAdminMessage("ذخیره در سرور انجام نشد: " + error.message, "error");
  } else {
    showAdminMessage("تغییرات با موفقیت در سرور ذخیره شد.", "success");
  }
}

async function loadSettingsFromSupabase() {
  if (!supabaseClient) return false;

  const { data, error } = await supabaseClient
    .from("site_settings")
    .select("value")
    .eq("key", SETTINGS_KEY)
    .maybeSingle();

  if (error) {
    console.error("Supabase settings load error:", error.message);
    return false;
  }

  const settings = data?.value;
  if (!settings || typeof settings !== "object") return false;

  if (Array.isArray(settings.selectedInterests)) selectedInterests = settings.selectedInterests;
  if (Array.isArray(settings.customInterests)) customInterests = settings.customInterests;
  if (Array.isArray(settings.tasks)) tasks = settings.tasks;
  if (settings.language === "fa" || settings.language === "en") language = settings.language;
  if (typeof settings.themeColor === "string" && /^#[0-9a-f]{6}$/i.test(settings.themeColor)) {
    themeColor = settings.themeColor;
  }

  localStorage.setItem("selectedInterests", JSON.stringify(selectedInterests));
  localStorage.setItem("customInterests", JSON.stringify(customInterests));
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("language", language);
  localStorage.setItem("themeColor", themeColor);
  return true;
}

function showAdminMessage(message, type = "") {
  const target = document.getElementById("adminMessage");
  if (!target) return;
  target.textContent = message;
  target.className = "admin-message" + (type ? " " + type : "");
}

function setAdminMode(enabled, user = null) {
  isAdmin = Boolean(enabled);
  currentAdminUser = isAdmin ? user : null;
  document.body.classList.toggle("admin-mode", isAdmin);

  const modal = document.getElementById("adminModal");
  const form = document.getElementById("adminLoginForm");
  const logout = document.getElementById("adminLogoutBtn");
  const submit = document.getElementById("adminSubmitBtn");
  const password = document.getElementById("adminPassword");
  const loginButton = document.getElementById("adminLoginBtn");
  const colorPicker = document.getElementById("themeColor");

  if (colorPicker) colorPicker.disabled = !isAdmin;
  if (form) form.hidden = isAdmin;
  if (logout) logout.hidden = !isAdmin;
  if (submit) submit.hidden = isAdmin;
  if (password) password.value = "";
  if (loginButton) loginButton.textContent = isAdmin ? "مدیریت فعال" : "مدیریت";

  document.querySelectorAll(".admin-only").forEach(element => {
    element.hidden = !isAdmin;
  });

  renderInterests();
  renderTasks();
  if (isAdmin) showAdminMessage("ورود مدیر با موفقیت انجام شد.", "success");
}

function openAdminModal() {
  const modal = document.getElementById("adminModal");
  if (!modal) return;
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  showAdminMessage(isAdmin ? "حساب مدیر فعال است." : "برای ورود، ایمیل و رمز عبور حساب مدیر را وارد کن.");
}

function closeAdminModal() {
  const modal = document.getElementById("adminModal");
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
}

async function verifyAdmin(user) {
  if (!user || !supabaseClient) return false;

  // جدول admin_users طبق ساختار فعلی فقط user_id دارد.
  const { data, error } = await supabaseClient
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Admin verification error:", error.message);
    return false;
  }
  return Boolean(data?.user_id);
}

async function initializeSupabase() {
  if (!supabaseClient) {
    showAdminMessage("اتصال Supabase بارگذاری نشد. اتصال اینترنت و اسکریپت Supabase را بررسی کن.", "error");
    return;
  }

  const hasRemoteSettings = await loadSettingsFromSupabase();

  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session?.user) {
    const allowed = await verifyAdmin(session.user);
    if (allowed) {
      setAdminMode(true, session.user);
      if (!hasRemoteSettings) await saveSettingsToSupabase();
    } else {
      await supabaseClient.auth.signOut();
      setAdminMode(false);
    }
  }

  const picker = document.getElementById("themeColor");
  if (picker) picker.value = themeColor;
  applyColor(themeColor);
  applyLanguage();
}

async function handleAdminLogin(event) {
  event.preventDefault();
  if (!supabaseClient) {
    showAdminMessage("اتصال Supabase در دسترس نیست.", "error");
    return;
  }

  const email = document.getElementById("adminEmail")?.value.trim();
  const password = document.getElementById("adminPassword")?.value;
  const submit = document.getElementById("adminSubmitBtn");
  if (!email || !password) return;

  if (submit) {
    submit.disabled = true;
    submit.textContent = "در حال بررسی...";
  }
  showAdminMessage("در حال ورود امن...");

  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) {
    showAdminMessage("ورود ناموفق بود. ایمیل یا رمز عبور را بررسی کن.", "error");
  } else {
    const allowed = await verifyAdmin(data.user);
    if (!allowed) {
      await supabaseClient.auth.signOut();
      setAdminMode(false);
      showAdminMessage("این حساب دسترسی مدیر ندارد.", "error");
    } else {
      setAdminMode(true, data.user);
      const hasRemoteSettings = await loadSettingsFromSupabase();
      if (!hasRemoteSettings) await saveSettingsToSupabase();
      const picker = document.getElementById("themeColor");
      if (picker) picker.value = themeColor;
      applyColor(themeColor);
      applyLanguage();
    }
  }

  if (submit) {
    submit.disabled = false;
    submit.textContent = "ورود امن";
  }
}

async function handleAdminLogout() {
  if (supabaseClient) await supabaseClient.auth.signOut();
  setAdminMode(false);
  closeAdminModal();
  showAdminMessage("از حساب مدیر خارج شدی.");
}

// تغییر زبان
function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  const button = document.getElementById("languageBtn");

  if (button) {
    button.textContent = language === "fa" ? "EN" : "FA";
  }

  renderCategories();
  renderInterests();
  renderTasks();
  updateClock();
}

function changeLanguage() {
  language = language === "fa" ? "en" : "fa";
  localStorage.setItem("language", language);
  saveData();
  applyLanguage();
}

// تغییر رنگ
function applyColor(color) {
  document.documentElement.style.setProperty("--primary", color);
}

function setupColorPicker() {
  const picker = document.getElementById("themeColor");
  if (!picker) return;

  picker.value = themeColor;
  picker.disabled = !isAdmin;
  applyColor(themeColor);

  picker.addEventListener("input", event => {
    if (!isAdmin) return;
    themeColor = event.target.value;
    applyColor(themeColor);
    saveData();
  });
}

// ساخت فهرست همه علایق
function getAllInterests() {
  const items = [];

  interestData.forEach(group => {
    group.fa.forEach((fa, index) => {
      items.push({
        fa,
        en: group.en[index],
        category: group.category
      });
    });
  });

  customInterests.forEach(item => {
    items.push({
      ...item,
      category: 0,
      custom: true
    });
  });

  return items;
}

// دسته‌بندی‌ها
function renderCategories() {
  const container = document.getElementById("interestCategories");
  if (!container) return;

  container.innerHTML = "";

  translations[language].categories.forEach((category, index) => {
    const button = document.createElement("button");

    button.textContent = category;

    if (activeCategory === index) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      activeCategory = index;
      renderCategories();
      renderInterests();
    });

    container.appendChild(button);
  });
}

// نمایش علایق
function renderInterests() {
  const container = document.getElementById("interestsList");
  const search = document.getElementById("interestSearch");

  if (!container) return;

  container.innerHTML = "";

  const query = search?.value.trim().toLowerCase() || "";

  let items = getAllInterests();

  if (activeCategory !== 0) {
    items = items.filter(item =>
      item.custom || item.category === activeCategory
    );
  }

  items = items.filter(item => {
    const name = language === "fa" ? item.fa : item.en;
    return name.toLowerCase().includes(query);
  });

  if (items.length === 0) {
    container.textContent = t("empty");
  }

  items.forEach(item => {
    const name = language === "fa" ? item.fa : item.en;
    const button = document.createElement("button");

    button.className = "interest-tag";
    button.disabled = !isAdmin;
    button.title = isAdmin ? "" : (language === "fa" ? "فقط مدیر می‌تواند تغییر دهد" : "Only the admin can edit");

    const selected = selectedInterests.includes(item.fa);

    button.textContent = selected ? "✓ " + name : "+ " + name;

    if (selected) button.classList.add("selected");

    button.addEventListener("click", () => {
      if (selectedInterests.includes(item.fa)) {
        selectedInterests = selectedInterests.filter(
          value => value !== item.fa
        );
      } else {
        selectedInterests.push(item.fa);
      }

      saveData();
      renderInterests();
    });

    container.appendChild(button);
  });

  renderSelectedInterests();
}

// نمایش انتخاب‌ها
function renderSelectedInterests() {
  const container = document.getElementById("selectedInterestsList");
  const count = document.getElementById("interestCount");

  if (!container) return;

  container.innerHTML = "";

  if (count) count.textContent = selectedInterests.length;

  if (selectedInterests.length === 0) {
    container.textContent = t("emptySelected");
    return;
  }

  selectedInterests.forEach(value => {
    const item = getAllInterests().find(x => x.fa === value);
    const name = language === "fa" ? value : (item?.en || value);

    const button = document.createElement("button");
    button.className = "interest-tag selected";
    button.disabled = !isAdmin;
    button.textContent = "✓ " + name;

    button.addEventListener("click", () => {
      selectedInterests = selectedInterests.filter(x => x !== value);
      saveData();
      renderInterests();
    });

    container.appendChild(button);
  });
}

// اضافه کردن علاقه دلخواه
function addCustomInterest() {
  if (!isAdmin) return;
  const input = document.getElementById("interestInput");
  if (!input) return;

  const value = input.value.trim();
  if (!value) return;

  const existing = getAllInterests().find(item =>
    item.fa.toLowerCase() === value.toLowerCase() ||
    item.en.toLowerCase() === value.toLowerCase()
  );

  const faValue = existing ? existing.fa : value;

  if (!existing) {
    customInterests.push({
      fa: value,
      en: value
    });
  }

  if (!selectedInterests.includes(faValue)) {
    selectedInterests.push(faValue);
  }

  input.value = "";
  activeCategory = 0;

  saveData();
  renderCategories();
  renderInterests();
}

function clearInterests() {
  if (!isAdmin) return;
  selectedInterests = [];
  saveData();
  renderInterests();
}

// کارهای روزانه
function addTask() {
  if (!isAdmin) return;
  const input = document.getElementById("taskInput");
  if (!input) return;

  const value = input.value.trim();
  if (!value) return;

  tasks.push({
    id: Date.now(),
    text: value,
    done: false
  });

  input.value = "";
  saveData();
  renderTasks();
}

function renderTasks() {
  const container = document.getElementById("taskList");
  const summary = document.getElementById("taskSummary");
  const progress = document.getElementById("taskProgressBar");

  if (!container) return;

  container.innerHTML = "";

  if (tasks.length === 0) {
    container.textContent = t("emptyTasks");
  }

  tasks.forEach(task => {
    const item = document.createElement("div");
    item.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.disabled = !isAdmin;

    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveData();
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    if (task.done) text.classList.add("completed");

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×";
    remove.title = language === "fa" ? "حذف" : "Delete";
    remove.disabled = !isAdmin;

    remove.addEventListener("click", () => {
      tasks = tasks.filter(x => x.id !== task.id);
      saveData();
      renderTasks();
    });

    item.append(checkbox, text, remove);
    container.appendChild(item);
  });

  const completed = tasks.filter(task => task.done).length;
  const remaining = tasks.length - completed;

  if (summary) {
    summary.textContent =
      `${t("completed")}: ${completed} | ${t("remaining")}: ${remaining}`;
  }

  if (progress) {
    const percentage = tasks.length
      ? completed / tasks.length * 100
      : 0;

    progress.style.width = percentage + "%";
  }
}

// ساعت و تاریخ
function updateClock() {
  const clock = document.getElementById("clock");
  const date = document.getElementById("date");

  const now = new Date();

  if (clock) {
    clock.textContent = now.toLocaleTimeString(
      language === "fa" ? "fa-IR" : "en-US"
    );
  }

  if (date) {
    date.textContent = now.toLocaleDateString(
      language === "fa" ? "fa-IR" : "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric"
      }
    );
  }
}

// آب‌وهوا
function weatherDescription(code) {
  if (code === 0) return t("weatherClear");
  if (code <= 3) return t("weatherCloudy");
  if (code <= 48) return t("weatherFog");
  if (code <= 67 || (code >= 80 && code <= 82)) return t("weatherRain");
  if (code <= 77) return t("weatherSnow");
  return t("weatherStorm");
}

async function getWeather() {
  const input = document.getElementById("cityInput");
  const temp = document.getElementById("weatherTemp");
  const description = document.getElementById("weatherDescription");

  if (!input || !temp || !description) return;

  const city = input.value.trim();

  if (!city) {
    description.textContent = t("cityError");
    return;
  }

  description.textContent = t("loading");
  temp.textContent = "--°C";

  try {
    const geoURL =
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) +
      "&count=1&language=en&format=json";

    const geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) throw new Error("NETWORK");

    const geoData = await geoResponse.json();

    if (!geoData.results?.length) {
      throw new Error("CITY");
    }

    const place = geoData.results[0];

    const weatherURL =
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}` +
      `&longitude=${place.longitude}&current=temperature_2m,weather_code`;

    const weatherResponse = await fetch(weatherURL);

    if (!weatherResponse.ok) throw new Error("NETWORK");

    const weatherData = await weatherResponse.json();

    temp.textContent =
      Math.round(weatherData.current.temperature_2m) + "°C";

    description.textContent =
      weatherDescription(weatherData.current.weather_code);

  } catch (error) {
    temp.textContent = "--°C";

    description.textContent =
      error.message === "CITY"
        ? t("cityError")
        : t("weatherError");
  }
}

// راه‌اندازی
 document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("languageBtn")
    ?.addEventListener("click", changeLanguage);

  document.getElementById("addInterestBtn")
    ?.addEventListener("click", addCustomInterest);

  document.getElementById("clearInterests")
    ?.addEventListener("click", clearInterests);

  document.getElementById("addTaskBtn")
    ?.addEventListener("click", addTask);

  document.getElementById("weatherBtn")
    ?.addEventListener("click", getWeather);

  document.getElementById("interestSearch")
    ?.addEventListener("input", renderInterests);

  document.getElementById("interestInput")
    ?.addEventListener("keydown", event => {
      if (event.key === "Enter") addCustomInterest();
    });

  document.getElementById("taskInput")
    ?.addEventListener("keydown", event => {
      if (event.key === "Enter") addTask();
    });

  document.getElementById("adminLoginBtn")
    ?.addEventListener("click", openAdminModal);
  document.getElementById("closeAdminModal")
    ?.addEventListener("click", closeAdminModal);
  document.querySelector("[data-close-admin]")
    ?.addEventListener("click", closeAdminModal);
  document.getElementById("adminLoginForm")
    ?.addEventListener("submit", handleAdminLogin);
  document.getElementById("adminLogoutBtn")
    ?.addEventListener("click", handleAdminLogout);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeAdminModal();
  });

  document.querySelector(".custom-interest")?.classList.add("admin-only");
  document.getElementById("clearInterests")?.classList.add("admin-only");
  document.querySelector(".task-entry")?.classList.add("admin-only");
  document.querySelector(".color-picker")?.classList.add("admin-only");

  setupColorPicker();
  setAdminMode(false);
  applyLanguage();
  updateClock();
  await initializeSupabase();
  setInterval(updateClock, 1000);
});
