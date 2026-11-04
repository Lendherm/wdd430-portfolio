import Link from "next/link";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-4xl mx-auto px-4 py-8">
      <nav className="mb-8 flex flex-wrap gap-2 text-sm sm:text-base">
        <Link
          href="/projects"
          className="rounded-md bg-blue-50 px-3 py-2 font-medium text-blue-700 hover:bg-blue-100"
        >
          Overview
        </Link>
        <Link
          href="/projects/opensource"
          className="rounded-md bg-blue-50 px-3 py-2 font-medium text-blue-700 hover:bg-blue-100"
        >
          Open Source
        </Link>
        <Link
          href="/projects/school"
          className="rounded-md bg-blue-50 px-3 py-2 font-medium text-blue-700 hover:bg-blue-100"
        >
          School
        </Link>
      </nav>
      {children}
    </section>
  );
}
