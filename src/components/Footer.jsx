// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-white text-gray-600 text-center py-3 border-t mt-auto">
      <p className="text-sm">
        © {new Date().getFullYear()} <span className="font-semibold text-blue-600">QBMS Dashboard</span> — All rights reserved.
      </p>
    </footer>
  );
}
