import Abham from "./abham";
import Headers from "../components/header";
import Image from "next/image";
import { FaRegClock, FaPhoneAlt } from "react-icons/fa";
import { CiLocationOn, CiMail } from "react-icons/ci";

export default function Appointments() {
    // Reusable Card Component to avoid code repetition
    const AppointmentCard = () => (
        <div className="d-flex flex-column flex-md-row align-items-center bg-white p-4 rounded-4 shadow-sm mb-4 border">
            {/* Square Image Container */}
            <div className="flex-shrink-0 mb-3 mb-md-0" style={{ width: '150px', height: '150px' }}>
                <Image
                    src="/img/doctors/doctor-02.jpg"
                    alt="Doctor"
                    width={150}
                    height={150}
                    className="rounded-3 object-fit-cover w-100 h-100 border"
                />
            </div>

            {/* Info Section */}
            <div className="ms-md-4 text-center text-md-start flex-grow-1">
                <h4 className="fw-bold mb-2 text-dark">Dr. John Doe</h4>
                <div className="text-secondary small">
                    <div className="mb-1"><FaRegClock className="me-2 text-primary" /> 10:00 AM - 11:00 AM</div>
                    <div className="mb-1"><CiLocationOn className="me-2 text-primary" /> 123 Main Street, City</div>
                    <div className="mb-1"><CiMail className="me-2 text-primary" /> john.doe@example.com</div>
                    <div><FaPhoneAlt className="me-2 text-primary" /> (123) 456-7890</div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 mt-md-0 d-flex flex-column flex-sm-row gap-2">
                <button className="btn btn-primary rounded-pill px-4">View</button>
                <button className="btn btn-success rounded-pill px-4">Accept</button>
                <button className="btn btn-outline-danger rounded-pill px-4">Cancel</button>
            </div>
        </div>
    );

    return (
        <div className="bg-light min-vh-100">
            <Headers />
            <div className="container-fluid py-4">
                <div className="row g-4">
                    {/* Sidebar */}
                    <div className="col-lg-3 col-md-4">
                        <div className="sticky-top" style={{ top: '20px' }}>
                            <Abham />
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="col-lg-9 col-md-8">
                        <div className="px-md-3">
                            <h2 className="mb-4 fw-bold">My Appointments</h2>
                            <AppointmentCard />
                            <AppointmentCard />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
