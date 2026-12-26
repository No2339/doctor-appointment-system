// DoctorDetails.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useLang } from "../../../i18n.jsx";
export default function DoctorDetails() {
  const { t, ts } = useLang();
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
const [appointments, setAppointments] = useState([]);
  const token = localStorage.getItem("token");

 useEffect(() => {
  axios.get(`http://doctor-appointment-api.test/api/doctors/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  .then((res) => setDoctor(res.data))
  .catch((err) => console.error("❌ فشل تحميل بيانات الدكتور", err));
  
axios.get(`http://doctor-appointment-api.test/api/appointments`, {
  headers: { Authorization: `Bearer ${token}` },
})
.then((res) => {
  console.log("📅 كل المواعيد:", res.data);
  const list =  res.data.data ;
  const filtered = list.filter((apt) => apt.doctor_id == id);
  setAppointments(filtered);
})
.catch((err) => console.error("❌ فشل تحميل المواعيد", err));

}, [id]);


  if (!doctor) return <p className="text-center mt-10">{t("loadingDetails")}</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow mt-10">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4">{t("doctorDetails")}</h2>
      <div className="space-y-2 mb-6">
        <p><strong>{t("profileName")}</strong> {doctor.name}</p>
        <p><strong>{t("emailFull")}:</strong> {doctor.email}</p>
        <p><strong>{t("profileSpecialty")}</strong> {ts(doctor.specialty)}</p>
      </div>
 <button
  className="text-blue-600 hover:underline"
  onClick={() => navigate(`/doctors/${doctor.id}/add`)}
>
  {t('edit')}
</button>
      <h3 className="text-lg font-semibold text-indigo-600 mb-2">{t("hisAppointments")}</h3>
      <table className="w-full text-sm border">
        <thead className="bg-indigo-100 text-indigo-800">
          <tr>
            <th className="p-2 text-start">{t("colPatient")}</th>
            <th className="p-2 text-start">{t("colDate")}</th>
            <th className="p-2 text-start">{t("colTime")}</th>
            <th className="p-2 text-start">{t("colStatus")}</th>
          </tr>
        </thead>
        {appointments.map((apt) => (
      <tr key={apt.id} className="border-t hover:bg-gray-50">
        <td className="p-2 text-start">
          {apt.patient?.name || t("notAvailable")}
        </td>
        <td className="p-2 text-start">{apt.date}</td>
        <td className="p-2 text-start">{apt.time}</td>
        <button
  className="text-blue-600 hover:underline"
  onClick={() => navigate(`/doctors/${apt.id}/editapp`)}
>
  {t('edit')}
</button>
        <td className="p-2 text-start">
          <span
            className={`px-2 py-1 rounded text-white text-xs ${
              apt.status === "completed"
                ? "bg-green-500"
                : apt.status === "cancelled"
                ? "bg-red-500"
                : "bg-yellow-500"
            }`}
          >
        {{ pending: t("statusPending"), completed: t("statusCompleted"), cancelled: t("statusCancelled") }[apt.status] ?? apt.status}
      </span>
    </td>
  </tr>
))}

      </table>
    </div>
  );
}
