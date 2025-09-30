import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EmployeeSignupPage = () => {
  const navigate = useNavigate();

  // 入力フォームの状態を管理
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
  });

  // 入力値が変わったときの処理
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 登録ボタンが押されたとき
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.age || !formData.email) {
      alert("全ての項目を入力してください");
      return;
    }

    // 本来はここでAPIにPOSTする
    console.log("登録データ:", formData);
    alert("従業員を登録しました！");

    // 入力内容をクリアして一覧へ戻る
    setFormData({ name: "", age: "", email: "" });
    navigate("/employee");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">従業員 新規登録</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">名前</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder="例：山田 太郎"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">年齢</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder="例：28"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">メールアドレス</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder="例：taro@example.com"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            登録
          </button>
        </form>

        <button
          onClick={() => navigate("/employee")}
          className="mt-4 w-full bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
        >
          戻る
        </button>
      </div>
    </div>
  );
};

export default EmployeeSignupPage;
