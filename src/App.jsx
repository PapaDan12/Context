import { motion } from "framer-motion";

export default function AnnouncementsPage() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Pulsing ember background */}
      <div className="absolute inset-0 ember-bg -z-10" />

      {/* Floating fire/spark images with glow + rounded edges */}
      <motion.img
        src="/fire1.png"
        alt="flame"
        className="absolute w-16 h-16 top-12 left-12 animate-float fire-glow rounded-full"
        animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      />
      <motion.img
        src="/fire2.png"
        alt="flame"
        className="absolute w-20 h-20 top-1/3 right-16 animate-float fire-glow rounded-full"
        animate={{ rotate: [0, -360], scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
      />
      <motion.img
        src="/fire3.png"
        alt="flame"
        className="absolute w-14 h-14 bottom-20 left-24 animate-float fire-glow rounded-full"
        animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
      />
      <motion.img
        src="/spark.png"
        alt="spark"
        className="absolute w-12 h-12 top-1/2 left-1/3 animate-float fire-glow rounded-full"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
      />
      <motion.img
        src="/fireball.png"
        alt="fireball"
        className="absolute w-24 h-24 bottom-28 right-10 animate-float fire-glow rounded-full"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
      />
      <motion.img
        src="/smallfire.jpg"
        alt="small flame"
        className="absolute w-10 h-10 top-24 right-1/4 animate-float fire-glow rounded-full"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
      />

      {/* Announcements block */}
      <div className="relative z-10 max-w-3xl mx-auto py-16 px-6">
        <h1 className="ignite-text text-5xl font-extrabold mb-10 text-center">
          ANNOUNCEMENTS*
        </h1>

        <ul className="space-y-6">
          <li className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-orange-500/40 hover:shadow-[0_0_25px_rgba(255,100,0,0.8)] transition">
            <p>🔥 Locked Supply: 8.75% locked away for 1 year.</p>
            <a
              href="https://app.streamflow.finance/contract/solan"
              className="ignite-text hover:underline font-semibold"
            >
              View Lock Info
            </a>
          </li>
          <li className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-red-500/40 hover:shadow-[0_0_25px_rgba(255,50,50,0.8)] transition">
            <p>🔥 Theme Giveaway: Today’s theme is IGNITE. 3 winners split $2,500.</p>
            <button className="ignite-button">Enter Now</button>
          </li>
          <li className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-yellow-500/40 hover:shadow-[0_0_25px_rgba(255,200,50,0.8)] transition">
            <p>🔥 Stream Giveaway: Multiple winners split $2,500. Let us know if you’ll be on.</p>
            <button className="ignite-button">Sign Up</button>
          </li>
        </ul>

        <p className="mt-12 text-2xl font-bold text-center ignite-text animate-pulse">
          Leaderboard coming soon. Just Create ✨
        </p>
      </div>

      {/* Custom animations and effects */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }

        /* Fire glow effect for images */
        .fire-glow {
          filter: drop-shadow(0 0 6px rgba(255, 100, 0, 0.9))
                  drop-shadow(0 0 14px rgba(255, 50, 0, 0.7))
                  drop-shadow(0 0 22px rgba(255, 200, 50, 0.5));
        }

        /* Glowing ember background */
        @keyframes emberPulse {
          0%, 100% {
            background: radial-gradient(circle at center, rgba(255,100,0,0.25), transparent 70%);
          }
          50% {
            background: radial-gradient(circle at center, rgba(255,50,0,0.45), transparent 70%);
          }
        }
        .ember-bg {
          animation: emberPulse 6s ease-in-out infinite;
        }

        /* Glowing fire text */
        .ignite-text {
          background: linear-gradient(to right, #ff6a00, #ff0000, #ffcc00);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 8px rgba(255, 100, 0, 0.8),
                       0 0 16px rgba(255, 50, 0, 0.6),
                       0 0 24px rgba(255, 200, 50, 0.4);
        }

        /* Fire-styled buttons */
        .ignite-button {
          margin-top: 12px;
          padding: 8px 16px;
          border-radius: 0.5rem;
          font-weight: 600;
          background: linear-gradient(to right, #ff6a00, #ff0000, #ffcc00);
          color: white;
          box-shadow: 0 0 12px rgba(255, 100, 0, 0.7);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .ignite-button:hover {
          transform: scale(1.05);
          box-shadow: 0 0 20px rgba(255, 100, 0, 1);
        }
      `}</style>
    </div>
  );
}
