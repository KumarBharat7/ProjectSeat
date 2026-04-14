# Seat Booking App

This project is a Seat Booking System designed to manage limited office seating efficiently among employees.

The system ensures fair allocation of seats using a weekly rotation strategy. Employees are divided into two groups (A and B), and each group is assigned specific days in a rotating weekly schedule.

## Rules Enforced

- Limited seat availability per day
- No duplicate bookings (same user, same day, same week)
- Group-based access control
- Time-based booking restriction (next week booking opens after 3 PM)
- Lowest available seat number is assigned automatically

## Weekly Rotation

- Week 1:
  - Group A: Monday-Wednesday
  - Group B: Thursday-Friday
- Week 2:
  - Group A: Thursday-Friday
  - Group B: Monday-Wednesday

## Project Structure

```text
seat-booking-app/
|
|- src/
|  |- components/
|  |  |- SeatGrid.js
|  |  |- BookingForm.js
|  |
|  |- utils/
|  |  |- bookingLogic.js
|  |
|  |- App.js
|  |- App.css
|  |- index.js
|
|- package.json
```

## Run Locally

```bash
npm install
npm start
```
