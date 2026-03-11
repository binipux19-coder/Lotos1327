"use client";

import { useState, useEffect, useRef } from "react";
import {
  calculateCurrentWeek,
  calculateDueDate,
  calculateLmpFromDueDate,
  getDaysUntilDue,
  getProgressPercent,
  getWeekData,
  formatDate,
  medicalReminders,
  vitamins,
  symptomsList,
  moodOptions,
  DailyMoodEntry,
  MoodLevel,
  mozRecommendations,
  MOZRecommendation,
} from "@/lib/pregnancyData";

import MozTab from "@/components/MozTab";

// ─── PDF Generation ─────────────────────────────────────────────────────────────────

async function generatePDFReport(user: User, userData: UserData, currentWeek: number): Promise<void> {
  // Dynamic import для уникнення SSR проблем
  const jsPDFModule = await import("jspdf");
  const jsPDF = jsPDFModule.default;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  // Header
  doc.setFontSize(20);
  doc.setTextColor(219, 39, 119); // pink-500
  doc.text("Медичний звіт вагітності", pageWidth / 2, y, { align: "center" });
  y += 15;

  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text(`Ім'я: ${user.name}`, 20, y);
  y += 8;
  doc.text(`Email: ${user.email}`, 20, y);
  y += 8;
  doc.text(`Дата створення: ${new Date().toLocaleDateString('uk-UA')}`, 20, y);
  y += 15;

  // Pregnancy Info
  doc.setFontSize(14);
  doc.setTextColor(0);
  doc.text("Інформація про вагітність", 20, y);
  y += 10;

  doc.setFontSize(11);
  doc.setTextColor(60);
  if (userData.lmpDate) {
    doc.text(`Тиждень вагітності: ${currentWeek}`, 20, y);
    y += 7;
    doc.text(`Дата останньої менструації: ${userData.lmpDate}`, 20, y);
    y += 7;
    const dueDate = calculateDueDate(userData.lmpDate);
    doc.text(`Очікувана дата пологів: ${formatDate(dueDate)}`, 20, y);
    y += 7;
    doc.text(`Днів до пологів: ${getDaysUntilDue(userData.lmpDate)}`, 20, y);
    y += 10;
  }

  // Mood Summary
  if (userData.moodEntries && userData.moodEntries.length > 0) {
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Історія настрою", 20, y);
    y += 10;

    doc.setFontSize(10);
    doc.setTextColor(60);
    const recentMoods = userData.moodEntries.slice(-10);
    recentMoods.forEach(entry => {
      const moodLabel = moodOptions.find(m => m.level === entry.mood)?.label || entry.mood;
      doc.text(`${entry.date}: ${moodLabel} (енергія: ${entry.energyLevel}/5)`, 20, y);
      y += 6;
      if (entry.symptoms.length > 0) {
        doc.text(`  Симптоми: ${entry.symptoms.join(', ')}`, 20, y);
        y += 6;
      }
      if (entry.notes) {
        doc.text(`  Нотатки: ${entry.notes.substring(0, 50)}...`, 20, y);
        y += 6;
      }
    });
    y += 5;
  }

  // Kick Sessions
  if (userData.kickSessions && userData.kickSessions.length > 0) {
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Спостереження за рухами плода", 20, y);
    y += 10;

    doc.setFontSize(10);
    doc.setTextColor(60);
    const recentKicks = userData.kickSessions.slice(-5);
    recentKicks.forEach(session => {
      doc.text(`${session.date}: ${session.kicks} рухів за ${session.duration} хв`, 20, y);
      y += 6;
    });
    y += 5;
  }

  // Checklist Progress
  if (userData.checklist && userData.checklist.length > 0) {
    const checked = userData.checklist.filter(i => i.checked).length;
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Готовність до пологів", 20, y);
    y += 10;

    doc.setFontSize(10);
    doc.setTextColor(60);
    doc.text(`Виконано: ${checked} / ${userData.checklist.length} (${Math.round((checked/userData.checklist.length)*100)}%)`, 20, y);
    y += 10;
  }

  // Footer
  doc.setFontSize(9);
  doc.setTextColor(150);
  doc.text("Згенеровано додатком МамаТрекер", pageWidth / 2, 280, { align: "center" });

  // Save
  doc.save(`mama-tracker-report-${new Date().toISOString().split('T')[0]}.pdf`);
}

// ─── Browser Notifications ────────────────────────────────────────────────────────

function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!("Notification" in window)) {
    console.log("This browser does not support notifications");
    return Promise.resolve("denied");
  }
  return Notification.requestPermission();
}

function scheduleNotification(title: string, body: string, delayMs: number): void {
  if (Notification.permission === "granted") {
    setTimeout(() => {
      new Notification(title, {
        body,
        icon: "/favicon.ico",
        badge: "/favicon.ico",
      });
    }, delayMs);
  }
}

// ─── Types ───────────────────────────────────────────────────────────────────

interface User {
  email: string;
  password: string;
  name: string;
  isPremium: boolean;
}

interface UserData {
  lmpDate: string;
  mode: "pregnancy" | "postpartum";
  postpartumDate?: string;
  kickSessions: KickSession[];
  checklist: ChecklistItem[];
  postpartumLog: PostpartumEntry[];
  photos: string[];
  customReminders: CustomReminder[];
  moodEntries: DailyMoodEntry[];
  notificationSettings: NotificationSettings;
}

interface NotificationSettings {
  enabled: boolean;
  dailyReminder: boolean;
  dailyReminderTime: string;
  kickReminder: boolean;
}

interface KickSession {
  id: string;
  date: string;
  kicks: number;
  duration: number; // minutes
  startTime: string;
}

interface ChecklistItem {
  id: string;
  category: string;
  text: string;
  checked: boolean;
}

interface PostpartumEntry {
  id: string;
  type: "feeding" | "sleep" | "diaper" | "mood";
  time: string;
  note?: string;
  duration?: number;
}

interface CustomReminder {
  id: string;
  title: string;
  date: string;
  time: string;
  type: string;
}

// ─── Default Checklist ───────────────────────────────────────────────────────

