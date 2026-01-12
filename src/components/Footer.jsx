import { Facebook, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer({ onCategoryClick, onNewsletterClick }) {
  const categories = ["World", "Technology", "Business", "Sports"];

  return (
    <footer className="bg-[#3e2723] text-[#f5f1e8] py-10 px-5 mt-16 border-t-2 border-[#5d4037]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl mb-4 font-serif">The Watchtower</h3>
            <p className="text-sm mb-4">Truth in Every Edition</p>
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-70 transition-opacity">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:opacity-70 transition-opacity">
                <Twitter size={24} />
              </a>
              <a href="#" className="hover:opacity-70 transition-opacity">
                <Linkedin size={24} />
              </a>
              <a href="#" className="hover:opacity-70 transition-opacity">
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => onCategoryClick(cat)}
                    className="hover:opacity-70 transition-opacity"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:opacity-70 transition-opacity">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-70 transition-opacity">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-70 transition-opacity">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-70 transition-opacity">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Stay updated with our latest news</p>
            <button
              onClick={onNewsletterClick}
              className="flex items-center gap-2 px-5 py-2 bg-[#5d4037] rounded hover:bg-[#8d6e63] transition-colors text-sm"
            >
              <Mail size={18} /> Subscribe
            </button>
          </div>
        </div>

        <div className="text-center pt-5 border-t border-white/20 text-sm">
          <p className="mb-2">
            &copy; 2026 The Watchtower. All rights reserved.
          </p>
          <p>Established 1892 | Independent News Since the Beginning</p>
        </div>
      </div>
    </footer>
  );
}
