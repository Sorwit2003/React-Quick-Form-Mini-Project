
import { useState } from "react";

import SurveyForm from "./components/SurveyForm";
import SurveyResult from "./components/SurveyResult";

import { validateSurvey } from "./utils/validation";

export default function App() {
  // เก็บข้อมูลจากแบบฟอร์ม
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    selectedMovie: "",
    comment: "",
  });

  // เก็บข้อความแจ้งเตือน
  const [errors, setErrors] = useState({});

  // ตรวจสอบสถานะการส่งแบบสำรวจ
  const [isSubmitted, setIsSubmitted] = useState(false);

  // จัดการการเปลี่ยนแปลงของ Input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // จัดการการเลือกภาพยนตร์
  const handleMovieChange = (event) => {
    setFormData({
      ...formData,
      selectedMovie: event.target.value,
    });
  };

  // จัดการความคิดเห็น
  const handleCommentChange = (event) => {
    setFormData({
      ...formData,
      comment: event.target.value,
    });
  };

  // จัดการการส่งแบบสำรวจ
  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateSurvey(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitted(true);
    }
  };

  // รีเซ็ตข้อมูลทั้งหมด
  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      selectedMovie: "",
      comment: "",
    });

    setErrors({});
    setIsSubmitted(false);
  };

  
return (
  <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-100 flex items-center justify-center p-4 sm:p-6">

    <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6 sm:p-10">

      <div className="text-center mb-8">

        <div className="text-5xl mb-4">
          🎬
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-indigo-700 mb-3">
          Movie Survey
        </h1>

        <p className="text-gray-500">
          สำรวจความชอบภาพยนตร์ของคุณ
        </p>

      </div>

      {isSubmitted ? (
        <SurveyResult
          formData={formData}
          onRestart={handleReset}
        />
      ) : (
        <SurveyForm
          formData={formData}
          errors={errors}
          onChange={handleChange}
          onMovieChange={handleMovieChange}
          onCommentChange={handleCommentChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
      )}

      <div className="text-center text-gray-400 text-sm mt-8">
        © 2026 Movie Survey App
      </div>

    </div>

  </div>
);

}

  

