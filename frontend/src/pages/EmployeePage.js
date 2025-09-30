import React from "react";
import { useNavigate } from "react-router-dom";

const EmployeePage = () => {
  const navigate = useNavigate();


  const employees = [
    { id: 1, name: "山田 太郎", age: 28, email: "taro@example.com" },
    { id: 2, name: "佐藤 花子", age: 32, email: "hanako@example.com" },
    { id: 3, name: "田中 一郎", age: 41, email: "ichiro@example.com" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">従業員リスト</h1>

        {/* 従業員テーブル */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">名前</th>
              <th className="p-3 border">年齢</th>
              <th className="p-3 border">メールアドレス</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="text-center hover:bg-gray-100">
                <td className="p-3 border">{emp.id}</td>
                <td className="p-3 border">{emp.name}</td>
                <td className="p-3 border">{emp.age}</td>
                <td className="p-3 border">{emp.email}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ボタンエリア */}
        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate("/shift")}
            className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-900"
          >
            戻る
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            新規登録
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeePage;
