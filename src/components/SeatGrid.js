import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

function SeatGrid({ totalSeats, seatStatusMap, selectedSeat, onSeatSelect }) {
  const gridRef = useRef(null);
  const seatNumbers = Array.from({ length: totalSeats }, (_, index) => index + 1);

  useEffect(() => {
    if (!gridRef.current) {
      return;
    }

    gsap.fromTo(
      ".seat",
      { opacity: 0, scale: 0.92 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.28,
        stagger: 0.01,
        ease: "power2.out",
      }
    );
  }, [seatStatusMap, selectedSeat]);

  return (
    <section className="panel">
      <h2>Seat Layout</h2>
      <div className="legend">
        <span className="legend-item">
          <span className="dot available" /> Available
        </span>
        <span className="legend-item">
          <span className="dot booked" /> Booked
        </span>
        <span className="legend-item">
          <span className="dot selected" /> Selected
        </span>
      </div>
      <div className="seat-grid" ref={gridRef}>
        {seatNumbers.map((seatNumber) => {
          const booking = seatStatusMap[seatNumber];
          const isBooked = Boolean(booking);
          const isSelected = selectedSeat === seatNumber;

          return (
            <button
              key={seatNumber}
              className={`seat ${isBooked ? "booked" : "available"} ${
                isSelected ? "selected" : ""
              }`}
              type="button"
              disabled={isBooked}
              onClick={() => onSeatSelect(seatNumber)}
              title={
                booking
                  ? `Seat ${seatNumber}: ${booking.name} (Group ${booking.group})`
                  : `Seat ${seatNumber}: Available - click to select`
              }
            >
              {seatNumber}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default SeatGrid;
