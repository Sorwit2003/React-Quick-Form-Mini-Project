
import { movies } from "../constants/movies";

export default function MovieList({
  selectedMovie,
  onChange,
  error,
}) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold mb-3">
        เลือกหนังที่คุณชอบ *
      </h2>

      <div className="space-y-3">
        {movies.map((movie) => (
          <label
            key={movie.title}
            className="flex items-center gap-3 border border-gray-200 rounded-xl p-4 cursor-pointer transition hover:bg-indigo-50 hover:border-indigo-400"
          >
            <input
              type="radio"
              name="selectedMovie"
              value={movie.title}
              checked={selectedMovie === movie.title}
              onChange={onChange}
              className="w-5 h-5 accent-indigo-600 cursor-pointer"
            />

            <div>
              <p className="font-medium">
                {movie.title}
              </p>

              <p className="text-sm text-gray-500">
                {movie.year} · {movie.director}
              </p>
            </div>
          </label>
        ))}
      </div>

      {error && (
        <p className="text-red-500 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  );
}
