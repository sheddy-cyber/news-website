export default function Toast({ message, type = "success" }) {
  return (
    <div
      className={`fixed bottom-8 right-8 px-6 py-4 rounded shadow-lg z-50 animate-slide-in ${
        type === "success" ? "bg-green-600" : "bg-red-600"
      } text-white font-sans text-sm`}
    >
      {message}
    </div>
  );
}
