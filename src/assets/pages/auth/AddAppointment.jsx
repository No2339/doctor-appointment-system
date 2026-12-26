import { useEffect, useState, Fragment } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Dialog, Transition } from "@headlessui/react";
import sendAppointmentEmail from "../../../utils/sendAppointmentEmail";
import { useLang } from "../../../i18n.jsx";

export default function AddAppointment() {
  const { t } = useLang();
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState({});
  const [doctors, setDoctors] = useState([]);
  const [isOpen, setIsOpen] = useState(!token);

  const [form, setForm] = useState({
    patient_id: "",
    doctor_id: "",
    date: "",
    time: "",
    notes: "",
  });

  const headers = { Authorization: `Bearer ${token}` };



  // 👤 جلب بيانات اليوزر من API
useEffect(() => {
  console.log("🔄 useEffect بدأ التنفيذ");

  if (!token) {
    console.warn("⚠️ لا يوجد Token، سيتم تحويل المستخدم لتسجيل الدخول");
    localStorage.setItem("redirect_after_login", `/doctors/${id}/add`);
    return;
  }

  // 👤 جلب بيانات اليوزر من API
  axios
    .get("http://doctor-appointment-api.test/api/users", { headers })
    .then((r) => {
      const userData = r.data;
      console.log("👤 بيانات اليوزر من API:", userData);

      // ✨ تأكد إن الـ patient موجود
      if (userData.patient) {
        console.log("🧾 بيانات المريض:", {
          id: userData.patient.id,
          name: userData.patient.name,
        });
      } else {
        console.warn("⚠️ هذا المستخدم ليس له بيانات مريض");
      }

      setUser(userData);

      // حفظ patient_id في الفورم
      setForm((prev) => ({
        ...prev,
        patient_id: userData.patient?.id || "",
      }));
    })
    .catch((err) => {
      console.error("❌ خطأ في جلب بيانات اليوزر:", err);
    });

  // جلب قائمة الأطباء
  axios
    .get(`http://doctor-appointment-api.test/api/doctors`, { headers })
    .then((r) => {
      const doctorsData = r.data.data ?? r.data;
      console.log("👨‍⚕️ قائمة الأطباء من API:", doctorsData);
      setDoctors(doctorsData);
    })
    .catch((err) => console.error("❌ خطأ في جلب الأطباء", err));
}, [token, id]);


    

  const onChange = (e) => {
    const { name, value } = e.target;
    console.log(`✏️ تغيير في الحقل: ${name} =`, value);
    setForm({ ...form, [name]: value });
  };
const onSubmit = async (e) => {
  e.preventDefault();

  try {
    console.log("📤 البيانات المرسلة لإضافة الموعد:", {
      doctor_id: form.doctor_id,
      patient_id: form.patient_id, // 👈 هنا من الفورم
      date: form.date,
      time: form.time,
      notes: form.notes,
    });

    await axios.post(
      `http://doctor-appointment-api.test/api/appointments`,
      {
        doctor_id: form.doctor_id,
        patient_id: form.patient_id, // 👈 مش user.id
        date: form.date,
        time: form.time,
        notes: form.notes,
      },
      { headers }
    );

    console.log("✅ تم حفظ الموعد بنجاح في السيرفر");

    const selectedDoctor = doctors.find(
      (doc) => doc.id === +form.doctor_id
    );
    console.log("📌 الطبيب المختار:", selectedDoctor);

    if (selectedDoctor?.name && selectedDoctor?.email) {
      await sendAppointmentEmail(
        { date: form.date, time: form.time },
        selectedDoctor
      );
      console.log("📧 تم إرسال الإيميل للطبيب");
    }
    alert(t("appointmentAdded"));
  } catch (err) {
    console.error("❌ فشل إضافة الموعد:", err);
    alert(t("appointmentAddFailed"));
  }
};


  return (
    <>
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => {}}>
          <div className="fixed inset-0 bg-black bg-opacity-25" />
          <div className="fixed inset-0 flex items-center justify-center">
            <Dialog.Panel className="bg-white p-6 rounded-2xl shadow-xl">
              <Dialog.Title className="text-lg font-medium text-red-600">
                {t("loginRequired")}
              </Dialog.Title>
              <div className="mt-4 flex gap-4">
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                  onClick={() => navigate("/login")}
                >
                  {t("loginBtn")}
                </button>
                <button
                  className="bg-green-600 text-white px-4 py-2 rounded"
                  onClick={() => navigate("/register")}
                >
                  {t("createAccount")}
                </button>
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>
      </Transition>

      {!isOpen && (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
          <form
            onSubmit={onSubmit}
            className="bg-white p-6 rounded-xl shadow w-full max-w-md space-y-3"
          >
            <h2 className="text-xl font-bold text-center text-indigo-700">
              {t("addAppointmentTitle")}
            </h2>
<input
  value={
    user.patient
      ? `ID: ${user.patient.id} - ${user.patient.name}`
      : t("loading")
  }
  disabled
  className="w-full border p-2 rounded bg-gray-100"
/>


            <select
              name="doctor_id"
              value={form.doctor_id}
              onChange={onChange}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">{t("chooseDoctor")}</option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name}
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
      )}
    </>
  );
}
