
export default function SurveyResult({
    formData,
    onRestart,
  }) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-6">
  🎉 ส่งแบบสำรวจสำเร็จ!
        </h2>
  
        <div className="text-left bg-indigo-50 border border-indigo-100 rounded-xl p-5 space-y-4">
          <p>
            <strong>ชื่อ:</strong> {formData.name}
          </p>
  
          <p>
            <strong>อีเมล:</strong> {formData.email}
          </p>
  
          <p>
            <strong>ภาพยนตร์ที่เลือก:</strong>{" "}
            {formData.selectedMovie}
          </p>
  
          <p>
            <strong>ความคิดเห็น:</strong>{" "}
            {formData.comment || "ไม่มีความคิดเห็น"}
          </p>
        </div>
  
        <button
          type="button"
          onClick={onRestart}
          className="mt-6 w-full bg-indigo-600 text-white rounded-xl py-3 font-medium hover:bg-indigo-700 transition shadow-md"
        >
          เริ่มทำแบบสำรวจใหม่
        </button>
      </div>    
    );
  }
  