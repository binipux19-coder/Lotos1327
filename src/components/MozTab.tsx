"use client";

import { useState, useEffect } from "react";
import { mozRecommendations, MOZRecommendation } from "@/lib/pregnancyData";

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
  kickSessions: any[];
  checklist: any[];
  postpartumLog: any[];
  photos: string[];
  customReminders: any[];
  moodEntries: any[];
  notificationSettings: NotificationSettings;
}

interface NotificationSettings {
  enabled: boolean;
  dailyReminder: boolean;
  dailyReminderTime: string;
  kickReminder: boolean;
}

function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!("Notification" in window)) {
    console.log("This browser does not support notifications");
    return Promise.resolve("denied");
  }
  return Notification.requestPermission();
}

async function generatePDFReport(user: User, userData: UserData, currentWeek: number): Promise<void> {
  const jsPDFModule = await import("jspdf");
  const jsPDF = jsPDFModule.default;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  // Header
  doc.setFontSize(20);
  doc.setTextColor(219, 39, 119);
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
    const lmp = new Date(userData.lmpDate);
    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280);
    const currentW = Math.floor((new Date().getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24 * 7));
    const daysLeft = Math.max(0, Math.ceil((dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));
    
    doc.text(`Тиждень вагітності: ${currentW}`, 20, y);
    y += 7;
    doc.text(`Дата останньої менструації: ${userData.lmpDate}`, 20, y);
    y += 7;
    doc.text(`Очікувана дата пологів: ${dueDate.toLocaleDateString('uk-UA')}`, 20, y);
    y += 7;
    doc.text(`Днів до пологів: ${daysLeft}`, 20, y);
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
    const moodLabels: Record<string, string> = {
      great: "Чудово", good: "Добре", okay: "Нормально", bad: "Погано", terrible: "Жахливо"
    };
    const recentMoods = userData.moodEntries.slice(-10);
    recentMoods.forEach((entry: any) => {
      const moodLabel = moodLabels[entry.mood] || entry.mood;
      doc.text(`${entry.date}: ${moodLabel} (енергія: ${entry.energyLevel}/5)`, 20, y);
      y += 6;
      if (entry.symptoms && entry.symptoms.length > 0) {
        doc.text(`  Симптоми: ${entry.symptoms.join(', ')}`, 20, y);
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
    recentKicks.forEach((session: any) => {
      doc.text(`${session.date}: ${session.kicks} рухів за ${session.duration} хв`, 20, y);
      y += 6;
    });
    y += 5;
  }

  // Checklist Progress
  if (userData.checklist && userData.checklist.length > 0) {
    const checked = userData.checklist.filter((i: any) => i.checked).length;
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

  doc.save(`mama-tracker-report-${new Date().toISOString().split('T')[0]}.pdf`);
}

export default function MozTab({
  user,
  userData,
  currentWeek,
  onSave,
}: {
  user: User;
  userData: UserData;
  currentWeek: number;
  onSave: (data: UserData) => void;
}) {
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>(
    typeof window !== "undefined" && "Notification" in window ? Notification.permission : "default"
  );
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const requestNotifications = async () => {
    const permission = await requestNotificationPermission();
    setNotificationPermission(permission);
    
    if (permission === "granted") {
      new Notification("🔔 МамаТрекер", {
        body: "Тепер ви будете отримувати нагадування!",
        icon: "/favicon.ico",
      });
    }
  };

  const handleGeneratePDF = async () => {
    setIsGeneratingPdf(true);
    try {
      await generatePDFReport(user, userData, currentWeek);
    } catch (error) {
      console.error("PDF generation error:", error);
      alert("Помилка генерації PDF. Спробуйте ще раз.");
    }
    setIsGeneratingPdf(false);
  };

  const categories = [
    { id: "all", label: "Всі", emoji: "📋" },
    { id: "screening", label: "Скринінги", emoji: "🔬" },
    { id: "vaccination", label: "Вакцинація", emoji: "💉" },
    { id: "examination", label: "Обстеження", emoji: "🩺" },
    { id: "counseling", label: "Консультації", emoji: "👩‍⚕️" },
  ];

  const filteredRecommendations = activeCategory === "all"
    ? mozRecommendations
    : mozRecommendations.filter(r => r.category === activeCategory);

  const upcomingMOZ = mozRecommendations
    .filter(r => {
      const weekNum = parseInt(r.timing.match(/\d+/)?.[0] || "0");
      return weekNum >= currentWeek;
    })
    .slice(0, 3);

  const importanceColors = {
    required: "bg-red-50 border-red-200 text-red-700",
    recommended: "bg-blue-50 border-blue-200 text-blue-700",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">🏥 Рекомендації МОЗ</h2>
      </div>

      {/* Notifications */}
      <div className="card-soft p-4">
        <h3 className="font-bold text-gray-800 mb-3">🔔 Налаштування нотифікацій</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-700">Браузерні сповіщення</p>
            <p className="text-xs text-gray-500">
              {notificationPermission === "granted" 
                ? "✅ Увімкнені" 
                : notificationPermission === "denied" 
                  ? "❌ Вимкнені в браузері"
                  : "Натисніть, щоб увімкнути"}
            </p>
          </div>
          <button
            onClick={requestNotifications}
            disabled={notificationPermission === "granted" || notificationPermission === "denied"}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              notificationPermission === "granted"
                ? "bg-green-100 text-green-700"
                : "bg-pink-500 text-white px-4 py-2 rounded-full font-semibold"
            }`}
          >
            {notificationPermission === "granted" ? "Увімкнено" : "Увімкнути"}
          </button>
        </div>

        {notificationPermission === "granted" && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={userData.notificationSettings?.dailyReminder || false}
                onChange={e => {
                  onSave({
                    ...userData,
                    notificationSettings: {
                      ...userData.notificationSettings,
                      dailyReminder: e.target.checked,
                    },
                  });
                }}
                className="w-5 h-5 accent-pink-500 rounded"
              />
              <span className="text-sm text-gray-700">Щоденне нагадування про самопочуття</span>
            </label>
            {userData.notificationSettings?.dailyReminder && (
              <div className="mt-2 ml-8">
                <input
                  type="time"
                  value={userData.notificationSettings?.dailyReminderTime || "09:00"}
                  onChange={e => {
                    onSave({
                      ...userData,
                      notificationSettings: {
                        ...userData.notificationSettings,
                        dailyReminderTime: e.target.value,
                      },
                    });
                  }}
                  className="p-2 border-2 border-purple-100 rounded-xl text-sm"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* PDF Report */}
      <div className="card-soft p-4">
        <h3 className="font-bold text-gray-800 mb-3">📄 Звіт для лікаря</h3>
        <p className="text-sm text-gray-500 mb-3">
          Згенеруйте PDF-звіт з усіма даними вагітності для візиту до лікаря
        </p>
        <button
          onClick={handleGeneratePDF}
          disabled={isGeneratingPdf}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-2xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          {isGeneratingPdf ? (
            <>
              <span className="animate-spin">⏳</span>
              Генеруємо...
            </>
          ) : (
            <>
              📥 Завантажити PDF-звіт
            </>
          )}
        </button>
        <p className="text-xs text-gray-400 mt-2 text-center">
          Звіт містить: тиждень вагітності, історію настрою, рухи малюка, список для пологів
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-1 px-3 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? "bg-pink-500 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Current Week Recommendations */}
      {upcomingMOZ.length > 0 && (
        <div className="card-soft p-4 border-2 border-pink-200 bg-pink-50">
          <h3 className="font-bold text-pink-700 mb-3">🎯 Рекомендації на вашому тижні</h3>
          <div className="space-y-2">
            {upcomingMOZ.map(rec => (
              <div key={rec.id} className="flex items-start gap-2">
                <span className="text-lg">{rec.emoji}</span>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{rec.title}</p>
                  <p className="text-xs text-gray-500">{rec.timing}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Recommendations */}
      <div className="space-y-2">
        {filteredRecommendations.map(rec => (
          <div
            key={rec.id}
            className={`card-soft p-3 border ${importanceColors[rec.importance]}`}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{rec.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-sm text-gray-800">{rec.title}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    rec.importance === "required"
                      ? "bg-red-200 text-red-700"
                      : "bg-blue-200 text-blue-700"
                  }`}>
                    {rec.importance === "required" ? "Обов'язково" : "Рекомендовано"}
                  </span>
                </div>
                <p className="text-xs text-gray-600">{rec.description}</p>
                <p className="text-xs text-pink-600 mt-1 font-medium">{rec.timing}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <h4 className="font-bold text-blue-700 mb-2">ℹ️ Джерело інформації</h4>
        <p className="text-sm text-blue-600">
          Рекомендації базуються на наказах Міністерства охорони здоров&apos;я України. 
          Для отримання індивідуальних порад завжди консультуйтеся з вашим лікарем.
        </p>
      </div>
    </div>
  );
}
