import Image from "next/image";

export default function Features() {
  return (
    <>
      <main className="min-vh-100 bg-primary text-white d-flex align-items-center">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-md-5 text-center">
              <Image
                src="/photos/ok.png"
                width={400}
                height={400}
                alt="a img"
                className="img-fluid-rounded"
              />
            </div>

            {/* RIGHT SIDE: 60% Width (col-md-7 approx 58%) */}
            <div className="col-md-7 text-center">
              <div className="p-5 bg-white text-dark rounded-3 shadow-lg mx-3">
                <h1>Availabe Features in Our Clinic</h1>
                <h4>
                  It is a long established fact that a reader will be distracted
                  by the readable content of a page when looking at its layout
                </h4>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}