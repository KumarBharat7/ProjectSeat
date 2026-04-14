export const TOTAL_SEATS_DEFAULT = 50;
export const GROUPS = ["A", "B"];
export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
export const WEEKS = ["current", "next"];

const normalizeText = (value) => String(value || "").trim().toLowerCase();

export const getRotationWeekNumber = (weekType) => {
  if (weekType === "next") {
    return 2;
  }
  return 1;
};

export const getAllowedGroupForDay = (weekType, day) => {
  const weekNumber = getRotationWeekNumber(weekType);
  const earlyWeekDays = ["Monday", "Tuesday", "Wednesday"];
  const lateWeekDays = ["Thursday", "Friday"];
  const isEarlyDay = earlyWeekDays.includes(day);
  const isLateDay = lateWeekDays.includes(day);

  if (!isEarlyDay && !isLateDay) {
    return null;
  }

  if (weekNumber === 1) {
    return isEarlyDay ? "A" : "B";
  }

  return isEarlyDay ? "B" : "A";
};

export const canBookWeek = (weekType, now = new Date()) => {
  if (weekType !== "next") {
    return true;
  }
  return now.getHours() >= 15;
};

const getBookingsForDay = (bookings, weekType, day) =>
  bookings.filter((booking) => booking.weekType === weekType && booking.day === day);

const findLowestAvailableSeat = (bookings, weekType, day, totalSeats) => {
  const takenSeats = new Set(
    getBookingsForDay(bookings, weekType, day).map((booking) => booking.seatNumber)
  );

  for (let seat = 1; seat <= totalSeats; seat += 1) {
    if (!takenSeats.has(seat)) {
      return seat;
    }
  }
  return null;
};

export const validateBooking = ({ name, group, day, weekType, bookings, totalSeats, now }) => {
  const cleanName = normalizeText(name);
  if (!cleanName) {
    return { valid: false, message: "Please enter a name." };
  }

  if (!GROUPS.includes(group)) {
    return { valid: false, message: "Invalid group selection." };
  }

  if (!DAYS.includes(day)) {
    return { valid: false, message: "Invalid day selection." };
  }

  if (!WEEKS.includes(weekType)) {
    return { valid: false, message: "Invalid week selection." };
  }

  if (!canBookWeek(weekType, now)) {
    return {
      valid: false,
      message: "Next week booking opens after 3:00 PM.",
    };
  }

  const allowedGroup = getAllowedGroupForDay(weekType, day);
  if (!allowedGroup || allowedGroup !== group) {
    return {
      valid: false,
      message: `Group ${group} is not allowed to book on ${day} for ${weekType} week.`,
    };
  }

  const duplicateUserBooking = bookings.some(
    (booking) =>
      normalizeText(booking.name) === cleanName &&
      booking.weekType === weekType &&
      booking.day === day
  );
  if (duplicateUserBooking) {
    return {
      valid: false,
      message: "Duplicate booking: user already booked this day in selected week.",
    };
  }

  const seatNumber = findLowestAvailableSeat(bookings, weekType, day, totalSeats);
  if (!seatNumber) {
    return {
      valid: false,
      message: `No seats available for ${day} (${weekType} week).`,
    };
  }

  return {
    valid: true,
    seatNumber,
    message: `Booking successful. Assigned seat #${seatNumber}.`,
  };
};

export const createBooking = ({ name, group, day, weekType, seatNumber }) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
  name: String(name).trim(),
  group,
  day,
  weekType,
  seatNumber,
  createdAt: new Date().toISOString(),
});

export const getSeatStatusMap = (bookings, weekType, day, totalSeats) => {
  const map = {};
  for (let seat = 1; seat <= totalSeats; seat += 1) {
    map[seat] = null;
  }

  getBookingsForDay(bookings, weekType, day).forEach((booking) => {
    map[booking.seatNumber] = booking;
  });

  return map;
};
