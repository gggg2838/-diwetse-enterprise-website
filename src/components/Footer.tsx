import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-200 text-stone-900 pt-24 pb-12 px-6 md:px-12 border-t border-stone-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 mb-20">
          
          <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-8">
            <h2 className="text-3xl font-serif">Diwetse Enterprise</h2>
            <p className="font-light text-stone-600 leading-relaxed">
              Elevating events through bespoke decor and exquisite catering. Let us make your next gathering an unforgettable experience.
            </p>
            <div className="flex gap-4 items-center">
              <a href="#" className="w-10 h-10 rounded-full border border-stone-400 flex items-center justify-center hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-stone-400 flex items-center justify-center hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-7 lg:col-span-8 grid sm:grid-cols-2 gap-12">
            <div className="flex flex-col gap-6">
              <h3 className="text-sm uppercase tracking-widest font-semibold">Contact Us</h3>
              <ul className="space-y-4 font-light text-stone-600">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 mt-0.5 text-stone-900" />
                  <span>+27 (0) 67 810 1013 / +27 (0) 83 426 8064</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 flex-shrink-0 mt-0.5 text-stone-900" />
                  <span>Gaopalelwemorake321@gmail.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-stone-900" />
                  <span>Gauteng, Pretoria</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <h3 className="text-sm uppercase tracking-widest font-semibold">Inquire</h3>
              <p className="font-light text-stone-600 mb-2">Ready to plan your event? Send us a message.</p>
              <form 
                className="flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const name = formData.get('name');
                  const email = formData.get('email');
                  const message = formData.get('message');
                  
                  const subject = `Event Inquiry from ${name}`;
                  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
                  
                  window.location.href = `mailto:Gaopalelwemorake321@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                }}
              >
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="Your Name" 
                  className="bg-transparent border-b border-stone-400 py-2 px-1 focus:outline-none focus:border-stone-900 transition-colors"
                />
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="Email Address" 
                  className="bg-transparent border-b border-stone-400 py-2 px-1 focus:outline-none focus:border-stone-900 transition-colors"
                />
                <textarea 
                  name="message"
                  required
                  placeholder="Tell us about your event..." 
                  className="bg-transparent border-b border-stone-400 py-2 px-1 focus:outline-none focus:border-stone-900 transition-colors resize-none h-20"
                />
                <button type="submit" className="mt-4 bg-stone-900 text-white font-medium text-sm tracking-widest uppercase py-3 rounded-full hover:bg-stone-800 transition-colors">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-stone-300 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest text-stone-500">
          <p>&copy; {new Date().getFullYear()} Diwetse Enterprise.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
