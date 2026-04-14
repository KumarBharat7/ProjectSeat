import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import BookingForm from "./components/BookingForm";
import SeatGrid from "./components/SeatGrid";
import "./App.css";
import {
  TOTAL_SEATS_DEFAULT,
  createBooking,
  getSeatStatusMap,
  validateBooking,
} from "./utils/bookingLogic";

function App() {
  const appRef = useRef(null);
  const feedbackRef = useRef(null);
  const [totalSeats] = useState(TOTAL_SEATS_DEFAULT);
  const [bookings, setBookings] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    group: "A",
    day: "Monday",
    weekType: "current",
  });

  useEffect(() => {
    setSelectedSeat(null);
  }, [formData.day, formData.weekType]);

  useEffect(() => {
    if (!appRef.current) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.from(".hero-block", {
        y: -18,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
      gsap.from(".panel", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.2,
      });
    }, appRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!feedbackRef.current || !feedback) {
      return;
    }

    gsap.fromTo(
      feedbackRef.current,
      { y: 10, scale: 0.97, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.5)" }
    );
  }, [feedback]);

  const seatStatusMap = useMemo(
    () => getSeatStatusMap(bookings, formData.weekType, formData.day, totalSeats),
    [bookings, formData.day, formData.weekType, totalSeats]
  );

  const bookingsForSelection = useMemo(
    () =>
      bookings
        .filter((booking) => booking.day === formData.day && booking.weekType === formData.weekType)
        .sort((a, b) => a.seatNumber - b.seatNumber),
    [bookings, formData.day, formData.weekType]
  );

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFeedback(null);
  };

  const handleBookSeat = () => {
    const result = validateBooking({
      ...formData,
      bookings,
      totalSeats,
      now: new Date(),
    });

    if (!result.valid) {
      setFeedback({ type: "error", message: result.message });
      return;
    }

    const newBooking = createBooking({
      ...formData,
      seatNumber: result.seatNumber,
    });

    setBookings((prev) => [...prev, newBooking]);
    setSelectedSeat(result.seatNumber);
    setFeedback({ type: "success", message: result.message });
  };

  const handleSeatSelect = (seatNumber) => {
    if (!seatStatusMap[seatNumber]) {
      setSelectedSeat(seatNumber);
      setFeedback(null);
    }
  };

  const handleResetWeeklyBookings = () => {
    setBookings([]);
    setSelectedSeat(null);
    setFeedback({ type: "success", message: "All weekly bookings have been reset." });
  };

  return (
    <main className="app-shell" ref={appRef}>
      <header className="hero-block">
        <h1>Office Seat Booking</h1>
        <p>Smart booking with group-based weekly rotation and automatic seat assignment.</p>
        <div className="hero-stats">
          <span className="chip">Daily Capacity: {totalSeats}</span>
          <span className="chip">Bookings: {bookings.length}</span>
          <span className="chip">Mode: Live Demo</span>
        </div>
      </header>

      <div className="content-grid">
        <BookingForm
          formData={formData}
          totalSeats={totalSeats}
          onFormChange={handleFormChange}
          onBookSeat={handleBookSeat}
          onResetBookings={handleResetWeeklyBookings}
          feedback={feedback}
          feedbackRef={feedbackRef}
        />
        <SeatGrid
          totalSeats={totalSeats}
          seatStatusMap={seatStatusMap}
          selectedSeat={selectedSeat}
          onSeatSelect={handleSeatSelect}
        />
      </div>

      <section className="panel">
        <h2>
          Booked Seats for {formData.day} ({formData.weekType === "current" ? "Current" : "Next"}{" "}
          Week)
        </h2>
        {bookingsForSelection.length === 0 ? (
          <p className="empty-state">No bookings yet for this selection.</p>
        ) : (
          <ul className="booking-list">
            {bookingsForSelection.map((booking) => (
              <li key={booking.id}>
                <span>
                  Seat #{booking.seatNumber} - {booking.name} (Group {booking.group})
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <h2>About This Project</h2>
        <p className="about-copy">
          This Seat Booking System manages limited office seating with fair weekly rotation
          between Group A and Group B. It enforces seat limits, duplicate-booking prevention,
          group/day eligibility, and a time gate that opens next-week booking after 3:00 PM.
          The app demonstrates practical React state management, booking validation logic, and
          responsive UI design for a real-world workspace workflow.
        </p>
      </section>
    </main>
  );
}

export default App;
