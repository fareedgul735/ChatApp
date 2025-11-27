import { FiLogIn } from "react-icons/fi";
import CustomButton from "../../../components/buttons/CustomButton";

const LandingPage = () => {
  return (
    <div className="w-full">
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl font-bold text-slate-900">
          The <span className="text-green-500">Fastest</span> & Cleanest
          Real-Time <span className="text-green-500">Chat App</span>{" "}
        </h1>

        <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
          Connect with friends instantly. Simple, secure, and beautifully
          designed to elevate your chatting experience.
        </p>

        <div className="mt-10 flex justify-center items-center">
          <CustomButton
            icon={<FiLogIn />}
            value={"Get Started"}
            className="!text-center"
          />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center">
            Powerful Features
          </h2>

          <p className="text-slate-600 text-center mt-3 mb-12">
            Everything you need for smooth, smart communication.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 border-l-4 border-green-600 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">
                Real-Time Messaging
              </h3>
              <p className="text-slate-600 mt-2">
                Instantly send & receive messages without delays.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border-l-4 border-green-600 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">
                Secure & Encrypted
              </h3>
              <p className="text-slate-600 mt-2">
                Your conversations stay private and protected.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border-l-4 border-green-600 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">
                Clean Modern UI
              </h3>
              <p className="text-slate-600 mt-2">
                Minimal, beautiful design built for comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center">
            Frequently Asked Questions
          </h2>

          <p className="text-slate-600 text-center mt-3 mb-12">
            All your common questions, answered.
          </p>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border-l-4 border-green-600 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                Is this chat app free?
              </h3>
              <p className="text-slate-600 mt-2">
                Yes. Messaging is completely free with no limits.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border-l-4 border-green-600 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                Can I use it on mobile?
              </h3>
              <p className="text-slate-600 mt-2">
                Absolutely. It works beautifully on all devices.
              </p>
            </div>

            <div className=" bg-white rounded-xl p-6 border-l-4 border-teal-600 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                Is my data secure?
              </h3>
              <p className="text-slate-600 mt-2">
                All messages are encrypted for full privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Ready to Start Chatting?
          </h2>

          <p className="text-slate-600 mt-4 max-w-xl mx-auto">
            Join thousands of users enjoying fast, simple, and secure
            communication.
          </p>

          <div className="mt-8 flex justify-center items-center">
            <CustomButton
              icon={<FiLogIn />}
              value={"Create Your Account"}
              className="!text-center"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
