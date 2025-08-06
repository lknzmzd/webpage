import { useState } from "react";
import Modal from "./Modal"; // adjust path if needed
import Button from "./Button";
import AnimatedTitle from "./AnimatedTitle";

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        {/* ... your image elements ... */}

        <div className="flex flex-col items-center text-center">
          <p className="mb-10 font-general text-[10px] uppercase">
            Join my community on{' '}
            <a
              href="https://t.me/lknzmzdhub"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-500 hover:text-blue-700"
            >
              Telegram
            </a>
          </p>

          <AnimatedTitle
            title="let&#39;s b<b>u</b>ild the <br /> new era of <br /> ro<b>bo</b>tic inn<b>o</b>vation"
            className="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
          />

          <Button
            title="Contact Us"
            containerClass="mt-10 cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          />
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border px-3 py-2 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border px-3 py-2 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="border px-3 py-2 rounded"
          />
          <button type="submit" className="bg-black text-white py-2 rounded">
            Send
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Contact;
