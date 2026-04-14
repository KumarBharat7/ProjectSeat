import React from "react";
import { DAYS, GROUPS, WEEKS, getAllowedGroupForDay } from "../utils/bookingLogic";

function BookingForm({
  formData,
  totalSeats,
  onFormChange,
  onBookSeat,
  onResetBookings,
  feedback,
  feedbackRef,
}) {
  const allowedGroup = getAllowedGroupForDay(formData.weekType, formData.day);

  return (
    <section className="panel">
      <h2>Book a Seat</h2>
      <div className="form-grid">
        <label htmlFor="name">
          Name
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={onFormChange}
            placeholder="Enter employee name"
          />
        </label>

        <label htmlFor="group">
          Group
          <select id="group" name="group" value={formData.group} onChange={onFormChange}>
            {GROUPS.map((group) => (
              <option key={group} value={group}>
                Group {group}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor="day">
          Day
          <select id="day" name="day" value={formData.day} onChange={onFormChange}>
            {DAYS.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor="weekType">
          Week
          <select
            id="weekType"
            name="weekType"
            value={formData.weekType}
            onChange={onFormChange}
          >
            {WEEKS.map((week) => (
              <option key={week} value={week}>
                {week === "current" ? "Current Week" : "Next Week"}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="rule-note">
        <strong>Allowed group for selected day:</strong>{" "}
        {allowedGroup ? `Group ${allowedGroup}` : "N/A"}
      </div>
      <div className="rule-note">
        <strong>Seats per day:</strong> {totalSeats}
      </div>

      <div className="form-actions">
        <button className="primary-btn" type="button" onClick={onBookSeat}>
          Book Seat
        </button>
        <button className="secondary-btn" type="button" onClick={onResetBookings}>
          Reset Weekly Bookings
        </button>
      </div>

      {feedback && (
        <p
          ref={feedbackRef}
          className={`feedback ${feedback.type === "success" ? "success" : "error"}`}
        >
          {feedback.message}
        </p>
      )}
    </section>
  );
}

export default BookingForm;
