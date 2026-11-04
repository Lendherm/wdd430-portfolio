export default function Contact() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Contact</h1>
      <p className="text-lg text-gray-700 mb-4">
        Thanks for visiting my portfolio. This is a placeholder contact page for
        practicing Next.js client-side navigation with the Link component.
      </p>
      <p className="text-gray-700">
        Email:{" "}
        <a href="mailto:lendherm@example.com" className="text-blue-600 hover:underline">
          lendherm@example.com
        </a>
      </p>
    </main>
  );
}