const defaultChecklist: ChecklistItem[] = [
  // Документи
  { id: "d1", category: "Документи", text: "Паспорт та ІПН", checked: false },
  { id: "d2", category: "Документи", text: "Обмінна карта вагітної", checked: false },
  { id: "d3", category: "Документи", text: "Поліс медичного страхування", checked: false },
  { id: "d4", category: "Документи", text: "Направлення до пологового будинку", checked: false },
  // Для мами
  { id: "m1", category: "Для мами", text: "Нічна сорочка для пологів (2 шт)", checked: false },
  { id: "m2", category: "Для мами", text: "Халат та тапочки", checked: false },
  { id: "m3", category: "Для мами", text: "Прокладки після пологів (великі)", checked: false },
  { id: "m4", category: "Для мами", text: "Одноразові труси (5-7 шт)", checked: false },
  { id: "m5", category: "Для мами", text: "Бюстгальтер для годування (2 шт)", checked: false },
  { id: "m6", category: "Для мами", text: "Засоби гігієни (зубна щітка, шампунь)", checked: false },
  { id: "m7", category: "Для мами", text: "Телефон та зарядний пристрій", checked: false },
  { id: "m8", category: "Для мами", text: "Їжа та вода для пологів", checked: false },
  // Для малюка
  { id: "b1", category: "Для малюка", text: "Боді (3-5 шт, розмір 50-56)", checked: false },
  { id: "b2", category: "Для малюка", text: "Повзунки (3-5 шт)", checked: false },
  { id: "b3", category: "Для малюка", text: "Шапочки (2-3 шт)", checked: false },
  { id: "b4", category: "Для малюка", text: "Шкарпетки (3-4 пари)", checked: false },
  { id: "b5", category: "Для малюка", text: "Пелюшки (5-10 шт)", checked: false },
  { id: "b6", category: "Для малюка", text: "Підгузки (1 упаковка, розмір 1)", checked: false },
  { id: "b7", category: "Для малюка", text: "Вологі серветки для немовлят", checked: false },
  { id: "b8", category: "Для малюка", text: "Конверт або ковдра для виписки", checked: false },
  // Вдома
  { id: "h1", category: "Вдома", text: "Ліжечко або колиска", checked: false },
  { id: "h2", category: "Вдома", text: "Матрац та постільна білизна", checked: false },
  { id: "h3", category: "Вдома", text: "Ванночка для купання", checked: false },
  { id: "h4", category: "Вдома", text: "Термометр (кімнатний та дитячий)", checked: false },
  { id: "h5", category: "Вдома", text: "Молоковідсмоктувач", checked: false },
  { id: "h6", category: "Вдома", text: "Слінг або ерго-рюкзак", checked: false },
  { id: "h7", category: "Вдома", text: "Коляска або автокрісло", checked: false },
];

// ─── Auth Components ──────────────────────────────────────────────────────────

function AuthScreen({ onLogin }: { onLogin: (user: User) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      const users: User[] = JSON.parse(localStorage.getItem("mama_users") || "[]");
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        localStorage.setItem("mama_current_user", JSON.stringify(user));
        onLogin(user);
      } else {
        setError("Невірний email або пароль");
      }
    } else {
      if (!name.trim()) { setError("Введіть ваше ім'я"); return; }
      if (!email.includes("@")) { setError("Введіть коректний email"); return; }
      if (password.length < 6) { setError("Пароль має бути не менше 6 символів"); return; }

      const users: User[] = JSON.parse(localStorage.getItem("mama_users") || "[]");
      if (users.find(u => u.email === email)) {
        setError("Цей email вже зареєстрований");
        return;
      }

      const newUser: User = { email, password, name, isPremium: false };
      users.push(newUser);
      localStorage.setItem("mama_users", JSON.stringify(users));
      localStorage.setItem("mama_current_user", JSON.stringify(newUser));
      onLogin(newUser);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-3 float">🤰</div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
            МамаТрекер
          </h1>
          <p className="text-gray-500 mt-2">Ваш помічник під час вагітності</p>
        </div>

        <div className="card-soft p-8">
          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-full p-1 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all ${isLogin ? "tab-active" : "tab-inactive"}`}
            >
              Увійти
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all ${!isLogin ? "tab-active" : "tab-inactive"}`}
            >
              Реєстрація
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ваше ім&apos;я 👋</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Наприклад: Оленка"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email 📧</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Пароль 🔒</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Мінімум 6 символів"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm">
                ⚠️ {error}
              </div>
            )}

            <button type="submit" className="btn-primary w-full mt-2">
              {isLogin ? "Увійти ✨" : "Зареєструватися 🌸"}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-4">
            Ваші дані зберігаються локально на пристрої
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Setup Screen ─────────────────────────────────────────────────────────────

