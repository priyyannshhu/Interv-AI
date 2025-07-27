import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <section className="bg-white">
      <div className="lg:grid lg:min-h-screen lg:grid-cols-12">
        {/* Left Branding Panel */}
        <section className="relative flex h-32 items-end bg-gray-900 lg:col-span-5 lg:h-full xl:col-span-6">
          <img
            alt=""
            src="https://ai-interview-mocker-delta.vercel.app/signin.jpg"
           className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div className="hidden lg:relative lg:block lg:p-12">
            <a className="block text-white" href="#">
              <span className="sr-only">IntervAI Home</span>
              <svg
                className="h-8 sm:h-10"
                viewBox="0 0 28 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="14" cy="12" r="10" fill="white" />
                <text
                  x="50%"
                  y="58%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontSize="12"
                  fill="black"
                  fontWeight="bold"
                >
                  IA
                </text>
              </svg>
            </a>

            <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Welcome to IntervAI 🧠
            </h2>

            <p className="mt-4 leading-relaxed text-white/90">
              Your AI-powered mock interview coach. Train with voice Q&A,
              instant feedback, and analytics built to boost confidence and
              performance.
            </p>
          </div>
        </section>

        {/* Right Sign-In Panel */}
        <main className="flex items-center justify-center px-8 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12 xl:col-span-6">
          <div className="max-w-xl lg:max-w-3xl">
            {/* Mobile Branding */}
            <div className="relative -mt-16 block lg:hidden">
              <a
                className="inline-flex size-16 items-center justify-center rounded-full bg-white text-blue-600 sm:size-20"
                href="#"
              >
                <span className="sr-only">IntervAI Home</span>
                <svg
                  className="h-8 sm:h-10"
                  viewBox="0 0 28 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="14" cy="12" r="10" fill="black" />
                  <text
                    x="50%"
                    y="58%"
                    dominantBaseline="middle"
                    textAnchor="middle"
                    fontSize="12"
                    fill="white"
                    fontWeight="bold"
                  >
                    IA
                  </text>
                </svg>
              </a>

              <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
                Welcome to IntervAI 🧠
              </h1>

              <p className="mt-4 leading-relaxed text-gray-500">
                Your AI mock interview companion – voice Q&A, real-time
                coaching, and analytics to help you land your dream job.
              </p>
            </div>

            {/* Clerk SignIn Component */}
            <SignIn />
          </div>
        </main>
      </div>
    </section>
  );
}
