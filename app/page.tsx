import { Header } from "@/components/header";
import { Calculator } from "@/components/calculator";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-start px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left-aligned headline block */}
            <div className="lg:col-span-5 space-y-4">
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground max-w-lg">
                Wake refreshed, not groggy
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                Calculate the perfect nap duration based on 90-minute sleep cycles. Get cycle-aligned suggestions that help you wake up energized.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <svg
                    className="h-4 w-4 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Cycle-based calculator</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <svg
                    className="h-4 w-4 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Optional chime alarm</span>
                </div>
              </div>
            </div>

            {/* Calculator panel offset right */}
            <div className="lg:col-span-7 lg:-mr-8">
              <Calculator />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}