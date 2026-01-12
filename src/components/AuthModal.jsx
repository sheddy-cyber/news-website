import { X } from "lucide-react";

export default function AuthModal({
  authTab,
  setAuthTab,
  onSignIn,
  onSignUp,
  onClose,
}) {
  const handleSignIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    onSignIn(email, password);
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    onSignUp(name, email, password);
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

        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setAuthTab("signin")}
            className={`flex-1 py-2 text-sm uppercase transition-all ${
              authTab === "signin"
                ? "bg-[#3e2723] text-[#f5f1e8] border-2 border-[#3e2723]"
                : "bg-transparent text-[#2c1810] border-2 border-[#d7ccc8]"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setAuthTab("signup")}
            className={`flex-1 py-2 text-sm uppercase transition-all ${
              authTab === "signup"
                ? "bg-[#3e2723] text-[#f5f1e8] border-2 border-[#3e2723]"
                : "bg-transparent text-[#2c1810] border-2 border-[#d7ccc8]"
            }`}
          >
            Sign Up
          </button>
        </div>

        {authTab === "signin" ? (
          <form onSubmit={handleSignIn}>
            <h2 className="text-2xl mb-5 text-[#3e2723] font-serif">
              Welcome Back
            </h2>
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full px-3 py-2 mb-4 border-2 border-[#d7ccc8] rounded text-sm focus:outline-none focus:border-[#5d4037]"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              className="w-full px-3 py-2 mb-4 border-2 border-[#d7ccc8] rounded text-sm focus:outline-none focus:border-[#5d4037]"
            />
            <button
              type="submit"
              className="w-full py-3 bg-[#3e2723] text-[#f5f1e8] uppercase tracking-wider text-sm rounded hover:bg-[#5d4037] transition-colors"
            >
              Sign In
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignUp}>
            <h2 className="text-2xl mb-5 text-[#3e2723] font-serif">
              Create Account
            </h2>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              className="w-full px-3 py-2 mb-4 border-2 border-[#d7ccc8] rounded text-sm focus:outline-none focus:border-[#5d4037]"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full px-3 py-2 mb-4 border-2 border-[#d7ccc8] rounded text-sm focus:outline-none focus:border-[#5d4037]"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              className="w-full px-3 py-2 mb-4 border-2 border-[#d7ccc8] rounded text-sm focus:outline-none focus:border-[#5d4037]"
            />
            <button
              type="submit"
              className="w-full py-3 bg-[#3e2723] text-[#f5f1e8] uppercase tracking-wider text-sm rounded hover:bg-[#5d4037] transition-colors"
            >
              Sign Up
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
