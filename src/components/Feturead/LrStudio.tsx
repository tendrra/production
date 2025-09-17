/* eslint-disable @next/next/no-img-element */
import { BrainCircuit, ServerCog, Settings2 } from "lucide-react";

export default function LRSTUDIO() {
  const textColor = "text-gray-300";
  const headingColor = "text-white";
  const primaryColor = "text-blue-400";
  const bgColor = "bg-black";
  const accentColor = "text-purple-400";

  return (
    <div
      className={`relative isolate overflow-hidden ${bgColor} px-6 py-24 sm:py-32 lg:overflow-visible lg:px-0`}
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg
          aria-hidden="true"
          className="absolute left-[max(50%,25rem)] top-0 h-[64rem] w-[128rem] -translate-x-1/2 stroke-gray-800 [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]"
        >
          <defs>
            <pattern
              id="pattern"
              x="50%"
              y={-1}
              width={200}
              height={200}
              patternUnits="userSpaceOnUse"
            >
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <svg x="50%" y={-1} className="overflow-visible fill-gray-800">
            <path d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M-300.5 600h201v201h-201Z" />
          </svg>
          <rect fill="url(#pattern)" width="100%" height="100%" />
        </svg>
      </div>

      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
        {/* LEFT TEXT SECTION */}
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="lg:max-w-lg">
              <p className={`text-base font-semibold ${accentColor}`}>
                Powered by Tendrra
              </p>
              <h1
                className={`mt-2 text-4xl font-semibold tracking-tight ${headingColor} sm:text-5xl`}
              >
                LR Studio – AI Image Generation for Every Brand
              </h1>
              <p className={`mt-4 text-lg ${textColor}`}>
                Bring your brand to life with stunning, AI-generated visuals. LR
                Studio by Tendrra delivers on-demand creative assets for web,
                product, and marketing teams.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE SHOWCASE */}
        <div className="-ml-12 -mt-12 p-12 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:overflow-hidden">
          <div className="relative rounded-xl shadow-xl ring-1 ring-gray-600/50 sm:w-[57rem] overflow-hidden">
            <img
              alt="LR Studio AI output"
              src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0691782844.firebasestorage.app/o/Screenshot%202025-06-02%20201947.png?alt=media&token=79f6aaee-1aa9-4ddf-a08c-9775796d5a44"
              className="w-[48rem] max-w-none bg-gray-900"
              style={{ filter: "brightness(0.85) contrast(1.15)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-black opacity-30" />
          </div>
        </div>

        {/* SERVICE HIGHLIGHTS */}
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className={`max-w-xl space-y-6 ${textColor} lg:max-w-lg`}>
              <div className="flex items-start gap-4">
                <BrainCircuit className="text-blue-400" size={28} />
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    AI & Machine Learning
                  </h3>
                  <p>
                    Advanced ML solutions and smart AI agents tailored for
                    healthcare, product, and marketing ecosystems.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ServerCog className="text-purple-400" size={28} />
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Cloud & DevOps
                  </h3>
                  <p>
                    Seamless deployments with CI/CD, secure infrastructure, and
                    scalable cloud-native architecture.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Settings2 className="text-green-400" size={28} />
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Custom AI Agents
                  </h3>
                  <p>
                    LLM-powered agents built to automate support, enhance
                    workflows, and deliver value at scale.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
