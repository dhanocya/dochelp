import Image from "next/image"

export default function Cdoc() {
    return (
        <>
            <main className="min-vh-100 bg-primary text-white d-flex align-items-center py-5">
                <div className="container-fluid">
                    <div className="row align-items-center">

                        {/* LEFT SIDE: 40% */}
                        <div className="col-md-5 px-5">
                            <div className="mb-4">
                                <h1 className="display-4 fw-bold">Book Our Doctor</h1>
                                <h3 className="text-warning">just give a try!</h3>
                            </div>

                            <div className="mb-4">
                                <p className="lead">
                                    It is a long established fact that a reader will be distracted by
                                    the readable content of a page when looking at its layout.
                                </p>
                                <button className="btn btn-outline-light btn-lg">
                                    Read more..
                                </button>
                            </div>
                        </div>

                        {/* RIGHT SIDE: 60% */}
                        <div className="col-md-7 text-center">
                            {/* 1. Added overflow-x-auto and d-flex here */}
                            <div className="p-4 bg-white text-dark rounded-4 shadow-lg mx-3 d-flex flex-nowrap overflow-x-auto" style={{ gap: "20px" }}>
                                
                                {/* CARD 1: Added flex-shrink-0 */}
                                <div className="card border-0 shadow-sm flex-shrink-0" style={{ width: "18rem" }}>
                                    <Image src="/img/doctors/doctor01.jpg" className="card-img-top" alt="Doctor Image" width={200} height={200} />
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">Dr. John Doe</h5>
                                        <p className="card-text text-muted small">
                                            Some quick example text to build on the card title.
                                        </p>
                                        <div className="d-flex gap-2 justify-content-center">
                                            <a href="#" className="btn btn-sm btn-outline-primary text-nowrap">view details</a>
                                            <a href="#" className="btn btn-sm btn-primary text-nowrap">book now</a>
                                        </div>
                                    </div>
                                </div>

                                {/* CARD 2: Added flex-shrink-0 */}
                                <div className="card border-0 shadow-sm flex-shrink-0" style={{ width: "18rem" }}>
                                    <Image src="/img/doctors/doctor01.jpg" className="card-img-top" alt="Doctor Image" width={200} height={200} />
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">Dr. Jane Smith</h5>
                                        <p className="card-text text-muted small">
                                            Some quick example text to build on the card title.
                                        </p>
                                        <div className="d-flex gap-2 justify-content-center">
                                            <a href="#" className="btn btn-sm btn-outline-primary text-nowrap">view details</a>
                                            <a href="#" className="btn btn-sm btn-primary text-nowrap">book now</a>
                                        </div>
                                    </div>
                                </div>

                                {/* CARD 3: Added flex-shrink-0 */}
                                <div className="card border-0 shadow-sm flex-shrink-0" style={{ width: "18rem" }}>
                                    <Image src="/img/doctors/doctor01.jpg" className="card-img-top" alt="Doctor Image" width={200} height={200} />
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">Dr. Alex Brown</h5>
                                        <p className="card-text text-muted small">
                                            Some quick example text to build on the card title.
                                        </p>
                                        <div className="d-flex gap-2 justify-content-center">
                                            <a href="#" className="btn btn-sm btn-outline-primary text-nowrap">view details</a>
                                            <a href="#" className="btn btn-sm btn-primary text-nowrap">book now</a>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </>
    )
}
