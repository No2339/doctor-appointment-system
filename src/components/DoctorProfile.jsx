export default function DoctorProfile({ doctor, totalCompleted ,totalCancelled,totalPending }) {
  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-2">👨‍⚕️ ملف الطبيب</h2>
      <p><strong>الاسم:</strong> {doctor?.name}</p>
      <p><strong>البريد:</strong> {doctor?.email}</p>
      <p><strong>التخصص:</strong> {doctor?.doctor?.specialty}</p>
      <p><strong>عدد المرضى الذين تمت معاينتهم:</strong> {totalCompleted}</p>
      <p><strong>عدد المرض الذين تمت الغاء الحجز</strong> {totalCancelled}</p>
      <p><strong>عدد المرض فى قيد التنفيذز</strong> {totalPending}</p>

    </div>
  );
}
