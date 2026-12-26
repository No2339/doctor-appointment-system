import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import { useLang } from "../../../i18n.jsx";

export default function BookAppointment() {
  const { t, ts } = useLang();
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

  const availableTimes = [t("time10"), t("time12"), t("time14"), t("time16")];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!specialty || !doctor || !date || !time) {
      toast.error(t("fillRequired"));
      return;
    }
    toast.success(t("bookingSuccess"));
    // من هنا ترسل البيانات للسيرفر أو تخزن في قاعدة البيانات
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg p-8 rounded-lg">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">{t("bookYourAppointment")}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-1 text-gray-700">{t("chooseSpecialty")}</label>
          <select value={specialty} onChange={(e) => {
            setSpecialty(e.target.value);
            setDoctor("");
          }} className="w-full p-2 border rounded">
            <option value="">{t("choose")}</option>
            {specialties.map((spec, idx) => (
              <option key={idx} value={spec}>{ts(spec)}</option>
            ))}
          </select>
        </div>

        {specialty && (
          <div>
            <label className="block mb-1 text-gray-700">{t("chooseDoctorLabel")}</label>
            <select value={doctor} onChange={(e) => setDoctor(e.target.value)} className="w-full p-2 border rounded">
              <option value="">{t("choose")}</option>
              {doctors[specialty].map((doc, idx) => (
                <option key={idx} value={doc}>{doc}</option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block mb-1 text-gray-700">{t("chooseDate")}</label>
          <DatePicker
            selected={date}
            onChange={(date) => setDate(date)}
            className="w-full p-2 border rounded"
            dateFormat="dd/MM/yyyy"
            minDate={new Date()}
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-700">{t("chooseTime")}</label>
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
          <label className="block mb-1 text-gray-700">{t("notesOptional")}</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            className="w-full p-2 border rounded"
            placeholder={t("notesPlaceholder")}
          />
        </div>

        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded w-full">
          {t('confirmBooking')}
        </button>
      </form>

      {/* ✅ مكون ToastContainer لعرض الإشعارات */}
      <ToastContainer position="top-right" autoClose={3000} rtl={localStorage.getItem("lang") !== "en"} />
    </div>
  );
}
