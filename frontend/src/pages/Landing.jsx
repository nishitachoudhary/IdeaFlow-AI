import { useState } from "react";
import {
  ArrowRightIcon,
  BoltIcon,
  ChatBubbleBottomCenterIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/solid";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Landing() {
  const [bulbOn, setBulbOn] = useState(false);

  return (
    <div className="min-h-screen flex flex-col text-white relative overflow-hidden">

      <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 opacity-80"></div>

      <div className="absolute -top-16 -left-16 w-64 h-64 bg-indigo-400 rounded-full opacity-30 animate-floatSlow"></div>
      <div className="absolute top-32 right-10 w-48 h-48 bg-purple-400 rounded-full opacity-20 animate-floatSlow2"></div>
      <div className="absolute bottom-10 left-1/4 w-64 h-64 bg-pink-500 rounded-full opacity-25 animate-floatSlow3"></div>
      <Header />

      <section className="relative z-20 flex flex-col items-center justify-center min-h-[80vh] text-center px-6 md:px-20">
        
        <h2 className="text-5xl md:text-6xl font-extrabold animate-fadeInUp">
          Empower Ideas with{" "}
          <span className="text-indigo-400">AI</span>-Driven Collaboration{" "}
          <span
            className={`inline-block ml-2 transition-all duration-500 cursor-pointer ${
              bulbOn ? "text-yellow-400 animate-bounce" : "text-gray-400 hover:text-yellow-300 hover:animate-pulse"
            }`}
            style={{
              textShadow: bulbOn
                ? "0 0 15px #ffe066, 0 0 30px #ffd700"
                : "none",
            }}
            onClick={() => setBulbOn(!bulbOn)}
            title="Click to toggle bulb"
          >
            💡
          </span>
        </h2>

        
        <p className="mt-2 text-gray-300 text-sm animate-fadeInUp">
          Click the button or the bulb to light up your ideas 💡
        </p>

        <a
          href="/app"
          className="inline-flex items-center gap-3 px-8 py-4 mt-6 bg-indigo-600 text-white rounded-lg transition-transform transform hover:scale-105 hover:bg-indigo-700 animate-fadeInUp"
        >
          Launch the Idea Board
          <ArrowRightIcon className="w-5 h-5" />
        </a>


      </section>

      <section
        id="features"
        className="grid md:grid-cols-3 gap-8 px-6 md:px-20 py-20 bg-gray-900 relative z-20"
      >
        {[
          {
            title: "AI-Powered Insights",
            desc: "Discover trending ideas instantly and get automated recommendations.",
            icon: <BoltIcon className="w-12 h-12 mx-auto mb-4 text-indigo-400 feature-icon" />,
            color: "from-purple-700 to-indigo-800",
          },
          {
            title: "Real-Time Collaboration",
            desc: "Upvote, share, and track ideas live across your team or community.",
            icon: <ChatBubbleBottomCenterIcon className="w-12 h-12 mx-auto mb-4 text-indigo-400 feature-icon" />,
            color: "from-indigo-700 to-blue-700",
          },
          {
            title: "Next-Gen Interface",
            desc: "Sleek, futuristic design built for innovators and creators.",
            icon: <DevicePhoneMobileIcon className="w-12 h-12 mx-auto mb-4 text-indigo-400 feature-icon" />,
            color: "from-pink-600 to-purple-700",
          },
        ].map((feature, idx) => (
          <div
            key={idx}
            className={`p-8 rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg backdrop-blur-sm border border-white/10 hover:scale-105 transition-transform duration-300 animate-fadeInUp`}
            style={{ animationDelay: `${idx * 200}ms` }}
          >
            {feature.icon}
            <h3 className="text-2xl font-bold mb-4 text-center">{feature.title}</h3>
            <p className="text-gray-200 text-center">{feature.desc}</p>
          </div>
        ))}
      </section>

      <Footer />

      <style>
        {`
          /* Floating Circles */
          @keyframes floatSlow {0%,100% {transform: translateY(0);} 50% {transform: translateY(-20px);}}
          @keyframes floatSlow2 {0%,100% {transform: translateY(0) translateX(0);} 50% {transform: translateY(-15px) translateX(10px);}}
          @keyframes floatSlow3 {0%,100% {transform: translateY(0) translateX(0);} 50% {transform: translateY(-25px) translateX(-15px);}}
          .animate-floatSlow {animation: floatSlow 8s ease-in-out infinite;}
          .animate-floatSlow2 {animation: floatSlow2 10s ease-in-out infinite;}
          .animate-floatSlow3 {animation: floatSlow3 12s ease-in-out infinite;}

          /* Gradient Background */
          @keyframes gradientMove {0% {background-position: 0% 50%;} 50% {background-position: 100% 50%;} 100% {background-position: 0% 50%}}
          .animate-gradient {background-size: 200% 200%; animation: gradientMove 15s ease infinite;}

          /* Fade-in Animation */
          @keyframes fadeInUp {0% {opacity: 0; transform: translateY(20px);} 100% {opacity:1; transform: translateY(0);}}
          .animate-fadeInUp {animation: fadeInUp 1s ease forwards;}

          /* Feature Icons Animation */
          @keyframes iconFloat {0%,100% {transform: translateY(0);} 50% {transform: translateY(-10px);}}
          .feature-icon {animation: iconFloat 3s ease-in-out infinite; transition: transform 0.3s, filter 0.3s;}
          .feature-icon:hover {transform: scale(1.3); filter: drop-shadow(0 0 10px #646cff);}
        `}
      </style>

    </div>
  );
}
