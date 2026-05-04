import { Mail, Phone, MapPin, Linkedin, Github,  Instagram } from "lucide-react";


const Contact = () => {
  return (
    <section id="contact" className="min-h-screen bg-[#0b0118] text-white w-11/12 px-6 py-20">

      <div className="max-w-6xl mx-auto">

        {/* HERO */}

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">

          <div>
            <h1 className="text-5xl font-bold mb-6">
              Get In <span className="text-purple-400">Touch</span>
            </h1>

            <p className="text-gray-400 leading-relaxed">
              Feel free to reach out for any questions or collaborations.
              I'm always open to discussing new projects, creative ideas,
              or opportunities.
            </p>
          </div>
        </div>


        {/* CONTACT GRID */}

        <div className="grid md:grid-cols-2 gap-16">

          {/* FORM */}

          <div className="bg-[#14052c] p-8 rounded-2xl border border-purple-800">

            <h2 className="text-2xl font-semibold mb-6">
              Send Me a Message
            </h2>

            <form
              action="https://formspree.io/f/your-id"
              method="POST"
              className="space-y-5"
            >

              <div>
                <label className="text-sm text-gray-400">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  className="w-full mt-2 p-3 rounded-lg bg-[#0b0118] border border-purple-700 outline-none focus:border-purple-500"
                />
              </div>


              <div>
                <label className="text-sm text-gray-400">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  className="w-full mt-2 p-3 rounded-lg bg-[#0b0118] border border-purple-700 outline-none focus:border-purple-500"
                />
              </div>


              <div>
                <label className="text-sm text-gray-400">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  className="w-full mt-2 p-3 rounded-lg bg-[#0b0118] border border-purple-700 outline-none focus:border-purple-500"
                />
              </div>


              <div>
                <label className="text-sm text-gray-400">
                  Message
                </label>

                <textarea
                  rows={5}
                  name="message"
                  required
                  className="w-full mt-2 p-3 rounded-lg bg-[#0b0118] border border-purple-700 outline-none focus:border-purple-500 resize-none"
                />
              </div>


              <button
                type="submit"
                className="w-full py-3 bg-purple-600 rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Send Message
              </button>

            </form>

          </div>


          {/* CONTACT INFO */}

          <div>

            <h2 className="text-2xl font-semibold mb-8">
              Contact Information
            </h2>

            <div className="space-y-6 text-gray-300">

              <div className="flex items-center gap-4">
                <Mail className="text-purple-400"/>
                <span>avinash.kumar.bind08@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-purple-400"/>
                <span>India</span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-purple-400"/>
                <span>+91 7080878824</span>
              </div>

            </div>


            {/* SOCIALS */}

            <h3 className="text-xl font-semibold mt-10 mb-4">
              Connect with Me
            </h3>

            <div className="flex gap-4">

              <a href="https://www.linkedin.com/in/avinash-kumar-bind-3a20443b0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" className="p-3 bg-[#14052c] rounded-lg border border-purple-700 hover:bg-purple-700 transition">
                <Linkedin size={20}/>
              </a>

              <a href="https://github.com/Avinash-Kumar-0690" target="_blank" className="p-3 bg-[#14052c] rounded-lg border border-purple-700 hover:bg-purple-700 transition">
                <Github size={20}/>
              </a>

             

              <a href="https://www.instagram.com/avinash__kumar_08?igsh=MTJjbGY4YnhzaHhraA==" target="_blank" className="p-3 bg-[#14052c] rounded-lg border border-purple-700 hover:bg-purple-700 transition">
                <Instagram size={20}/>
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;