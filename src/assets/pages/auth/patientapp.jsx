import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';

export default function BookAppointment() {
  const [specialty, setSpecialty] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const specialties = ["قلب", "أعصاب", "أطفال", "عظام"];
  const doctors = {
    قلب: ["د. أحمد عبدالسلام", "د. ريم سامي"],
    أعصاب: ["د. منى مصطفى"],
    أطفال: ["د. خالد رجب"],
    عظام: ["د. محمد علي"]
  };

  const availableTimes = ["10:00 صباحًا", "12:00 ظهرًا", "2:00 مساءً", "4:00 مساءً"];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!specialty || !doctor || !date || !time) {
      toast.error("يرجى تعبئة جميع الحقول المطلوبة");
      return;
    }
    toast.success("✅ تم حجز الموعد بنجاح!");
    // من هنا ترسل البيانات للسيرفر أو تخزن في قاعدة البيانات
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg p-8 rounded-lg">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">📅 احجز موعدك</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-1 text-gray-700">🩺 اختر التخصص:</label>
          <select value={specialty} onChange={(e) => {
            setSpecialty(e.target.value);
            setDoctor("");
          }} className="w-full p-2 border rounded">
            <option value="">-- اختر --</option>
            {specialties.map((spec, idx) => (
              <option key={idx} value={spec}>{spec}</option>
            ))}
          </select>
        </div>

        {specialty && (
          <div>
            <label className="block mb-1 text-gray-700">👨‍⚕️ اختر الطبيب:</label>
            <select value={doctor} onChange={(e) => setDoctor(e.target.value)} className="w-full p-2 border rounded">
              <option value="">-- اختر --</option>
              {doctors[specialty].map((doc, idx) => (
                <option key={idx} value={doc}>{doc}</option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block mb-1 text-gray-700">📆 اختر التاريخ:</label>
          <DatePicker
            selected={date}
            onChange={(date) => setDate(date)}
            className="w-full p-2 border rounded"
            dateFormat="dd/MM/yyyy"
            minDate={new Date()}
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-700">🕐 اختر الوقت:</label>
          <div className="grid grid-cols-2 gap-3">
            {availableTimes.map((slot, idx) => (
              <button type="button" key={idx} onClick={() => setTime(slot)}
                className={`p-2 border rounded ${time === slot ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block mb-1 text-gray-700">📄 ملاحظات (اختياري):</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            className="w-full p-2 border rounded"
            placeholder="اكتب حالتك الصحية أو سبب الزيارة..."
          />
        </div>

        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded w-full">
          تأكيد الحجز
        </button>
      </form>

      {/* ✅ مكون ToastContainer لعرض الإشعارات */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
