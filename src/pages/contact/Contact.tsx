import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Instagram,
} from "lucide-react";

import { useMutation } from "@tanstack/react-query";
import emailjs from "@emailjs/browser";

const msgUrl =
  "https://69bccae82bc2a25b22ac6029.mockapi.io/api/users";

type FormDataType = {
  name: string;
  email: string;
  message: string;
};

const Contact = () => {

  const postMutation = useMutation({
    mutationFn: async (data: FormDataType) => {

      // Save to MockAPI
      const response = await fetch(msgUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to save message");
      }

      // Send Email
      await emailjs.send(
        "service_tqnhkof",
        "template_74jbjxm",
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message,
        },
        "tVsz6fdoW9Zsx6pmJ"
      );

      return response.json();
    },

    onSuccess: () => {
      alert("Message sent successfully");
    },

    onError: (error) => {
      console.log(error);
      alert("Something went wrong");
    },
  });

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data: FormDataType = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    postMutation.mutate(data);

    e.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#0b0118] text-white w-full sm:w-11/12 px-4 py-12 md:px-6 md:py-20"
    >
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col items-center md:items-start text-center md:text-left mb-12 md:mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-purple-400">Touch</span>
          </h1>

          <p className="text-gray-400 leading-relaxed max-w-md md:max-w-xl text-sm md:text-base">
            Feel free to reach out for any questions or collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">

          {/* Contact Info */}
          <div>
            <h2 className="text-xl md:text-2xl font-semibold mb-6">
              Contact Information
            </h2>

            <div className="space-y-5 text-gray-300">

              <div className="flex items-start gap-4">
                <Mail
                  className="text-purple-400 shrink-0"
                  size={20}
                />

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=avinash.kumar.bind08@gmail.com" target="_blank"
                  className="hover:text-purple-400 transition-colors break-all text-sm md:text-base"
                >
                  avinash.kumar.bind08@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <MapPin
                  className="text-purple-400 shrink-0"
                  size={20}
                />

                <span className="text-sm md:text-base">
                  India
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Phone
                  className="text-purple-400 shrink-0"
                  size={20}
                />

                <a
                  href="tel:+917080878824"
                  className="text-sm md:text-base hover:text-purple-400"
                >
                  +91 7080878824
                </a>
              </div>
            </div>

            {/* Socials */}
            <h3 className="text-lg font-semibold mt-10 mb-4">
              Connect with Me
            </h3>

            <div className="flex flex-wrap gap-3">

              <a
                href="https://linkedin.com/in/avinash-kumar-bind-3a20443b0"
                target="_blank"
                className="p-4 bg-[#14052c] rounded-lg border border-purple-700 hover:bg-purple-700 transition"
              >
                <Linkedin size={22} />
              </a>

              <a
                href="https://github.com/Avinash-Kumar-0690"
                target="_blank"
                className="p-4 bg-[#14052c] rounded-lg border border-purple-700 hover:bg-purple-700 transition"
              >
                <Github size={22} />
              </a>

              <a
                href="https://instagram.com/avinash__kumar_08"
                target="_blank"
                className="p-4 bg-[#14052c] rounded-lg border border-purple-700 hover:bg-purple-700 transition"
              >
                <Instagram size={22} />
              </a>

            </div>
          </div>

          {/* Form */}
          <div className="bg-[#14052c] p-6 md:p-8 rounded-2xl border border-purple-800">

            <h2 className="text-xl md:text-2xl font-semibold mb-6">
              Send Me a Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <div>
                <label className="text-xs md:text-sm text-gray-400 block mb-1">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  className="w-full p-3 rounded-lg bg-[#0b0118] border border-purple-700 focus:border-purple-400 outline-none"
                />
              </div>

              <div>
                <label className="text-xs md:text-sm text-gray-400 block mb-1">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  className="w-full p-3 rounded-lg bg-[#0b0118] border border-purple-700 focus:border-purple-400 outline-none"
                />
              </div>

              <div>
                <label className="text-xs md:text-sm text-gray-400 block mb-1">
                  Message
                </label>

                <textarea
                  rows={4}
                  name="message"
                  required
                  className="w-full p-3 rounded-lg bg-[#0b0118] border border-purple-700 focus:border-purple-400 outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={postMutation.isPending}
                className="w-full py-3.5 bg-purple-600 rounded-lg font-bold hover:bg-purple-700 disabled:opacity-50 transition-all"
              >
                {postMutation.isPending
                  ? "Sending..."
                  : "Send Message"}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;