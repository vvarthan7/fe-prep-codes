import Image from "next/image";
import Link from "next/link";

const exercises = [
  {
    id: 1,
    title: "Exercise 1 - Tab Component",
    url: "/tab",
    description: "A simple tab component implementation in React.",
  },
  {
    id: 2,
    title: "Exercise 2 - Accordion Component",
    url: "/accordion",
    description: "A simple accordion component implementation in React.",
  },
];

export default function Home() {
  return (
    <main>
      <h1 className="text-5xl text-center m-5">React Exercises</h1>
      <section className="flex gap-2.5 justify-center">
        {exercises.map((exercise) => (
          <div key={exercise.id} className="border p-4 my-4 rounded-lg">
            <h2 className="text-2xl font-bold mb-2">{exercise.title}</h2>
            <p className="mb-2">{exercise.description}</p>
            <Link href={exercise.url} className="text-blue-500 underline">
              View Code
            </Link>
          </div>
        ))}
      </section>
    </main>
  );
}
