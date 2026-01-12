import { X } from "lucide-react";

export default function NewsletterModal({ onSubscribe, onClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    onSubscribe(email);
    e.target.reset();
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-5"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[#faf8f3] rounded-lg max-w-md w-full p-10 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:opacity-70 transition-opacity"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl mb-3 text-[#3e2723] font-serif">
          Subscribe to Our Newsletter
        </h2>
        <p className="mb-6 text-[#2c1810]">
          Get the latest news delivered directly to your inbox.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="w-full px-3 py-3 mb-4 border-2 border-[#d7ccc8] rounded text-sm focus:outline-none focus:border-[#5d4037]"
          />
          <button
            type="submit"
            className="w-full py-3 bg-[#3e2723] text-[#f5f1e8] uppercase tracking-wider text-sm rounded hover:bg-[#5d4037] transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
