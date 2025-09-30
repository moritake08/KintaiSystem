import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (employeeId && password) {
      navigate("/shift");
    } else {
      alert("従業員番号とパスワードを入力してください");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center px-4">
      <div className="bg-black/40 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* ロゴ or タイトル */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-white tracking-widest">
            勤怠管理システム
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Attendance Management System
          </p>
        </div>

        {/* フォーム */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-300 text-sm mb-1">
              従業員番号
            </label>
            <input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="例：A12345"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">
              パスワード
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold transition duration-200"
          >
            ログイン
          </button>
        </form>

        {/* フッター */}
        <div className="text-center mt-6 text-gray-500 text-xs">
          © 2025 勤怠管理システム. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
