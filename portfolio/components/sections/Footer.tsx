import { Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedinIn, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { BsThreads } from 'react-icons/bs';

export default function Footer() {
  return (
    <footer id="contact" className="py-24 bg-[var(--background)] border-t border-[var(--secondary)]/10">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center">
          <h2 className="text-4xl font-bold mb-12 text-[var(--foreground)] tracking-tight">Let's Connect</h2>
          
          <div className="grid md:grid-cols-3 gap-8 w-full">
            <div className="flex flex-col items-center p-6 bg-[var(--background)] border border-[var(--secondary)]/10 rounded-2xl hover:border-[var(--primary)]/30 transition-colors group">
              <div className="p-3 bg-[var(--primary)]/5 rounded-xl text-[var(--primary)] mb-4 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold text-[var(--secondary)] mb-2">Email</p>
              <div className="flex flex-col items-center gap-1">
                <a href="mailto:susanta400@gmail.com" className="text-[var(--foreground)] font-bold hover:text-[var(--primary)] transition-colors">susanta400@gmail.com</a>
                <a href="mailto:info@bongobiz.com" className="text-[var(--foreground)] font-bold hover:text-[var(--primary)] transition-colors">info@bongobiz.com</a>
              </div>
            </div>

            <div className="flex flex-col items-center p-6 bg-[var(--background)] border border-[var(--secondary)]/10 rounded-2xl hover:border-[var(--primary)]/30 transition-colors group">
              <div className="p-3 bg-[var(--primary)]/5 rounded-xl text-[var(--primary)] mb-4 group-hover:scale-110 transition-transform">
                <Phone size={24} />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold text-[var(--secondary)] mb-2">Phone</p>
              <a href="tel:+919733335466" className="text-[var(--foreground)] font-bold hover:text-[var(--primary)] transition-colors">+91 9733335466</a>
            </div>

            <div className="flex flex-col items-center p-6 bg-[var(--background)] border border-[var(--secondary)]/10 rounded-2xl hover:border-[var(--primary)]/30 transition-colors group">
              <div className="p-3 bg-[var(--primary)]/5 rounded-xl text-[var(--primary)] mb-4 group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold text-[var(--secondary)] mb-2">Location</p>
              <p className="text-[var(--foreground)] font-bold text-center">Kolkata, West Bengal, India</p>
            </div>
          </div>

          <div className="flex justify-center gap-6 mt-12 mb-8">
            <a href="https://www.linkedin.com/in/susanta-daw-ab6a9b179?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">
              <FaLinkedinIn size={24} />
            </a>
            <a href="https://www.facebook.com/share/1CMpi3kxL8/" target="_blank" rel="noopener noreferrer" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">
              <FaFacebookF size={24} />
            </a>
            <a href="https://www.instagram.com/susant_daw?igsh=MTV0amZnMXR3N3BiMQ==" target="_blank" rel="noopener noreferrer" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">
              <FaInstagram size={24} />
            </a>
            <a href="https://www.threads.com/@susant_daw" target="_blank" rel="noopener noreferrer" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">
              <BsThreads size={24} />
            </a>
          </div>

          <div className="mt-20 pt-8 border-t border-[var(--secondary)]/10 w-full text-center">
            <p className="text-[var(--secondary)] text-sm font-medium">
              © {new Date().getFullYear()} Susanta Daw. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
