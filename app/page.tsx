import Logo from "./components/icons/logo";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero section */}
      <section className="hero min-h-[60vh] bg-linear-to-r from-blue-500 to-indigo-600 text-white">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left lg:ml-12">
            <Logo/>
            <p className="mb-8">
              Your gateway to professional call center training and certification.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="/login" className="btn btn-primary btn-lg">
                Get Started
              </a>
              <a href="#features" className="btn btn-outline btn-lg">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* Features section */}
      <section id="features" className="py-12 bg-base-200">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center mb-8">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <h3 className="card-title">Comprehensive Courses</h3>
                <p>Learn the latest call‑center techniques from industry experts.</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <h3 className="card-title">Expert Instructors</h3>
                <p>Hands‑on training with seasoned professionals.</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <h3 className="card-title">Certification</h3>
                <p>Earn industry‑recognized credentials to boost your career.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer p-4 bg-base-200 text-base-content">
        <div className="container mx-auto flex flex-col items-center">
          <p className="text-sm mb-2">© 2025 Call Center Pro Academy. All rights reserved.</p>
        </div>
      </footer>
    </div>
    );
  }