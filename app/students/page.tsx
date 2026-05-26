"use client";

import { students } from "../data/students";
import StudentCard from "../components/StudentCard";

export default function StudentsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-blue-700">
          🎓 University Students
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            faculty={student.faculty}
            course={student.course}
            year={student.year}
            image={student.image}
            message={student.message}
          />
        ))}
      </div>
    </main>
  );
}