// AddAppointment.jsx – جلب وعرض المواعيد في console
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import sendAppointmentEmail from "../../../utils/sendAppointmentEmail";
import { useLang } from "../../../i18n.jsx";

export default function AddAppointment() {
  const { t } = useLang();
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]); // 🆕 حالة لتخزين المواعيد
  const [form, setForm] = useState({
    doctor_id: "",
    patient_id: "",
    date: "",
    time: "",
    notes: "",
  });

  const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

  // ▸ جلب بيانات الدكتور + المرضى + المواعيد
  useEffect(() => {
    axios
      .get(`http://doctor-appointment-api.test/api/doctors/${id}`, { headers })
      .then((r) => setDoctor(r.data.data ?? r.data))
      .catch((err) => console.error("❌ خطأ في جلب الدكتور:", err));

    axios
      .get(`http://doctor-appointment-api.test/api/patients`, { headers })
      .then((r) =>  setPatients(r.data.data ?? r.data){
        
        console.log();
        
      }
    )
      .catch((err) => console.error("❌ خطأ في جلب المرضى:", err));

    // 🆕 جلب المواعيد وعرضها في console
    axios
      .get(`http://doctor-appointment-api.test/api/appointments`, { headers })
      .then((r) => {
        setAppointments(r.data.data ?? r.data);
        console.log("📅 جميع المواعيد (عند التحميل):", r.data.data ?? r.data);
      })
      .catch((err) => console.error("❌ خطأ في جلب المواعيد:", err));
  }, [id]);

  // ▸ تغيّر الحقول
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ▸ عند الحفظ
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `http://doctor-appointment-api.test/api/appointments`,
        {
          doctor_id: id,
          patient_id: form.patient_id,
          date: form.date,
          time: form.time,
          notes: form.notes,
        },
        { headers }
      );

      console.log("📌 الموعد الجديد:", form);

      // 🆕 جلب المواعيد بعد الإضافة
      const allAppointments = await axios.get(
        "http://doctor-appointment-api.test/api/appointments",
        { headers }
      );
      setAppointments(allAppointments.data.data ?? allAppointments.data);
      console.log(
        "📅 جميع المواعيد (بعد الإضافة):",
        allAppointments.data.data ?? allAppointments.data
      );

      // إرسال الإيميل لو فيه بيانات للدكتور
      if (doctor?.name && doctor?.email) {
        await sendAppointmentEmail(
          { date: form.date, time: form.time },
          doctor
        );
        alert(t("appointmentAddedEmail"));
      } else {
        alert(t("appointmentAddedNoEmail"));
      }

      window.location.href = "/dashboard";
    } catch (err) {
      console.error("❌ فشل إضافة الموعد:", err);
      alert(t("appointmentAddFailed"));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={onSubmit}
        className="bg-white p-6 rounded-xl shadow w-full max-w-md space-y-3"
      >
        <h2 className="text-xl font-bold text-center text-indigo-700">
          {t("addAppointmentTitle")}
        </h2>

        <input
          type="text"
          value={doctor?.name || ""}
          disabled
          className="w-full border p-2 rounded bg-gray-100"
        />

        <select
          name="patient_id"
          value={form.patient_id}
          onChange={onChange}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">{t("choosePatient")}</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={onChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={onChange}
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          name="notes"
          value={form.notes}
          onChange={onChange}
          placeholder={t("notes")}
          rows={3}
          className="w-full border p-2 rounded"
        ></textarea>

        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded">
          {t('saveAppointment')}
        </button>
      </form>
    </div>
  );
}
