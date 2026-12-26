// Login.jsx
import { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useLang } from "../../../i18n.jsx";

export default function Login() {
  const { t } = useLang();
  const redirectTo = localStorage.getItem("redirect_after_login");
  const [form, setForm] = useState({ email: "", password: "" });
  const { id } = useParams();

  const token = localStorage.getItem("token");
  const pending = localStorage.getItem("pending_appointment");

  if (token && pending) {
    const doctorId = localStorage.getItem("doctorId");
    if (doctorId) {
      window.location.href = `/doctors/${doctorId}/add`; 
    }
  }

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://doctor-appointment-api.test/api/login",
        form
      );

const token = res.data.token;
const user = res.data.user; 
const role = typeof user.role === "string" ? user.role : user.role?.name;

// خزّن البيانات كاملة
localStorage.setItem("token", token);
localStorage.setItem("role", role);
localStorage.setItem("user", JSON.stringify(user));
localStorage.removeItem("users"); // مفتاح قديم


// خزّن id والاسم بشكل منفصل

// 👇 هنا نضيف حفظ patient_id لو موجود




console.log(`🆔 ID: ${user.id}`);
console.log(`👤 المستخدم: ${user.name}`);
console.log(`🎭 الدور: ${role}`);


      if (role === "patient" && user.doctor_id) {
        localStorage.setItem("doctorId", user.doctor_id);
      }

      if (redirectTo) {
        localStorage.removeItem("redirect_after_login");
        window.location.href = redirectTo;
      } else if (role === "patient") {
        window.location.href = "/patients/dashboard";
      }

    } catch (err) {
      alert(t("loginFailed"));
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-sm mx-auto">
      <input
        type="email"
        name="email"
        onChange={handleChange}
        placeholder={t("email")}
        required
        className="w-full p-2 mb-3 border rounded"
      />
      <input
        type="password"
        name="password"
        onChange={handleChange}
        placeholder={t("password")}
        required
        className="w-full p-2 mb-3 border rounded"
      />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded"
      >
        {t('enter')}
      </button>
    </form>
  );
}
