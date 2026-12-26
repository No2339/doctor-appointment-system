import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useLang } from "../../../i18n.jsx";

export default function EditDoctor() {
  const { t } = useLang();
  const { id } = useParams(); // رقم الدكتور من الرابط
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    specialty: "",
  });

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  // 👨‍⚕️ جلب بيانات الدكتور من API
  useEffect(() => {
    axios
      .get(`http://doctor-appointment-api.test/api/doctors/${id}`, { headers })
      .then((res) => setForm(res.data))
      .catch((err) => {
        console.error("❌ خطأ في تحميل البيانات", err);
        alert(t("loadDoctorFailed"));
      });
  }, [id]);

  // ✍️ تعديل البيانات
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // 📤 إرسال التعديل إلى API
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://doctor-appointment-api.test/api/doctors/${id}`,
        form,
        { headers }
      );
      alert(t("updateSuccess"));
      navigate("/dashboard");
    } catch (err) {
      console.error("❌ فشل التحديث", err);
      alert(t("updateError"));
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md space-y-3"
      >
        <h2 className="text-2xl font-bold text-center">{t("editDoctorTitle")}</h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder={t("name")}
          className="border p-2 w-full rounded"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder={t("emailFull")}
          className="border p-2 w-full rounded"
        />
        <input
          name="specialty"
          value={form.specialty}
          onChange={handleChange}
          placeholder={t("specialty")}
          className="border p-2 w-full rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          {t('update')}
        </button>
      </form>
    </div>
  );
}
