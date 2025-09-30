import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ShiftPage = () => {
  const navigate = useNavigate();

  // 📅 初期状態：今月
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1); // JSの月は0始まり
  const [selected, setSelected] = useState(null);

  // 🧑 従業員リスト（仮）
  const employees = ["山田太郎", "佐藤花子", "鈴木一郎"];

  // 📅 選択中の月の日数
  const daysInMonth = new Date(year, month, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // 📝 ダミーの勤怠データ
  const shifts = ["現", "R", "休"];
  const shiftData = employees.reduce((acc, emp) => {
    acc[emp] = days.map(() => shifts[Math.floor(Math.random() * shifts.length)]);
    return acc;
  }, {});

  // ⏪⏩ 月移動
  const handlePrevMonth = () => {
    setMonth((prev) => (prev === 1 ? 12 : prev - 1));
    if (month === 1) setYear((y) => y - 1);
  };

  const handleNextMonth = () => {
    setMonth((prev) => (prev === 12 ? 1 : prev + 1));
    if (month === 12) setYear((y) => y + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 relative">

      {/* 🚪 ログアウトボタン（右上） */}
      <button
        onClick={() => navigate("/logout")}
        className="absolute top-4 right-6 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
      >
        ログアウト
      </button>

      {/* 📅 ヘッダー（タイトル＋月切り替え） */}
      <div className="flex justify-center items-center mb-6 mt-4">
        <button
          onClick={handlePrevMonth}
          className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
        >
          ⏪ 前月
        </button>
        <h1 className="mx-6 text-2xl font-bold">
          {year}年 {month}月 シフト表
        </h1>
        <button
          onClick={handleNextMonth}
          className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
        >
          ⏩ 翌月
        </button>
      </div>

      {/* 📊 シフトテーブル */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full border-collapse text-center">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2 w-32">従業員</th>
              {days.map((day) => (
                <th key={day} className="border p-2 min-w-[50px]">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp} className="hover:bg-gray-50">
                <td className="border p-2 font-semibold">{emp}</td>
                {shiftData[emp].map((shift, index) => (
                  <td
                    key={index}
                    className="border p-1 cursor-pointer hover:bg-blue-100"
                    onClick={() =>
                      setSelected({ emp, day: days[index], shift })
                    }
                  >
                    {shift}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 📝 詳細ボックス */}
      {selected && (
        <div className="mt-6 bg-white shadow-md rounded-lg p-4 w-80 mx-auto">
          <h2 className="font-bold mb-2">詳細情報</h2>
          <p>従業員: {selected.emp}</p>
          <p>日付: {month}月{selected.day}日</p>
          <p>勤務区分: {selected.shift}</p>
          <p>出勤時間: 09:00</p>
          <p>退勤時間: 18:00</p>
          <button
            onClick={() => setSelected(null)}
            className="mt-3 px-4 py-1 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            閉じる
          </button>
        </div>
      )}

      {/* 下部ナビボタン */}
      <div className="mt-10 flex justify-center gap-6">
        <button
          onClick={() => navigate("/employee")}
          className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700"
        >
          従業員リスト
        </button>
        <button
          onClick={() => navigate("/vacation")}
          className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700"
        >
          休暇申請ページ
        </button>
      </div>
    </div>
  );
};

export default ShiftPage;
