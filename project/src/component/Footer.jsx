import { FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-green-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* About Us */}
        <div>
          <h3 className="font-bold mb-4">About Us</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/consult">Consult</a></li>
          </ul>
        </div>

        {/* Your Account */}
        <div>
          <h3 className="font-bold mb-4">Your Account</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/login">Login</a></li>
            <li><a href="/signup">Create Account</a></li>
            <li><a href="/rewards">Rewards</a></li>
            <li><a href="/track">Track Order</a></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="font-bold mb-4">Policies</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/terms">Terms & Conditions</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/shipping">Shipping Policy</a></li>
            <li><a href="/returns">Return Policy</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-bold mb-4">Let's Connect</h3>
          <div className="flex gap-6 text-2xl">
            <a href="https://instagram.com/dadhimatiayurvedic" target="_blank" rel="noreferrer">
              <FaInstagram className="hover:text-pink-500 transition" />
            </a>
            <a href="https://facebook.com/dadhimatiayurvedic" target="_blank" rel="noreferrer">
              <FaFacebook className="hover:text-blue-500 transition" />
            </a>
            <a href="https://youtube.com/@dadhimatiayurvedic" target="_blank" rel="noreferrer">
              <FaYoutube className="hover:text-red-500 transition" />
            </a>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="text-center mt-8 text-sm">
        📞 9783865031 | 🏠 Fatehpur Shekhawati, Sikar  
        <br />
        © 2026, Dadhimati Ayurvedic
      </div>
    </footer>
  );
}

export default Footer;
