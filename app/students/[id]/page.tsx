import { students } from "../../data/students";
import Image from "next/image";

export default async function StudentProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="p-10 text-center text-red-500">
        Student not found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      
      <div className="bg-white shadow-2xl rounded-2xl max-w-xl w-full overflow-hidden">

        <Image
          src={student.image}
          alt={student.name}
          width={600}
          height={400}
          className="w-full h-80 object-cover"
        />

        <div className="p-8">

          <h1 className="text-4xl font-bold text-blue-700">
            {student.name}
          </h1>

          <p className="text-gray-600 mt-2">
            {student.course}
          </p>

          <p className="text-gray-500">
            Faculty of {student.faculty}
          </p>

          <p className="text-gray-400 mb-4">
            {student.year}
          </p>

          <div className="bg-gray-100 p-4 rounded-xl italic text-gray-700">
            "{student.message}"
          </div>

        </div>
      </div>

    </main>
  );
}