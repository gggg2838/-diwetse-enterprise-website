import { motion } from 'motion/react';
import { Baby, Church, PartyPopper, Utensils } from 'lucide-react';

const servicesList = [
  {
    title: "Weddings",
    description: "Elegant and timeless decor and full-service catering to make your special day truly unforgettable.",
    image: "https://res.cloudinary.com/dcpyipxw7/image/upload/v1778971885/wedding_-2108-4dc9-9ea0-92d7026c48fe_qvrg1x.png",
    icon: Church
  },
  {
    title: "Baby Showers",
    description: "Whimsical, beautiful settings and delicate treats celebrating the joy of new beginnings.",
    image: "https://res.cloudinary.com/dcpyipxw7/image/upload/v1778970834/cf9412be-49c3-4d82-8f29-7211917c94ae_lhhltn.png",
    icon: Baby
  },
  {
    title: "Funerals",
    description: "Respectful, comforting arrangements and thoughtful catering during your time of loss.",
    image: "https://res.cloudinary.com/dcpyipxw7/image/upload/v1778970629/funeral_ed89-4434-b19d-5a8e4cbb8b45_zcczff.png",
    icon: Utensils
  },
  {
    title: "Parties & Events",
    description: "Vibrant designs and delicious menus tailored for birthdays, corporate events, and private gatherings.",
    image: "https://res.cloudinary.com/dcpyipxw7/image/upload/v1778969902/7657632d-3052-487c-98ef-98de95cc8576_xljbwg.png",
    icon: PartyPopper
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-stone-900 text-stone-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-xs tracking-[0.2em] uppercase text-stone-400 font-semibold mb-4 block">Expertise</span>
          <h2 className="text-4xl md:text-6xl font-serif text-white">Our Services</h2>
          <div className="w-16 h-px bg-stone-600 mx-auto mt-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {servicesList.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden mb-8 relative rounded-tr-[40px] rounded-bl-[40px]">
                  <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-stone-900/60 backdrop-blur-md p-3 rounded-full border border-stone-700 text-white">
                     <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-serif mb-4 flex items-center justify-between">
                    {service.title}
                  </h3>
                  <p className="text-stone-400 font-light leading-relaxed max-w-md">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
