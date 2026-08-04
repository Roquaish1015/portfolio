import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiSend } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

import SectionHeading from '../ui/SectionHeading';
import MagneticButton from '../ui/MagneticButton';
import { portfolioData } from '../../portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.send(
        'service_wojwkvn',
        'template_wq85xrc',
        formData,
        'uvuugznnN-Wnjd83w'
      );

      alert('✅ Message sent successfully!');

      setFormData({
        from_name: '',
        from_email: '',
        message: '',
      });
    } catch (error) {
      console.error(error);
      alert('❌ Failed to send message. Please try again.');
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="py-24 relative z-10 mb-12">
      <div className="container mx-auto px-6 lg:px-12">

        <SectionHeading subtitle="Get In Touch">
          Contact Me
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">

          {/* Contact Info */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-grotesk font-bold text-white mb-6">
              Let's build something extraordinary together.
            </h3>

            <p className="text-gray-400 mb-12">
              Currently open for internships, freelance work,
              collaborations and exciting AI projects.
            </p>

            <div className="flex flex-col gap-6">

              <div className="flex items-center gap-6">

                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FiMail size={24} />
                </div>

                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">
                    Email
                  </p>

                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="text-xl text-white font-medium hover:text-accent transition-colors"
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>

              </div>

            </div>

          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-8 md:p-10 rounded-3xl"
          >

            <form
              onSubmit={sendEmail}
              className="flex flex-col gap-6"
            >

              <div>

                <label className="text-gray-300 mb-2 block">
                  Name
                </label>

                <input
                  type="text"
                  name="from_name"
                  value={formData.from_name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none"
                />

              </div>

              <div>

                <label className="text-gray-300 mb-2 block">
                  Email
                </label>

                <input
                  type="email"
                  name="from_email"
                  value={formData.from_email}
                  onChange={handleChange}
                  required
                  placeholder="Your Email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none"
                />

              </div>

              <div>

                <label className="text-gray-300 mb-2 block">
                  Message
                </label>

                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none resize-none"
                />

              </div>

              <MagneticButton className="w-full">

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2 transition-colors"
                >
                  <FiSend />

                  {loading ? 'Sending...' : 'Send Message'}

                </button>

              </MagneticButton>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;