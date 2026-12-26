import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useLang } from "../../../i18n.jsx";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://doctor-appointment-api.test/api";

const STATUS = {
  pending: { key: "statusPending", cls: "bg-amber-500" },
  completed: { key: "statusCompleted", cls: "bg-emerald-500" },
  cancelled: { key: "statusCancelled", cls: "bg-red-500" },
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
  const { t, ts, lang } = useLang();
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
    <div className="min-h-screen bg-gradient-to-tr from-sky-50 to-indigo-100 p-6 font-sans">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-indigo-700">
          {user?.name ? `${t("hello")}${lang === "ar" ? "،" : ","} ${user.name}` : t("helloGuest")}
        </h1>
        <p className="text-gray-600 mt-1">
          {t("patientIntro")}
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">{t("availableDoctors")}</h2>
        {loading ? (
          <p className="text-gray-500">{t("loading")}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl shadow p-5 flex flex-col gap-2 hover:shadow-lg transition"
              >
                <div className="text-lg font-bold text-gray-800">
                  {t("doctorPrefix")}{doc.name}
                </div>
                <div className="text-indigo-600">{ts(doc.specialty)}</div>
                {doc.fee != null && (
                  <div className="text-gray-500 text-sm">
                    {t("fee")}: {doc.fee} {t("currency")}
                  </div>
                )}
                <Link
                  to={`/doctors/${doc.id}/add`}
                  className="mt-auto text-center bg-gradient-to-tr from-purple-700 to-indigo-600 text-white px-4 py-2 rounded-full shadow hover:opacity-90 transition"
                >
                  {t('bookAppointment')}
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">{t("myAppointments")}</h2>
        <div className="overflow-x-auto bg-white rounded-2xl shadow">
          <table className="w-full text-sm">
            <thead className="bg-indigo-100 text-indigo-800">
              <tr>
                {[t("colDoctor"), t("colSpecialty"), t("colDate"), t("colTime"), t("colStatus")].map((h) => (
                  <th key={h} className="p-3 text-start whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {appointments.length ? (
                appointments.map((apt) => {
                  const st = STATUS[apt.status] ?? {
                    key: null,
                    cls: "bg-gray-500",
                  };
                  return (
                    <tr key={apt.id} className="border-t hover:bg-gray-50">
                      <td className="p-3">{t("doctorPrefix")}{apt.doctor?.name}</td>
                      <td className="p-3">{ts(apt.doctor?.specialty)}</td>
                      <td className="p-3">{apt.date}</td>
                      <td className="p-3">{apt.time}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-white text-xs ${st.cls}`}
                        >
                          {st.key ? t(st.key) : apt.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="p-4 text-center text-gray-500">
                    {loading ? t("loading") : t("noAppointmentsYet")}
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