function SetupScreen({ user, onSetup }: { user: User; onSetup: (data: Partial<UserData>) => void }) {
  const [inputType, setInputType] = useState<"lmp" | "due">("lmp");
  const [dateValue, setDateValue] = useState("");
  const [mode, setMode] = useState<"pregnancy" | "postpartum">("pregnancy");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateValue) return;

    let lmpDate = dateValue;
    if (inputType === "due") {
      lmpDate = calculateLmpFromDueDate(dateValue);
    }

    if (mode === "postpartum") {
      onSetup({ mode: "postpartum", postpartumDate: dateValue, lmpDate: "" });
    } else {
      onSetup({ lmpDate, mode: "pregnancy" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🌸</div>
          <h2 className="text-2xl font-bold text-gray-800">Привіт, {user.name}! 👋</h2>
          <p className="text-gray-500 mt-1">Налаштуємо ваш трекер</p>
        </div>

        <div className="card-soft p-6">
          {/* Mode selection */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">Оберіть режим:</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setMode("pregnancy")}
                className={`p-4 rounded-2xl border-2 text-center transition-all ${
                  mode === "pregnancy" ? "border-pink-400 bg-pink-50" : "border-gray-200"
                }`}
              >
                <div className="text-3xl mb-1">🤰</div>
                <div className="text-sm font-semibold">Вагітність</div>
              </button>
              <button
                onClick={() => setMode("postpartum")}
                className={`p-4 rounded-2xl border-2 text-center transition-all ${
                  mode === "postpartum" ? "border-blue-400 bg-blue-50" : "border-gray-200"
                }`}
              >
                <div className="text-3xl mb-1">👶</div>
                <div className="text-sm font-semibold">Після пологів</div>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "pregnancy" ? (
              <>
                <div className="flex bg-gray-100 rounded-full p-1 mb-4">
                  <button
                    type="button"
                    onClick={() => setInputType("lmp")}
                    className={`flex-1 py-2 rounded-full text-xs font-semibold transition-all ${inputType === "lmp" ? "tab-active" : "tab-inactive"}`}
                  >
                    Дата менструації
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputType("due")}
                    className={`flex-1 py-2 rounded-full text-xs font-semibold transition-all ${inputType === "due" ? "tab-active" : "tab-inactive"}`}
                  >
                    Дата пологів
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {inputType === "lmp" ? "📅 Перший день останньої менструації" : "🍼 Очікувана дата пологів"}
                  </label>
                  <input
                    type="date"
                    value={dateValue}
                    onChange={e => setDateValue(e.target.value)}
                    max={inputType === "lmp" ? new Date().toISOString().split("T")[0] : undefined}
                    required
                  />
                </div>
              </>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  🍼 Дата народження малюка
                </label>
                <input
                  type="date"
                  value={dateValue}
                  onChange={e => setDateValue(e.target.value)}
                  max={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
            )}

            <button type="submit" className="btn-primary w-full">
              Почати! 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

type Tab = "home" | "calendar" | "kicks" | "checklist" | "postpartum" | "mood" | "moz" | "premium";

function loadInitialState(): { user: User | null; userData: UserData | null } {
  if (typeof window === "undefined") return { user: null, userData: null };
  const savedUser = localStorage.getItem("mama_current_user");
  if (!savedUser) return { user: null, userData: null };
  const u = JSON.parse(savedUser) as User;
  const savedData = localStorage.getItem(`mama_data_${u.email}`);
  const userData = savedData ? JSON.parse(savedData) as UserData : null;
  return { user: u, userData };
}

export default function App() {
  const [user, setUser] = useState<User | null>(() => loadInitialState().user);
  const [userData, setUserData] = useState<UserData | null>(() => loadInitialState().userData);
  const [activeTab, setActiveTab] = useState<Tab>("home");

  const saveUserData = (data: UserData) => {
    if (!user) return;
    localStorage.setItem(`mama_data_${user.email}`, JSON.stringify(data));
    setUserData(data);
  };

  const handleLogin = (u: User) => {
    setUser(u);
    const savedData = localStorage.getItem(`mama_data_${u.email}`);
    if (savedData) {
      setUserData(JSON.parse(savedData));
    }
  };

  const handleSetup = (data: Partial<UserData>) => {
    const newData: UserData = {
      lmpDate: data.lmpDate || "",
      mode: data.mode || "pregnancy",
      postpartumDate: data.postpartumDate,
      kickSessions: [],
      checklist: defaultChecklist,
      postpartumLog: [],
      photos: [],
      customReminders: [],
      moodEntries: [],
      notificationSettings: {
        enabled: false,
        dailyReminder: false,
        dailyReminderTime: "09:00",
        kickReminder: true,
      },
    };
    saveUserData(newData);
  };

  const handleLogout = () => {
    localStorage.removeItem("mama_current_user");
    setUser(null);
    setUserData(null);
  };

  if (!user) return <AuthScreen onLogin={handleLogin} />;
  if (!userData) return <SetupScreen user={user} onSetup={handleSetup} />;

  const currentWeek = userData.lmpDate ? calculateCurrentWeek(userData.lmpDate) : 0;
  const weekData = getWeekData(currentWeek);
  const dueDate = userData.lmpDate ? calculateDueDate(userData.lmpDate) : null;
  const daysLeft = userData.lmpDate ? getDaysUntilDue(userData.lmpDate) : 0;
  const progress = getProgressPercent(currentWeek);

  const tabs: { id: Tab; emoji: string; label: string }[] = [
    { id: "home", emoji: "🏠", label: "Головна" },
    { id: "calendar", emoji: "📅", label: "Календар" },
    { id: "kicks", emoji: "👣", label: "Рухи" },
    { id: "mood", emoji: "💭", label: "Самопочуття" },
    { id: "moz", emoji: "🏥", label: "МОЗ" },
    { id: userData.mode === "postpartum" ? "postpartum" : "checklist", emoji: userData.mode === "postpartum" ? "👶" : "✅", label: userData.mode === "postpartum" ? "Після пологів" : "Список" },
  ];

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-pink-100 px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤰</span>
            <span className="font-bold text-lg bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
              МамаТрекер
            </span>
          </div>
          <div className="flex items-center gap-2">
            {user.isPremium && (
              <span className="premium-badge">⭐ Преміум</span>
            )}
            <button
              onClick={handleLogout}
              className="text-gray-400 hover:text-gray-600 text-sm"
            >
              {user.name} 👤
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-lg mx-auto px-4 py-4">
        {activeTab === "home" && (
          <HomeTab
            user={user}
            userData={userData}
            currentWeek={currentWeek}
            weekData={weekData}
            dueDate={dueDate}
            daysLeft={daysLeft}
            progress={progress}
            onSwitchMode={() => {
              const newData = { ...userData, mode: userData.mode === "pregnancy" ? "postpartum" as const : "pregnancy" as const };
              saveUserData(newData);
            }}
          />
        )}
        {activeTab === "calendar" && (
          <CalendarTab
            userData={userData}
            currentWeek={currentWeek}
            onSave={saveUserData}
          />
        )}
        {activeTab === "kicks" && (
          <KicksTab userData={userData} onSave={saveUserData} />
        )}
        {activeTab === "checklist" && (
          <ChecklistTab userData={userData} onSave={saveUserData} />
        )}
        {activeTab === "postpartum" && (
          <PostpartumTab userData={userData} onSave={saveUserData} />
        )}
        {activeTab === "mood" && (
          <MoodTab userData={userData} onSave={saveUserData} />
        )}
        {activeTab === "moz" && (
          <MozTab user={user} userData={userData} currentWeek={currentWeek} onSave={saveUserData} />
        )}
        {activeTab === "premium" && (
          <PremiumTab user={user} onUpgrade={() => {
            const updatedUser = { ...user, isPremium: true };
            const users: User[] = JSON.parse(localStorage.getItem("mama_users") || "[]");
            const idx = users.findIndex(u => u.email === user.email);
            if (idx >= 0) users[idx] = updatedUser;
            localStorage.setItem("mama_users", JSON.stringify(users));
            localStorage.setItem("mama_current_user", JSON.stringify(updatedUser));
            setUser(updatedUser);
          }} />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="nav-bottom">
        <div className="max-w-lg mx-auto flex justify-around">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all ${
                activeTab === tab.id ? "text-pink-500" : "text-gray-400"
              }`}
            >
              <span className="text-xl">{tab.emoji}</span>
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

// ─── Home Tab ─────────────────────────────────────────────────────────────────

function HomeTab({
  user,
  userData,
  currentWeek,
  weekData,
  dueDate,
  daysLeft,
  progress,
  onSwitchMode,
}: {
  user: User;
  userData: UserData;
  currentWeek: number;
  weekData: ReturnType<typeof getWeekData>;
  dueDate: Date | null;
  daysLeft: number;
  progress: number;
  onSwitchMode: () => void;
}) {
  const nowMs = new Date().getTime();
  if (userData.mode === "postpartum") {
    const babyDays = userData.postpartumDate
      ? Math.floor((nowMs - new Date(userData.postpartumDate).getTime()) / (1000 * 60 * 60 * 24))
      : 0;
    const babyWeeks = Math.floor(babyDays / 7);

    return (
      <div className="space-y-4">
        <div className="week-card">
          <div className="text-5xl mb-2 float">👶</div>
          <h2 className="text-2xl font-bold text-gray-800">Малюку {babyWeeks} тижнів!</h2>
          <p className="text-gray-600">{babyDays} днів від народження</p>
        </div>

        <div className="card-soft p-4">
          <h3 className="font-bold text-gray-800 mb-3">💪 Відновлення мами</h3>
          <div className="space-y-2 text-sm text-gray-600">
            {babyDays <= 7 && <p>🌸 Перший тиждень: відпочивайте якомога більше. Тіло відновлюється після пологів.</p>}
            {babyDays > 7 && babyDays <= 42 && <p>💊 Продовжуйте приймати вітаміни для годуючих мам. Пийте достатньо води.</p>}
            {babyDays > 42 && <p>🏃‍♀️ Можна поступово починати легкі вправи. Проконсультуйтеся з лікарем.</p>}
          </div>
        </div>

        <button onClick={onSwitchMode} className="btn-secondary w-full">
          🤰 Перейти до режиму вагітності
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Greeting */}
      <div className="text-center py-2">
        <p className="text-gray-500 text-sm">Привіт, {user.name}! 💕</p>
      </div>

      {/* Week Card */}
      <div className="week-card">
        <div className="text-5xl mb-2 float">{weekData?.babyEmoji || "🤰"}</div>
        <h2 className="text-3xl font-bold text-gray-800">{currentWeek} тиждень</h2>
        <p className="text-gray-600 mt-1">
          Малюк розміром з <strong>{weekData?.babySize}</strong>
        </p>
        <div className="flex justify-center gap-4 mt-3 text-sm text-gray-500">
          <span>⚖️ {weekData?.babyWeight}</span>
          <span>📏 {weekData?.babyLength}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="card-soft p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-700">Прогрес вагітності</span>
          <span className="text-sm font-bold text-pink-500">{progress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span>1 тиждень</span>
          <span className="text-pink-500 font-semibold">
            {daysLeft > 0 ? `${daysLeft} днів до пологів` : "Час пологів!"}
          </span>
          <span>40 тижнів</span>
        </div>
        {dueDate && (
          <p className="text-center text-xs text-gray-400 mt-2">
            📅 Очікувана дата: {formatDate(dueDate)}
          </p>
        )}
      </div>

      {/* Trimester Badge */}
      <div className="flex gap-3">
        {[1, 2, 3].map(t => (
          <div
            key={t}
            className={`flex-1 p-3 rounded-2xl text-center text-sm font-semibold transition-all ${
              weekData?.trimester === t
                ? "bg-gradient-to-br from-pink-400 to-purple-400 text-white shadow-lg"
                : "bg-white text-gray-400 border border-gray-100"
            }`}
          >
            <div className="text-lg">{t === 1 ? "🌱" : t === 2 ? "🌸" : "🌺"}</div>
            <div>{t} триместр</div>
          </div>
        ))}
      </div>

      {/* Baby Development */}
      {weekData && (
        <div className="card-soft p-4">
          <h3 className="font-bold text-gray-800 mb-2">👶 Розвиток малюка</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{weekData.babyDevelopment}</p>
        </div>
      )}

      {/* Mom Changes */}
      {weekData && (
        <div className="card-soft p-4">
          <h3 className="font-bold text-gray-800 mb-2">🤰 Зміни у вашому тілі</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{weekData.momChanges}</p>
        </div>
      )}

      {/* Weekly Tip */}
      {weekData && (
        <div className="bg-gradient-to-r from-pink-50 to-blue-50 border border-pink-200 rounded-2xl p-4">
          <h3 className="font-bold text-pink-600 mb-2">💡 Порада тижня</h3>
          <p className="text-sm text-gray-700 leading-relaxed">{weekData.tip}</p>
        </div>
      )}

      {/* Vitamins */}
      <div className="card-soft p-4">
        <h3 className="font-bold text-gray-800 mb-3">💊 Вітаміни зараз</h3>
        <div className="space-y-2">
          {vitamins.slice(0, 3).map(v => (
            <div key={v.name} className="flex items-center gap-3 text-sm">
              <span className="text-xl">{v.emoji}</span>
              <div>
                <span className="font-semibold text-gray-700">{v.name}</span>
                <span className="text-gray-400 ml-2">{v.dose}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={onSwitchMode} className="btn-secondary w-full">
        👶 Перейти до режиму після пологів
      </button>
    </div>
  );
}

// ─── Calendar Tab ─────────────────────────────────────────────────────────────

function CalendarTab({
  userData,
  currentWeek,
  onSave,
}: {
  userData: UserData;
  currentWeek: number;
  onSave: (data: UserData) => void;
}) {
  const [showAddReminder, setShowAddReminder] = useState(false);
  const [newReminder, setNewReminder] = useState({ title: "", date: "", time: "09:00", type: "visit" });

  const upcomingReminders = medicalReminders
    .filter(r => r.week >= currentWeek)
    .slice(0, 5);

  const addReminder = () => {
    if (!newReminder.title || !newReminder.date) return;
    const reminder: CustomReminder = {
      id: Date.now().toString(),
      ...newReminder,
    };
    onSave({ ...userData, customReminders: [...userData.customReminders, reminder] });
    setNewReminder({ title: "", date: "", time: "09:00", type: "visit" });
    setShowAddReminder(false);
  };

  const deleteReminder = (id: string) => {
    onSave({ ...userData, customReminders: userData.customReminders.filter(r => r.id !== id) });
  };

  const typeColors: Record<string, string> = {
    visit: "",
    uzd: "uzd",
    analysis: "analysis",
    vitamin: "vitamin",
  };

  const typeEmojis: Record<string, string> = {
    visit: "👩‍⚕️",
    uzd: "🔬",
    analysis: "🩸",
    vitamin: "💊",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">📅 Календар</h2>
        <button
          onClick={() => setShowAddReminder(true)}
          className="btn-primary text-sm py-2 px-4"
        >
          + Додати
        </button>
      </div>

      {/* Upcoming medical reminders */}
      <div className="card-soft p-4">
        <h3 className="font-bold text-gray-800 mb-3">🏥 Медичні нагадування</h3>
        <div className="space-y-2">
          {upcomingReminders.map((r, i) => (
            <div key={i} className={`reminder-item ${typeColors[r.type] || ""}`}>
              <span className="text-xl">{typeEmojis[r.type]}</span>
              <div className="flex-1">
                <p className="font-semibold text-sm text-gray-800">{r.title}</p>
                <p className="text-xs text-gray-500">{r.description}</p>
              </div>
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                {r.week} тиж.
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Vitamins schedule */}
      <div className="card-soft p-4">
        <h3 className="font-bold text-gray-800 mb-3">💊 Вітаміни та добавки</h3>
        <div className="space-y-2">
          {vitamins.map(v => (
            <div key={v.name} className="reminder-item vitamin">
              <span className="text-xl">{v.emoji}</span>
              <div className="flex-1">
                <p className="font-semibold text-sm text-gray-800">{v.name}</p>
                <p className="text-xs text-gray-500">{v.dose} · {v.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom reminders */}
      {userData.customReminders.length > 0 && (
        <div className="card-soft p-4">
          <h3 className="font-bold text-gray-800 mb-3">⏰ Мої нагадування</h3>
          <div className="space-y-2">
            {userData.customReminders.map(r => (
              <div key={r.id} className="reminder-item">
                <span className="text-xl">{typeEmojis[r.type] || "📌"}</span>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-800">{r.title}</p>
                  <p className="text-xs text-gray-500">{r.date} о {r.time}</p>
                </div>
                <button
                  onClick={() => deleteReminder(r.id)}
                  className="text-gray-300 hover:text-red-400 text-lg"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Reminder Modal */}
      {showAddReminder && (
        <div className="modal-overlay" onClick={() => setShowAddReminder(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-gray-800 mb-4">➕ Нове нагадування</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Назва</label>
                <input
                  type="text"
                  value={newReminder.title}
                  onChange={e => setNewReminder({ ...newReminder, title: e.target.value })}
                  placeholder="Наприклад: Аналіз крові"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Тип</label>
                <select
                  value={newReminder.type}
                  onChange={e => setNewReminder({ ...newReminder, type: e.target.value })}
                  className="w-full p-3 border-2 border-purple-100 rounded-xl outline-none focus:border-pink-400"
                >
                  <option value="visit">👩‍⚕️ Візит до лікаря</option>
                  <option value="uzd">🔬 УЗД</option>
                  <option value="analysis">🩸 Аналізи</option>
                  <option value="vitamin">💊 Вітаміни</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Дата</label>
                  <input
                    type="date"
                    value={newReminder.date}
                    onChange={e => setNewReminder({ ...newReminder, date: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Час</label>
                  <input
                    type="time"
                    value={newReminder.time}
                    onChange={e => setNewReminder({ ...newReminder, time: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={() => setShowAddReminder(false)} className="btn-secondary flex-1">
                  Скасувати
                </button>
                <button onClick={addReminder} className="btn-primary flex-1">
                  Зберегти
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Kicks Tab ────────────────────────────────────────────────────────────────

function KicksTab({ userData, onSave }: { userData: UserData; onSave: (data: UserData) => void }) {
  const [isTracking, setIsTracking] = useState(false);
  const [currentKicks, setCurrentKicks] = useState(0);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTracking && startTime) {
      interval = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startTime.getTime()) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTracking, startTime]);

  const startSession = () => {
    setIsTracking(true);
    setCurrentKicks(0);
    setStartTime(new Date());
    setElapsed(0);
  };

  const addKick = () => {
    if (!isTracking) return;
    const newCount = currentKicks + 1;
    setCurrentKicks(newCount);
    if (newCount >= 10) {
      stopSession(newCount);
    }
  };

  const stopSession = (kicks = currentKicks) => {
    if (!startTime) return;
    const duration = Math.floor((Date.now() - startTime.getTime()) / 60000);
    const session: KickSession = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("uk-UA"),
      kicks,
      duration,
      startTime: startTime.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" }),
    };
    onSave({ ...userData, kickSessions: [session, ...userData.kickSessions].slice(0, 20) });
    setIsTracking(false);
    setCurrentKicks(0);
    setStartTime(null);
    setElapsed(0);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800">👣 Трекер рухів малюка</h2>

      <div className="card-soft p-4 text-center">
        <p className="text-sm text-gray-500 mb-4">
          Норма: 10 рухів за 2 години. Рахуйте щодня в один і той же час.
        </p>

        {!isTracking ? (
          <button onClick={startSession} className="btn-primary px-8">
            🚀 Почати рахунок
          </button>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-gray-500">⏱️ {formatTime(elapsed)}</div>

            <div className="relative">
              <button
                onClick={addKick}
                className="kick-btn mx-auto"
              >
                👣
              </button>
              <div className="absolute -top-2 -right-2 bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm mx-auto" style={{ left: "50%", transform: "translateX(20px)" }}>
                {currentKicks}
              </div>
            </div>

            <p className="text-2xl font-bold text-gray-800">{currentKicks} / 10 рухів</p>

            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${Math.min(100, currentKicks * 10)}%` }} />
            </div>

            {currentKicks >= 10 && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-green-700 text-sm">
                🎉 Чудово! 10 рухів за {formatTime(elapsed)}. Малюк активний!
              </div>
            )}

            <button onClick={() => stopSession()} className="btn-secondary">
              Зупинити сесію
            </button>
          </div>
        )}
      </div>

      {/* History */}
      {userData.kickSessions.length > 0 && (
        <div className="card-soft p-4">
          <h3 className="font-bold text-gray-800 mb-3">📊 Історія</h3>
          <div className="space-y-2">
            {userData.kickSessions.slice(0, 7).map(s => (
              <div key={s.id} className="flex items-center justify-between p-3 bg-pink-50 rounded-xl">
                <div>
                  <p className="text-sm font-semibold text-gray-800">{s.date}</p>
                  <p className="text-xs text-gray-500">Початок: {s.startTime}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-pink-500">{s.kicks} рухів</p>
                  <p className="text-xs text-gray-400">{s.duration} хв</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <h3 className="font-bold text-blue-700 mb-2">ℹ️ Коли звертатися до лікаря</h3>
        <ul className="text-sm text-blue-600 space-y-1">
          <li>• Менше 10 рухів за 2 години</li>
          <li>• Різке зменшення активності</li>
          <li>• Відсутність рухів більше 12 годин</li>
        </ul>
      </div>
    </div>
  );
}

// ─── Checklist Tab ────────────────────────────────────────────────────────────

function ChecklistTab({ userData, onSave }: { userData: UserData; onSave: (data: UserData) => void }) {
  const [activeCategory, setActiveCategory] = useState("Документи");

  const categories = [...new Set(userData.checklist.map(i => i.category))];
  const filtered = userData.checklist.filter(i => i.category === activeCategory);
  const checkedCount = userData.checklist.filter(i => i.checked).length;
  const totalCount = userData.checklist.length;

  const toggleItem = (id: string) => {
    const updated = userData.checklist.map(i =>
      i.id === id ? { ...i, checked: !i.checked } : i
    );
    onSave({ ...userData, checklist: updated });
  };

  const checkAll = () => {
    const allChecked = filtered.every(i => i.checked);
    const updated = userData.checklist.map(i =>
      i.category === activeCategory ? { ...i, checked: !allChecked } : i
    );
    onSave({ ...userData, checklist: updated });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">✅ Чек-лист</h2>
        <span className="text-sm text-pink-500 font-semibold">{checkedCount}/{totalCount}</span>
      </div>

      {/* Overall progress */}
      <div className="card-soft p-4">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-600">Загальний прогрес</span>
          <span className="text-sm font-bold text-pink-500">{Math.round((checkedCount / totalCount) * 100)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(checkedCount / totalCount) * 100}%` }} />
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeCategory === cat ? "tab-active" : "bg-white text-gray-500 border border-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="card-soft p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-gray-800">{activeCategory}</h3>
          <button onClick={checkAll} className="text-xs text-pink-500 font-semibold">
            {filtered.every(i => i.checked) ? "Зняти всі" : "Відмітити всі"}
          </button>
        </div>
        <div className="space-y-1">
          {filtered.map(item => (
            <label
              key={item.id}
              className={`checklist-item cursor-pointer ${item.checked ? "checked" : ""}`}
            >
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleItem(item.id)}
              />
              <span className="text-sm text-gray-700">{item.text}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Postpartum Tab ───────────────────────────────────────────────────────────

function PostpartumTab({ userData, onSave }: { userData: UserData; onSave: (data: UserData) => void }) {
  const nowMs = new Date().getTime();

  const addEntry = (type: PostpartumEntry["type"], note?: string, duration?: number) => {
    const entryId = crypto.randomUUID();
    const entry: PostpartumEntry = {
      id: entryId,
      type,
      time: new Date().toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" }),
      note,
      duration,
    };
    onSave({ ...userData, postpartumLog: [entry, ...userData.postpartumLog].slice(0, 50) });
  };

  const todayEntries = userData.postpartumLog.slice(0, 10);

  const typeConfig = {
    feeding: { emoji: "🍼", label: "Годування", color: "pink" },
    sleep: { emoji: "😴", label: "Сон", color: "blue" },
    diaper: { emoji: "🧷", label: "Підгузок", color: "yellow" },
    mood: { emoji: "💕", label: "Настрій", color: "purple" },
  };

  const babyDays = userData.postpartumDate
    ? Math.floor((nowMs - new Date(userData.postpartumDate).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800">👶 Після пологів</h2>

      {/* Baby age */}
      <div className="week-card">
        <div className="text-4xl mb-2">👶</div>
        <p className="text-xl font-bold text-gray-800">Малюку {babyDays} днів</p>
        <p className="text-gray-500 text-sm">{Math.floor(babyDays / 7)} тижнів {babyDays % 7} днів</p>
      </div>

      {/* Quick log buttons */}
      <div className="card-soft p-4">
        <h3 className="font-bold text-gray-800 mb-3">⚡ Швидкий запис</h3>
        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(typeConfig) as Array<keyof typeof typeConfig>).map(type => (
            <button
              key={type}
              onClick={() => addEntry(type)}
              className="p-4 bg-gradient-to-br from-pink-50 to-blue-50 rounded-2xl border border-pink-100 text-center hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-1">{typeConfig[type].emoji}</div>
              <div className="text-sm font-semibold text-gray-700">{typeConfig[type].label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Recovery tips */}
      <div className="card-soft p-4">
        <h3 className="font-bold text-gray-800 mb-3">💪 Відновлення</h3>
        <div className="space-y-2 text-sm">
          {[
            { emoji: "💊", text: "Продовжуйте вітаміни для годуючих мам" },
            { emoji: "💧", text: "Пийте 2-3 літри води на день при годуванні" },
            { emoji: "🛌", text: "Спіть, коли спить малюк" },
            { emoji: "🚶‍♀️", text: "Легкі прогулянки з 2-3 тижня" },
            { emoji: "👩‍⚕️", text: "Огляд у гінеколога через 6 тижнів" },
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2">
              <span>{tip.emoji}</span>
              <span className="text-gray-600">{tip.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Log history */}
      {todayEntries.length > 0 && (
        <div className="card-soft p-4">
          <h3 className="font-bold text-gray-800 mb-3">📋 Останні записи</h3>
          <div className="space-y-2">
            {todayEntries.map(entry => (
              <div key={entry.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
                <span className="text-xl">{typeConfig[entry.type].emoji}</span>
                <div className="flex-1">
                  <span className="text-sm font-semibold text-gray-700">{typeConfig[entry.type].label}</span>
                  {entry.note && <span className="text-xs text-gray-400 ml-2">{entry.note}</span>}
                </div>
                <span className="text-xs text-gray-400">{entry.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Premium Tab ──────────────────────────────────────────────────────────────

function PremiumTab({ user, onUpgrade }: { user: User; onUpgrade: () => void }) {
  const [showTelegramCode, setShowTelegramCode] = useState(false);
  const [showPdfCode, setShowPdfCode] = useState(false);

  if (user.isPremium) {
    return (
      <div className="space-y-4">
        <div className="text-center py-4">
          <div className="text-5xl mb-2">⭐</div>
          <h2 className="text-2xl font-bold text-gray-800">Преміум активний!</h2>
          <p className="text-gray-500">Дякуємо за підтримку 💕</p>
        </div>

        {/* Telegram Bot */}
        <div className="card-soft p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800">📱 Telegram нагадування</h3>
            <button
              onClick={() => setShowTelegramCode(!showTelegramCode)}
              className="text-xs text-blue-500 font-semibold"
            >
              {showTelegramCode ? "Сховати" : "Показати код"}
            </button>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Підключіть бота для отримання нагадувань у Telegram
          </p>
          <div className="bg-blue-50 rounded-xl p-3 text-sm">
            <p className="font-semibold text-blue-700">Ваш код підключення:</p>
            <p className="font-mono text-blue-600 text-lg mt-1">MAMA-{user.email.split("@")[0].toUpperCase()}-2024</p>
            <p className="text-xs text-blue-400 mt-1">Надішліть цей код боту @MamaTrackerBot</p>
          </div>
          {showTelegramCode && (
            <div className="mt-3 bg-gray-900 rounded-xl p-4 text-xs font-mono text-green-400 overflow-x-auto">
              <p className="text-gray-400 mb-2">Telegram Bot (Node.js)</p>
              <pre>{`const TelegramBot = require('node-telegram-bot-api');
const bot = new TelegramBot(process.env.BOT_TOKEN, {polling: true});

bot.onText(/\\/start (.+)/, (msg, match) => {
  const code = match[1];
  const user = db.findByCode(code);
  if (user) {
    bot.sendMessage(msg.chat.id, 
      '🤰 Вітаємо! Нагадування підключено!');
    db.saveChatId(user.email, msg.chat.id);
  }
});

// Щоденне нагадування
cron.schedule('0 9 * * *', () => {
  users.forEach(user => {
    const week = calculateWeek(user.lmpDate);
    bot.sendMessage(user.chatId,
      \`🌸 Тиждень \${week}! Не забудьте вітаміни!\`);
  });
});`}</pre>
            </div>
          )}
        </div>

        {/* PDF Export */}
        <div className="card-soft p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800">📄 Звіт для лікаря (PDF)</h3>
            <button
              onClick={() => setShowPdfCode(!showPdfCode)}
              className="text-xs text-blue-500 font-semibold"
            >
              {showPdfCode ? "Сховати" : "Показати код"}
            </button>
          </div>
          <button
            onClick={() => {
              alert("📄 Звіт сформовано!\n\nВ реальному додатку тут буде PDF з:\n• Тижнями вагітності\n• Результатами аналізів\n• Графіком рухів малюка\n• Нотатками");
            }}
            className="btn-primary w-full"
          >
            📥 Завантажити звіт PDF
          </button>
          {showPdfCode && (
            <div className="mt-3 bg-gray-900 rounded-xl p-4 text-xs font-mono text-green-400 overflow-x-auto">
              <p className="text-gray-400 mb-2">PDF Generation (React PDF)</p>
              <pre>{`import { PDFDocument, rgb } from 'pdf-lib';

async function generateReport(userData) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]);
  
  page.drawText('Звіт вагітності', {
    x: 50, y: 800,
    size: 24,
    color: rgb(0.93, 0.28, 0.60),
  });
  
  page.drawText(\`Тиждень: \${userData.week}\`, {
    x: 50, y: 760, size: 14,
  });
  
  // Додати графік рухів
  userData.kickSessions.forEach((s, i) => {
    page.drawText(\`\${s.date}: \${s.kicks} рухів\`, {
      x: 50, y: 720 - i * 20, size: 12,
    });
  });
  
  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}`}</pre>
            </div>
          )}
        </div>

        {/* Photo Upload */}
        <div className="card-soft p-4">
          <h3 className="font-bold text-gray-800 mb-3">📸 Фото животика</h3>
          <p className="text-sm text-gray-500 mb-3">Зберігайте фото щотижня та спостерігайте за ростом</p>
          <label className="block">
            <div className="border-2 border-dashed border-pink-300 rounded-2xl p-8 text-center cursor-pointer hover:bg-pink-50 transition-colors">
              <div className="text-4xl mb-2">📷</div>
              <p className="text-sm text-gray-500">Натисніть, щоб додати фото</p>
              <p className="text-xs text-gray-400 mt-1">Тиждень {new Date().getDate()}</p>
            </div>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => {
              if (e.target.files?.[0]) {
                alert("📸 Фото збережено! (симуляція)");
              }
            }} />
          </label>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-center py-4">
        <div className="text-5xl mb-2 heartbeat">⭐</div>
        <h2 className="text-2xl font-bold text-gray-800">Преміум</h2>
        <p className="text-gray-500">Розблокуйте всі можливості</p>
      </div>

      {/* Features */}
      <div className="space-y-3">
        {[
          { emoji: "📱", title: "Telegram нагадування", desc: "Отримуйте нагадування про вітаміни, аналізи та візити прямо в Telegram" },
          { emoji: "📄", title: "Звіт для лікаря PDF", desc: "Автоматичний звіт з усіма даними вагітності для вашого гінеколога" },
          { emoji: "📸", title: "Фото животика", desc: "Зберігайте фото щотижня та створюйте красиву галерею вагітності" },
          { emoji: "🔔", title: "Персональні нагадування", desc: "Необмежена кількість власних нагадувань з push-сповіщеннями" },
          { emoji: "📊", title: "Детальна аналітика", desc: "Графіки рухів малюка, ваги, тиску та інших показників" },
        ].map((f, i) => (
          <div key={i} className="card-soft p-4 flex gap-4">
            <span className="text-3xl">{f.emoji}</span>
            <div>
              <h4 className="font-bold text-gray-800">{f.title}</h4>
              <p className="text-sm text-gray-500 mt-0.5">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl p-6 text-white text-center">
        <p className="text-sm opacity-80 mb-1">Всього</p>
        <p className="text-4xl font-bold mb-1">149 грн</p>
        <p className="text-sm opacity-80 mb-4">на місяць</p>
        <button
          onClick={onUpgrade}
          className="bg-white text-pink-600 font-bold py-3 px-8 rounded-full hover:shadow-lg transition-all"
        >
          Активувати Преміум ✨
        </button>
        <p className="text-xs opacity-60 mt-3">Скасування в будь-який момент</p>
      </div>

      <div className="text-center">
        <p className="text-xs text-gray-400">
          🔒 Безпечна оплата · Дані захищені
        </p>
      </div>
    </div>
  );
}

// ─── Mood & Symptoms Tab ─────────────────────────────────────────────────────────

function MoodTab({
  userData,
  onSave,
}: {
  userData: UserData;
  onSave: (data: UserData) => void;
}) {
  const [showAddMood, setShowAddMood] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [energyLevel, setEnergyLevel] = useState(3);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [weight, setWeight] = useState("");
  const [bloodPressure, setBloodPressure] = useState("");
  const [filterDate, setFilterDate] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];
  const todayEntry = userData.moodEntries?.find(e => e.date === today);

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptomId)
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const saveMoodEntry = () => {
    if (!selectedMood) return;

    const entry: DailyMoodEntry = {
      id: Date.now().toString(),
      date: today,
      mood: selectedMood,
      moodEmoji: moodOptions.find(m => m.level === selectedMood)?.emoji || "😐",
      energyLevel,
      symptoms: selectedSymptoms,
      notes,
      weight: weight ? parseFloat(weight) : undefined,
      bloodPressure: bloodPressure || undefined,
    };

    const existingEntries = userData.moodEntries || [];
    const filteredEntries = existingEntries.filter(e => e.date !== today);
    
    onSave({
      ...userData,
      moodEntries: [entry, ...filteredEntries],
    });

    setShowAddMood(false);
    setSelectedMood(null);
    setEnergyLevel(3);
    setSelectedSymptoms([]);
    setNotes("");
    setWeight("");
    setBloodPressure("");
  };

  const filteredEntries = filterDate
    ? userData.moodEntries?.filter(e => e.date === filterDate) || []
    : userData.moodEntries || [];

  const symptomCategories = [
    { id: 'physical', label: 'Фізичні', emoji: '💪' },
    { id: 'emotional', label: 'Емоційні', emoji: '💭' },
    { id: 'digestion', label: 'Травлення', emoji: '🍽️' },
    { id: 'skin', label: 'Шкіра', emoji: '✨' },
    { id: 'sleep', label: 'Сон', emoji: '😴' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">💭 Самопочуття</h2>
        <button
          onClick={() => setShowAddMood(true)}
          className="btn-primary text-sm py-2 px-4"
          disabled={!!todayEntry}
        >
          {todayEntry ? "Сьогодні ✓" : "+ Додати"}
        </button>
      </div>

      {/* Today's Entry */}
      {todayEntry && (
        <div className="card-soft p-4 bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-600">Сьогодні</span>
            <span className="text-2xl">{todayEntry.moodEmoji}</span>
          </div>
          <div className="flex gap-4 text-sm">
            <div>
              <span className="text-gray-500">Настрій:</span>
              <span className="ml-2 font-semibold">{moodOptions.find(m => m.level === todayEntry.mood)?.label}</span>
            </div>
            <div>
              <span className="text-gray-500">Енергія:</span>
              <span className="ml-2 font-semibold">{todayEntry.energyLevel}/5</span>
            </div>
          </div>
          {todayEntry.symptoms.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {todayEntry.symptoms.map(sid => {
                const sym = symptomsList.find(s => s.id === sid);
                return sym ? (
                  <span key={sid} className="text-xs bg-white px-2 py-1 rounded-full">
                    {sym.emoji} {sym.name}
                  </span>
                ) : null;
              })}
            </div>
          )}
          {todayEntry.notes && (
            <p className="mt-2 text-sm text-gray-600 italic">&quot;{todayEntry.notes}&quot;</p>
          )}
        </div>
      )}

      {/* History */}
      <div className="card-soft p-4">
        <h3 className="font-bold text-gray-800 mb-3">📊 Історія</h3>
        
        {filteredEntries.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">
            Поки що немає записів. Додайте свій перший запис!
          </p>
        ) : (
          <div className="space-y-3">
            {filteredEntries.slice(0, 10).map(entry => (
              <div key={entry.id} className="border-b border-gray-100 pb-3 last:border-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{entry.moodEmoji}</span>
                    <div>
                      <p className="font-semibold text-sm text-gray-800">
                        {moodOptions.find(m => m.level === entry.mood)?.label}
                      </p>
                      <p className="text-xs text-gray-400">{entry.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">⚡ {entry.energyLevel}/5</p>
                  </div>
                </div>
                {entry.symptoms.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {entry.symptoms.map(sid => {
                      const sym = symptomsList.find(s => s.id === sid);
                      return sym ? (
                        <span key={sid} className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                          {sym.emoji}
                        </span>
                      ) : null;
                    })}
                  </div>
                )}
                {entry.notes && (
                  <p className="mt-1 text-xs text-gray-500 italic truncate">{entry.notes}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Mood Modal */}
      {showAddMood && (
        <div className="modal-overlay" onClick={() => setShowAddMood(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-gray-800 mb-4">💭 Як ви себе почуваєте?</h3>
            
            {/* Mood Selection */}
            <div className="grid grid-cols-5 gap-2 mb-4">
              {moodOptions.map(option => (
                <button
                  key={option.level}
                  onClick={() => setSelectedMood(option.level)}
                  className={`p-3 rounded-xl text-center transition-all ${
                    selectedMood === option.level
                      ? option.color + " ring-2 ring-offset-2 ring-pink-300"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <div className="text-2xl mb-1">{option.emoji}</div>
                  <div className="text-xs font-medium">{option.label}</div>
                </button>
              ))}
            </div>

            {/* Energy Level */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ⚡ Рівень енергії: {energyLevel}/5
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={energyLevel}
                onChange={e => setEnergyLevel(parseInt(e.target.value))}
                className="w-full accent-pink-500"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Втомлена</span>
                <span>Енергійна</span>
              </div>
            </div>

            {/* Symptoms */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🤒 Симптоми
              </label>
              {symptomCategories.map(cat => (
                <div key={cat.id} className="mb-3">
                  <p className="text-xs text-gray-500 mb-1">{cat.emoji} {cat.label}</p>
                  <div className="flex flex-wrap gap-1">
                    {symptomsList
                      .filter(s => s.category === cat.id)
                      .map(sym => (
                        <button
                          key={sym.id}
                          onClick={() => toggleSymptom(sym.id)}
                          className={`text-xs px-2 py-1 rounded-full transition-all ${
                            selectedSymptoms.includes(sym.id)
                              ? "bg-pink-500 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {sym.emoji} {sym.name}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Additional */}
            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">📝 Нотатки</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Як ви себе почуваєте?"
                  className="w-full p-3 border-2 border-purple-100 rounded-xl outline-none focus:border-pink-400 resize-none"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">⚖️ Вага (кг)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={e => setWeight(e.target.value)}
                    placeholder="0.0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">💓 Тиск</label>
                  <input
                    type="text"
                    value={bloodPressure}
                    onChange={e => setBloodPressure(e.target.value)}
                    placeholder="120/80"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={saveMoodEntry}
              disabled={!selectedMood}
              className="btn-primary w-full disabled:opacity-50"
            >
              Зберегти 💾
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
