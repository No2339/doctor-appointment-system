import useDoctorDashboard from "../../../hooks/useDoctorDashboard";
import DoctorProfile from "../../../components/DoctorProfile";
import Pagination from '@mui/material/Pagination';
import { useState } from "react";
import Countdown from "react-countdown";
import { useLang } from "../../../i18n.jsx";

export default function DoctorDashboard() {
  const { t } = useLang();
  const { doctor, appointments, loading, error ,completeAppointment ,role } = useDoctorDashboard();
  const [dateFilter, setDateFilter] = useState({ from: "", to: "" });
  const [status, setStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [search, setSearch] = useState("");
  const itemsPerPage = 10;

if (role !== "doctor") {
    return (
      <div className="text-center text-red-600 mt-10 text-xl">
        {t("accessDenied")}
      </div>
    );
  }
  
  const nextAppointment = appointments
  .filter(a => a.status !== 'completed' && new Date(`${a.date}T${a.time}`) > new Date())
  .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`))[0];


  const totalPending = appointments.filter(a => a.status === "pending").length;
  const totalCancelled = appointments.filter(a => a.status === "cancelled").length;
  const totalCompleted = appointments.filter(a => a.status === "completed").length;

  if (loading) return <p className="p-6">{t("loadingData")}</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  // ✅ فلترة المواعيد حسب التاريخ + الحالة + البحث بالاسم
  const filteredAppointments = appointments.filter((a) => {
    const date = a.date?.split("T")[0];
    const from = dateFilter.from || "0000-01-01";
    const to = dateFilter.to || "9999-12-31";
    const inRange = date >= from && date <= to;
    const matchStatus = status ? a.status === status : true;
    const matchSearch = a.patient.name.toLowerCase().includes(search.toLowerCase()) ||
  a.notes?.includes(search);
    
    return inRange && matchStatus && matchSearch;
  });
  const isNext = (a) =>
  nextAppointment?.id === a.id;

  const pageCount = Math.ceil(filteredAppointments.length / itemsPerPage);
  const currentItems = filteredAppointments.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center">{t("helloDoctor")}{doctor?.name}</h1>

      {/* ✅ الموعد القادم */}
  {nextAppointment && (
  <div className="bg-blue-100 text-blue-800 p-4 rounded mt-4">
    <span className={nextAppointment.status === 'completed' ? "text-green-600" : "text-gray-600"}>
      {t("nextAppointmentIn")}
    </span>
    <Countdown date={new Date(`${nextAppointment.date}T${nextAppointment.time}`)} />
  </div>
)}


      {/* ✅ إحصائيات الطبيب */}
      <DoctorProfile
        doctor={doctor}
        totalCompleted={totalCompleted}
        totalCancelled={totalCancelled}
        totalPending={totalPending}
      />

      {/* ✅ فلاتر التاريخ والحالة */}
      <div className="flex gap-4 flex-wrap mt-4 items-end">
        <div>
          <label className="block text-sm">{t("from")}</label>
          <input
            type="date"
            value={dateFilter.from}
            onChange={(e) => {
              setDateFilter({ ...dateFilter, from: e.target.value });
              setCurrentPage(0);
            }}
            className="border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm">{t("to")}</label>
          <input
            type="date"
            value={dateFilter.to}
            onChange={(e) => {
              setDateFilter({ ...dateFilter, to: e.target.value });
              setCurrentPage(0);
            }}
            className="border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm">{t("status")}</label>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setCurrentPage(0);
            }}
            className="border px-3 py-2 rounded"
          >
            <option value="">{t("allStatuses")}</option>
            <option value="completed">{t("done")}</option>
            <option value="cancelled">{t("cancelledF")}</option>
            <option value="pending">{t("inProgress")}</option>
          </select>
        </div>

        {/* زر إعادة تعيين الفلاتر */}
        <button
          onClick={() => {
            setDateFilter({ from: "", to: "" });
            setStatus("");
            setSearch("");
            setCurrentPage(0);
          }}
          className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
        >
          {t('reset')}
        </button>
      </div>

      {/* ✅ حقل البحث */}
      <input
        type="search"
        placeholder={t("searchPatient")}
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(0);
        }}
        className="border px-3 py-2 rounded mt-4 w-full sm:w-1/2"
      />

      {/* ✅ عدد النتائج */}
      <p className="text-sm text-gray-600 mt-2">
        {t("resultsShown")}{filteredAppointments.length}
      </p>

      {/* ✅ جدول المواعيد */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-300 mt-4">
          <thead>
            <tr className="bg-gray-100 text-start">
              <th className="border p-2">{t("colPatientName")}</th>
              <th className="border p-2">{t("colDate")}</th>
              <th className="border p-2">{t("colTime")}</th>
              <th className="border p-2">{t("colStatus")}</th>
              <th className="border p-2">{t("colNotes")}</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((a, idx) => (
                <tr key={idx} className={`text-start hover:bg-gray-50 ${isNext(a) ? "bg-blue-50 border-blue-400 border-s-4" : ""
 }`} >
                  <td className="border p-2">{a.patient.name}</td>
                  <td className="border p-2">{a.date}</td>
                  <td className="border p-2">{a.time}</td>
                  <td className="border p-2">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      a.status === "completed"
                        ? "bg-green-600"
                        : a.status === "cancelled"
                        ? "bg-red-500"
                        : "bg-yellow-500"
                    }`}>
                  
                      {a.status === "completed"
                        ? t("done")
                        : a.status === "cancelled"
                        ? t("cancelledF")
                        : t("inProgress")}
                    </span>
                 {a.status !== "completed" && (
  <button
    onClick={() => completeAppointment(a.id)} 
    className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
  >
    {t('markDone')}
  </button>
)}

                  </td>
                  <td className="border p-2">{a.notes || "—"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  {t("noMatching")}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* ✅ Pagination */}
        {pageCount > 1 && (
          <div className="mt-4 flex justify-center">
            <Pagination
              count={pageCount}
              page={currentPage + 1}
              onChange={(e, page) => setCurrentPage(page - 1)}
              color="primary"
            />
          </div>
        )}
      </div>

      {/* زر تسجيل الخروج */}
      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
      >
        {t('logout')}
      </button>
    </div>
  );
}
