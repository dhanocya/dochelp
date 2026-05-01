export default function Hero() {
  return (
    <main className="d-flex align-items-center" id="hero-bg-image">
      <div className="container">
        <div className="row align-items-center">
          {/* Text Content */}
          <div className="col-lg-6 py-5">
            <h1 className="display-4 fw-bold mb-3">
              Get expert advice with our doctors
            </h1>
            <h4 className="text-secondary mb-4">
              Diagnose the problems of neurotology with precision and care.
            </h4>
            <button className="btn btn-custom btn-lg">Book Appointment</button>
          </div>

          {/* Image Content */}
          <div className="col-lg-6 text-center">
            <img 
              src="/photos/doc.png" 
              className="img-fluid hero-image" 
              alt="Expert Doctor"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
