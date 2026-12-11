
import TextField from "./TextField";
import MovieList from "./MovieList";

export default function SurveyForm({
  formData,
  errors,
  onChange,
  onMovieChange,
  onCommentChange,
  onSubmit,
  onReset,
}) {
  return (
    <form noValidate onSubmit={onSubmit}>
      <TextField
        label="ชื่อของคุณ *"
        type="text"
        name="name"
        value={formData.name}
        onChange={onChange}
        error={errors.name}
        placeholder="กรอกชื่อของคุณ"
      />

      <TextField
        label="อีเมล *"
        type="email"
        name="email"
        value={formData.email}
        onChange={onChange}
        error={errors.email}
        placeholder="example@email.com"
      />

      <MovieList
        selectedMovie={formData.selectedMovie}
        onChange={onMovieChange}
        error={errors.selectedMovie}
      />

      <div className="mb-6">
        <label className="block mb-2 font-medium">
          ความคิดเห็นเพิ่มเติม (ไม่บังคับ)
        </label>

        <textarea
          value={formData.comment}
          onChange={onCommentChange}
          placeholder="แสดงความคิดเห็นเกี่ยวกับภาพยนตร์..."
          className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          rows="4"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onReset}
          className="flex-1 border border-gray-300 text-gray-700 rounded-xl py-3 font-medium hover:bg-gray-100 transition"
        >
          รีเซ็ต
        </button>

        <button
          type="submit"
          className="flex-1 bg-indigo-600 text-white rounded-xl py-3 font-medium hover:bg-indigo-700 transition shadow-md"
        >
          ส่งแบบสำรวจ
        </button>
      </div>
    </form>
  );
}
