import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useLang } from "../../i18n.jsx";
export default function AdminDashboard() {
  const { t } = useLang();
  const [countstats, setcountStats] = useState([]);
  const [countdoctors, setDoctor] = useState([]);
  const [data, setData] = useState([]);
  const [countPatient, setPatients] = useState([]);
  const [Patient, setpatients] = useState([]);
  const [countappointments, setcountapp] = useState([]);
  const [appointments, setappointments] = useState([]);
  const navigate = useNavigate();

  const stats = [
  {
    icon: "👨‍⚕️",
    label: t("doctors"),
    value: countdoctors.countdoctors,
    bg: "bg-purple-600",
  },
  {
    icon: "👥",
    label: t("patients"),
    value: countPatient.countPatient,
    bg: "bg-blue-500",
  },
  {
    icon: "📅",
    label: t("totalAppointments"),
    value: countappointments.countappointments,
    bg: "bg-pink-400",
  },
  {
    icon: "⏰",
    label: t("todayAppointments"),
    value: countstats.countstats,
    bg: "bg-sky-400",
  },
];
  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };
    axios.get("http://doctor-appointment-api.test/api/stats", { headers }).then(res => setcountStats(res.data));
    axios.get("http://doctor-appointment-api.test/api/doctors", { headers }).then(res => {
      setDoctor(res.data);
      setData(res.data.data);
    });
    axios.get("http://doctor-appointment-api.test/api/patients", { headers }).then(res => {
      setPatients(res.data);
      setpatients(res.data.data);
    });
    axios.get("http://doctor-appointment-api.test/api/appointments", { headers }).then(res => {
      setcountapp(res.data);
      setappointments(res.data.data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-tr from-sky-50 to-indigo-100 p-6 font-sans">
      <header className="flex justify-between items-center mb-8 animate-fade-in">
        <h1 className="text-4xl font-extrabold text-indigo-700 tracking-wide">{t("adminDashboard")}</h1>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="bg-red-500 text-white px-4 py-2 rounded-full shadow hover:bg-red-600 transition"
        >🚪 {t("logout")}</button>
      </header>





<section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
  {stats.map((item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`text-white rounded-2xl p-5 flex flex-col items-center shadow-xl ${item.bg}`}
    >
      <div className="text-4xl mb-2">{item.icon}</div>
      <div className="text-sm">{item.label}</div>
      <div className="text-2xl font-bold mt-1">{item.value}</div>
    </motion.div>
  ))}
</section>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-2xl font-bold text-indigo-700">🩺 {t("doctors")}</h2>
            <a href="/AddDoctor" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow transition">{t("addDoctor")}</a>
          </div>
          <ul className="bg-white p-4 rounded-2xl shadow w-full">
            {data.map((doc) => (
              <li key={doc.id} className="py-3 flex justify-between items-center border-b hover:bg-gray-50">
                <span className="text-gray-700 font-medium">{doc.name}</span>
                <div className="flex gap-2">
                  <button
                    className="text-blue-600 hover:underline"
                    onClick={() => navigate(`/doctors/${doc.id}/edit`)}
                  >{t("edit")}</button>
                  <button
                    className="text-blue-600 hover:underline"
                    onClick={() => navigate(`/doctors/${doc.id}/show`)}
                  >{t("view")}</button>
                  <button className="text-red-600 hover:underline">{t("delete")}</button>
                </div>
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h2 className="text-2xl font-bold mb-3 text-indigo-700">🧑 {t("patients")}</h2>
          <ul className="bg-white p-4 rounded-2xl shadow w-full">
            {Patient.map((p) => (
              <li key={p.id} className="py-3 flex justify-between items-center border-b hover:bg-gray-50">
                <span className="text-gray-700 font-medium">{p.name}</span>
                <button className="text-red-600 hover:underline">{t("delete")}</button>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mt-10"
      >
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-indigo-700">{t("appointments")}</h2>

          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <select className="flex-1 bg-white border rounded-lg p-2 text-sm">
              <option>{t("allDoctors")}</option>
            </select>
            <select className="flex-1 bg-white border rounded-lg p-2 text-sm">
              <option>{t("allDates")}</option>
            </select>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="w-full text-sm">
              <thead className="bg-indigo-100 text-indigo-800">
                <tr>
                  {[t("colDoctor"), t("colPatient"), t("colDate"), t("colTime"), t("colStatus")].map((h) => (
                    <th key={h} className="p-3 text-start whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {appointments.length ? (
                  appointments.map((apt) => (
                    <tr key={apt.id} className="border-t hover:bg-gray-50">
                      <td className="p-3">{apt.doctor.name}</td>
                      <td className="p-3">{apt.patient.name}</td>
                      <td className="p-3">{apt.date}</td>
                      <td className="p-3">{apt.time}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-white text-xs ${
                          apt.status === "pending" || apt.status === "Scheduled"
                            ? "bg-amber-500"
                            : apt.status === "cancelled" || apt.status === "Cancelled"
                            ? "bg-red-500"
                            : "bg-emerald-500"
                        }`}>
                          {{ pending: t("statusPending"), completed: t("statusCompleted"), cancelled: t("statusCancelled") }[apt.status] ?? apt.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-4 text-center text-gray-500">{t("noAppointments")}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
