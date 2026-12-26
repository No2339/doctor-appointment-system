// src/pages/auth/Register.jsx
import { useState } from "react";
import axios from "axios";
import { useLang } from "../../../i18n.jsx";

export default function Register() {
  const { t } = useLang();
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
      alert(t("registerSuccess"));
      
    } catch (err) {
      console.error("❌ خطأ:", err.response?.data || err.message);
      alert(t("registerFailed"));
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">{t("register")}</h2>

        <input name="name" onChange={handleChange} placeholder={t("name")} required className="border p-2 w-full mb-3 rounded" />
        <input name="email" type="email" onChange={handleChange} placeholder={t("emailFull")} required className="border p-2 w-full mb-3 rounded" />
        <input name="password" type="password" onChange={handleChange} placeholder={t("password")} required className="border p-2 w-full mb-3 rounded" />

        

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          {t('register')}
        </button>
      </form>
    </div>
  );
}
