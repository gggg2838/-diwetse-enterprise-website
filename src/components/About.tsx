import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[32px] relative z-10">
            <img 
              src="https://res.cloudinary.com/dcpyipxw7/image/upload/v1778969902/7657632d-3052-487c-98ef-98de95cc8576_xljbwg.png" 
              alt="Decor setup details" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative element - inspired by Recipe 6 */}
          <div className="absolute -bottom-8 -right-8 w-64 h-64 border border-stone-300 rounded-[32px] -z-10 hidden md:block" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start gap-8"
        >
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-stone-500 font-semibold mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">
              Crafting atmospheres that linger in the heart.
            </h2>
          </div>
          
          <div className="space-y-6 text-stone-600 font-light leading-relaxed">
            <p>
              At Diwetse Enterprise, we believe that every gathering tells a story. From joyous beginnings like baby showers and weddings, to meaningful milestones and farewells, we handle the essence of your event with care, creativity, and grace.
            </p>
            <p>
              Our culinary team and decor specialists work in perfect harmony to provide a seamless, stress-free experience. Whether you envision a minimalist modern aesthetic or a lavish traditional feast, we bring your vision to life.
            </p>
          </div>

          <div className="mt-4 border-l pl-6 border-stone-300">
            <p className="font-serif italic text-2xl text-stone-800">
              "We don't just decorate spaces or cater food; we curate feelings."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
