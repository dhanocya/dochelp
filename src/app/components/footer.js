export default function Footer() {
    return (
        <footer className="bg-dark text-white pt-5 pb-4">
            <div className="container text-center text-md-start">
                <div className="row">
                    
                    {/* Brand / About Section */}
                    <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">DocBook</h5>
                        <p>
                            Providing the best medical services at your fingertips. 
                            Book your appointment with ease and stay healthy.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
                        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Services</h5>
                        <p><a href="#" className="text-white text-decoration-none">Online Consultation</a></p>
                        <p><a href="#" className="text-white text-decoration-none">Health Checkup</a></p>
                        <p><a href="#" className="text-white text-decoration-none">Doctor Search</a></p>
                    </div>

                    {/* Contact Section */}
                    <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
                        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Contact</h5>
                        <p><i className="bi bi-house-door-fill me-2"></i> Jaipur, Rajasthan, IN</p>
                        <p><i className="bi bi-envelope-fill me-2"></i> contact@docbook.com</p>
                        <p><i className="bi bi-telephone-fill me-2"></i> +91 98765 43210</p>
                    </div>

                </div>

                <hr className="mb-4" />

                {/* Copyright Section */}
                <div className="row align-items-center">
                    <div className="col-md-7 col-lg-8">
                        <p> © 2024 Copyright: 
                            <a href="#" className="text-decoration-none text-warning">
                                <strong> DocBook.com</strong>
                            </a>
                        </p>
                    </div>
                    
                    {/* Social Media Icons */}
                    <div className="col-md-5 col-lg-4">
                        <div className="text-center text-md-end">
                            <ul className="list-unstyled list-inline">
                                <li className="list-inline-item">
                                    <a href="#" className="btn-floating btn-sm text-white fs-4"><i className="bi bi-facebook"></i></a>
                                </li>
                                <li className="list-inline-item">
                                    <a href="#" className="btn-floating btn-sm text-white fs-4"><i className="bi bi-twitter"></i></a>
                                </li>
                                <li className="list-inline-item">
                                    <a href="#" className="btn-floating btn-sm text-white fs-4"><i className="bi bi-instagram"></i></a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
