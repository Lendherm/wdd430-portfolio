import NavLinks from "@/components/NavLinks";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <div className="max-w-4xl mx-auto px-4 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
        <div id="header-title" className="text-2xl font-bold">
          Luis Emilio Nathanael De la rosa Meneses
        </div>
        <NavLinks />
      </div>
    </header>
  );
}
