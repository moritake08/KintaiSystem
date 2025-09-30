import React, { useState } from "react";

const VacationPage = () => {
  const [selectedDays, setSelectedDays] = useState([]);

  // 📅 今月の情報を取得（例：2025年10月）
  const year = 2025;
  const month = 10; // 10月
  const firstDay = new Date(year, month - 1, 1).getDay(); // 月初の曜日（0=日曜）
  const daysInMonth = new Date(year, month, 0).getDate(); // 月の日数

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = () => {
    if (selectedDays.length === 0) {
      alert("休暇申請する日を選択してください！");
      return;
    }
    alert(`休暇申請しました: ${selectedDays.join(", ")}日`);
    
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">休暇申請カレンダー</h1>

      {/* 🧭 曜日ヘッダー */}
      <div className="grid grid-cols-7 text-center font-semibold mb-2">
        <div className="text-red-500">日</div>
        <div>月</div>
        <div>火</div>
        <div>水</div>
        <div>木</div>
        <div>金</div>
        <div className="text-blue-500">土</div>
      </div>

      {/* 📅 日付マス */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {/* 空白マス（1日の曜日分） */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`}></div>
        ))}

        {/* 各日付マス */}
        {days.map((day) => (
          <button
            key={day}
            onClick={() => toggleDay(day)}
            className={`p-2 rounded border ${
              selectedDays.includes(day)
                ? "bg-red-400 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* 申請ボタン */}
      <div className="mt-6 text-center">
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          申請する
        </button>
      </div>
    </div>
  );
};

export default VacationPage;
