import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://doctor-appointment-api.test/api";

const STATUS = {
  pending: { label: "قيد الانتظار", cls: "bg-amber-500" },
  completed: { label: "مكتمل", cls: "bg-emerald-500" },
  cancelled: { label: "ملغي", cls: "bg-red-500" },
};

function readStoredUser() {
  try {
    return JSON.parse(
      localStorage.getItem("user") || localStorage.getItem("users")
    );
  } catch {
    return null;
  }
}

export default function Patients() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = readStoredUser();

  useEffect(() => {
    const headers = {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    };
    Promise.all([
      axios.get(`${API_BASE}/doctors`, { headers }),
      axios.get(`${API_BASE}/appointments`, { headers }),
    ])
      .then(([d, a]) => {
        setDoctors(d.data.data ?? d.data ?? []);
        const all = a.data.data ?? a.data ?? [];
        const patientId = user?.patient?.id ?? user?.patient_id ?? user?.id;
        setAppointments(
          patientId != null
            ? all.filter(
                (apt) =>
                  String(apt.patient_id ?? apt.patient?.id) ===
                  String(patientId)
              )
            : all
        );
      })
      .catch((err) => console.error("خطأ في تحميل بيانات المريض:", err))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-tr from-sky-50 to-indigo-100 p-6 font-sans">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-indigo-700">
          👋 أهلًا{user?.name ? `، ${user.name}` : " بك"}
        </h1>
        <p className="text-gray-600 mt-1">
          من هنا تقدر تحجز موعد مع أي طبيب وتتابع مواعيدك.
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">🩺 الأطباء المتاحون</h2>
        {loading ? (
          <p className="text-gray-500">جاري التحميل…</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl shadow p-5 flex flex-col gap-2 hover:shadow-lg transition"
              >
                <div className="text-lg font-bold text-gray-800">
                  د. {doc.name}
                </div>
                <div className="text-indigo-600">{doc.specialty}</div>
                {doc.fee != null && (
                  <div className="text-gray-500 text-sm">
                    الكشف: {doc.fee} جنيه
                  </div>
                )}
                <Link
                  to={`/doctors/${doc.id}/add`}
                  className="mt-auto text-center bg-gradient-to-tr from-purple-700 to-indigo-600 text-white px-4 py-2 rounded-full shadow hover:opacity-90 transition"
                >
                  احجز موعدًا
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">📅 مواعيدي</h2>
        <div className="overflow-x-auto bg-white rounded-2xl shadow">
          <table className="w-full text-sm">
            <thead className="bg-indigo-100 text-indigo-800">
              <tr>
                {["الطبيب", "التخصص", "التاريخ", "الوقت", "الحالة"].map((h) => (
                  <th key={h} className="p-3 text-right whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {appointments.length ? (
                appointments.map((apt) => {
                  const st = STATUS[apt.status] ?? {
                    label: apt.status,
                    cls: "bg-gray-500",
                  };
                  return (
                    <tr key={apt.id} className="border-t hover:bg-gray-50">
                      <td className="p-3">د. {apt.doctor?.name}</td>
                      <td className="p-3">{apt.doctor?.specialty}</td>
                      <td className="p-3">{apt.date}</td>
                      <td className="p-3">{apt.time}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-white text-xs ${st.cls}`}
                        >
                          {st.label}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="p-4 text-center text-gray-500">
                    {loading ? "جاري التحميل…" : "لا توجد مواعيد بعد — احجز أول موعد من القائمة فوق"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
