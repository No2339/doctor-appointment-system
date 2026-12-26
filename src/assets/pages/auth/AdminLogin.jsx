import { useState } from "react";
import axios from "axios";
import { useLang } from "../../../i18n.jsx";

export default function AdminLogin() {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://doctor-appointment-api.test/api/admin/login", {
        email,
        password,
      });

      if (res.data.role === "admin") {
        console.log(res);
        
        localStorage.setItem("token", res.data.token);
        window.location.href = "/dashboard"; // لوحة تحكم الأدمن
      } else {
        alert(t("notAdmin"));
      }
    } catch {
      alert(t("adminLoginFailed"));
    }
  };

  return (
    <form onSubmit={login} className="p-5 max-w-md mx-auto mt-20 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">{t("adminLoginTitle")}</h2>
      <input
        type="email"
        placeholder={t("email")}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />
      <input
        type="password"
        placeholder={t("password")}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />
      <button className="w-full bg-blue-600 text-white p-2 rounded">{t("enter")}</button>
    </form>
  );
}
