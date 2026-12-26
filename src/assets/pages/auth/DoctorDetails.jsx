// DoctorDetails.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function DoctorDetails() {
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


  if (!doctor) return <p className="text-center mt-10">⏳ تحميل البيانات...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow mt-10">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4">👨‍⚕️ تفاصيل الدكتور</h2>
      <div className="space-y-2 mb-6">
        <p><strong>الاسم:</strong> {doctor.name}</p>
        <p><strong>البريد الإلكتروني:</strong> {doctor.email}</p>
        <p><strong>التخصص:</strong> {doctor.specialty}</p>
      </div>
 <button
  className="text-blue-600 hover:underline"
  onClick={() => navigate(`/doctors/${doctor.id}/add`)}
>
  تعديل
</button>
      <h3 className="text-lg font-semibold text-indigo-600 mb-2">📅 مواعيده:</h3>
      <table className="w-full text-sm border">
        <thead className="bg-indigo-100 text-indigo-800">
          <tr>
            <th className="p-2 text-right">المريض</th>
            <th className="p-2 text-right">التاريخ</th>
            <th className="p-2 text-right">الوقت</th>
            <th className="p-2 text-right">الحالة</th>
          </tr>
        </thead>
        {appointments.map((apt) => (
      <tr key={apt.id} className="border-t hover:bg-gray-50">
        <td className="p-2 text-right">
          {apt.patient?.name || "غير متوفر"}
        </td>
        <td className="p-2 text-right">{apt.date}</td>
        <td className="p-2 text-right">{apt.time}</td>
        <button
  className="text-blue-600 hover:underline"
  onClick={() => navigate(`/doctors/${apt.id}/editapp`)}
>
  تعديل
</button>
        <td className="p-2 text-right">
          <span
            className={`px-2 py-1 rounded text-white text-xs ${
              apt.status === "completed"
                ? "bg-green-500"
                : apt.status === "cancelled"
                ? "bg-red-500"
                : "bg-yellow-500"
            }`}
          >
        {apt.status}
      </span>
    </td>
  </tr>
))}

      </table>
    </div>
  );
}
