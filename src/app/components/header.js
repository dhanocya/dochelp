import { BsBuildingAdd, BsList } from "react-icons/bs";

export default function Header() {
    return (
        <header className="navbar navbar-expand-lg navbar-light bg-light shadow-sm p-3">
            <div className="container-fluid">
                {/* Logo */}
                <a className="navbar-brand" href="/">
                    <img src="/gemini-svg.svg" alt="logo" width="150" className="img-fluid" />
                </a>

                {/* Mobile Toggle Button */}
                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                >
                    <BsList size={30} />
                </button>

                {/* Collapsible Content */}
                <div className="collapse navbar-collapse" id="mainNavbar">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-4 text-center">
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle p-0" href="#" role="button" data-bs-toggle="dropdown">
                                Doctors
                            </a>
                            <ul className="dropdown-menu border-0 shadow-sm">
                                <li><a className="dropdown-item" href="/appointments">appointments</a></li>
                                <li><a className="dropdown-item" href="#">Our Services</a></li>
                                <li><a className="dropdown-item" href="#">Contact Us</a></li>
                            </ul>
                        </li>
                        <li className="nav-item">Patients</li>

                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle p-0" href="#" role="button" data-bs-toggle="dropdown">
                                Pages
                            </a>
                            <ul className="dropdown-menu border-0 shadow-sm">
                                <li><a className="dropdown-item" href="/about">About Us</a></li>
                                <li><a className="dropdown-item" href="#">Our Services</a></li>
                                <li><a className="dropdown-item" href="#">Contact Us</a></li>
                            </ul>
                        </li>

                        <li className="nav-item">Admin</li>
                    </ul>

                    {/* Right Side Actions */}
                    <div className="d-flex flex-column flex-lg-row align-items-center gap-4">
                        <div className="d-flex align-items-center gap-2">
                            <BsBuildingAdd size={30} className="text-primary d-none d-sm-block" />
                            <div className="text-center text-lg-start">
                                <p className="mb-0 text-muted" style={{ fontSize: '12px' }}>Contact</p>
                                <h6 className="mb-0 fw-bold" style={{ fontSize: '14px' }}>+91 8302953959</h6>
                            </div>
                        </div>
                        
                        <a href="/login">
                            <button className="btn btn-primary rounded-pill px-4 w-100 w-lg-auto">
                                Login / Sign In
                            </button>
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
}
