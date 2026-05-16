import { motion } from 'motion/react';

const images = [
  "https://res.cloudinary.com/dcpyipxw7/image/upload/v1778970834/cf9412be-49c3-4d82-8f29-7211917c94ae_lhhltn.png",
  "https://res.cloudinary.com/dcpyipxw7/image/upload/v1778969902/7657632d-3052-487c-98ef-98de95cc8576_xljbwg.png",
  "https://res.cloudinary.com/dcpyipxw7/image/upload/v1778971885/wedding_-2108-4dc9-9ea0-92d7026c48fe_qvrg1x.png",
  "https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1769&q=80"
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <span className="text-xs tracking-[0.2em] uppercase text-stone-500 font-semibold mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900">
            A Glimpse of Magic
          </h2>
        </div>
        <p className="text-stone-500 font-light max-w-sm">
          Browse through some of our favorite setups, floral designs, and culinary presentations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`group relative overflow-hidden bg-stone-200 ${
              index === 3 ? "md:col-span-2 lg:col-span-2 aspect-[16/9]" : "aspect-[4/5]"
            }`}
          >
            <img
              src={img}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-colors duration-500" />
          </motion.div>
        ))}
      </div>
      
      <div className="mt-16 flex justify-center">
        <a
          href="https://instagram.com" 
          target="_blank" 
          rel="noreferrer"
          className="border border-stone-900 text-stone-900 px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors"
        >
          View More on Instagram
        </a>
      </div>
    </section>
  );
}
