// src/pages/auth/Register.jsx
import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
 
  });



  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://doctor-appointment-api.test/api/register", form);
      console.log("✅ تم:", res.data);
      alert("✅ تم التسجيل بنجاح");
      
    } catch (err) {
      console.error("❌ خطأ:", err.response?.data || err.message);
      alert("❌ فشل التسجيل");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">تسجيل</h2>

        <input name="name" onChange={handleChange} placeholder="الاسم" required className="border p-2 w-full mb-3 rounded" />
        <input name="email" type="email" onChange={handleChange} placeholder="البريد الإلكتروني" required className="border p-2 w-full mb-3 rounded" />
        <input name="password" type="password" onChange={handleChange} placeholder="كلمة المرور" required className="border p-2 w-full mb-3 rounded" />

        

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          تسجيل
        </button>
      </form>
    </div>
  );
}
