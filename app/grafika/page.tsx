import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const projects = [
  {
    title: "Grafiki 1",
    image: "/graf1.png",
    href: "",
  },
  {
    title: "Grafika 2",
    image: "/graf2.jpg",
    href: "",
  },
    {
    title: "Grafika 3",
    image: "/graf3.jpg",
    href: "",
  },
    {
    title: "I wiele więcej...",
    image: "/soon.png",
    href: "",
  },
];

export default function ProjectsPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url(/background.png)" }}
    >
      {/* STRZAŁKA POWRÓT */}
      <Link
        href="/"
        className="fixed top-6 left-6 z-50 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 border border-white/20 text-white backdrop-blur-sm hover:bg-black/70 transition"
        aria-label="Powrót do strony głównej"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* OVERLAY */}
      <div className="min-h-screen bg-black/70">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h1 className="text-4xl font-bold text-white mb-12">
            Grafiki
          </h1>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Link
                key={project.title}
                href={project.href}
                target="_blank"
                className="group"
              >
                <div className="border border-white/20 rounded-xl overflow-hidden bg-black/40 backdrop-blur-sm hover:border-white transition">
                  <div className="relative aspect-video">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition"
                    />
                  </div>

                  <div className="p-4 text-white text-lg font-medium">
                    {project.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}