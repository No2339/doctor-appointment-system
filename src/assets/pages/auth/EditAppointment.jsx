import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
    const [data, setData] = useState([]);

  const [appointment, setAppointment] = useState({
    
    date: "",
    time: "",
    status: "",
    notes: "",
  });

  useEffect(() => {
    axios.get(`http://doctor-appointment-api.test/api/appointments/${id}`).then((res) => {
      setAppointment(res.data);
    });
  }, [id]);
   

  const handleChange = (e) => {
    setAppointment({ ...appointment, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://doctor-appointment-api.test/api/appointments/${id}`,
        {

    date: appointment.date,
    time: appointment.time,
    status: appointment.status,
    notes: appointment.notes,
  },
        
      );
      alert("✅ تم التحديث بنجاح");
window.location.href = `/doctors/${appointment.doctor_id}/show`;
    } catch (err) {
      console.error("❌ فشل التحديث", err);
      alert("حدث خطأ أثناء التحديث");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-4">تعديل موعد</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="date"
          name="date"
          value={appointment.date}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="time"
          name="time"
          value={appointment.time}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <select
          name="status"
          value={appointment.status}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
<option value="pending">Pending</option>
<option value="completed">completed</option>
<option value="cancelled">cancelled</option>

        </select>
        <textarea
          name="notes"
          value={appointment.notes}
          onChange={handleChange}
          placeholder="ملاحظات"
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          حفظ التعديلات
        </button>
      </form>
    </div>
  );
}
