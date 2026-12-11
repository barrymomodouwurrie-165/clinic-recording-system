import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/Card";
import Icon from "../../../components/Icon";
import WeekNav from "./WeekNav";
import DayButtons from "./DayButtons";
import TimeSlots from "./TimeSlots";
import BookingForm from "./BookingForm";
import MovingCard from "./MovingCard";
import { bookingWindow, slotsFor, weekDays } from "./schedule";
import { dayName } from "../../../utils/dates";
import { todayDate } from "../../../data/sampleData";
import { useClinicData } from "../../../store/clinicData";

const range = bookingWindow(todayDate);

const labelFor = (date, time) => `${dayName(date)} ${date} at ${time}`;

function firstOpenDay(weekIndex) {
  return weekDays(range, weekIndex).find((d) => d.open).date;
}

export default function Appointments() {
  const [searchParams] = useSearchParams();
  const { patients, bookings: savedBookings, bookAppointment, moveBooking, cancelBooking } = useClinicData();
  const startPatient = patients.find((p) => p.id === Number(searchParams.get("patient"))) || null;
  const bookings = savedBookings.map((b) => ({ ...b, patient: patients.find((p) => p.id === b.patientId) }));

  const [weekIndex, setWeekIndex] = useState(0);
  const [selectedDay, setSelectedDay] = useState(firstOpenDay(0));
  const [selectedTime, setSelectedTime] = useState(null);
  const [moving, setMoving] = useState(null);
  const [message, setMessage] = useState("");

  const week = weekDays(range, weekIndex);
  const weekLabel = `${week[0].date.slice(0, 5)} – ${week[5].date}`;
  const dayLabel = `${dayName(selectedDay)} ${selectedDay}`;
  const bookingAt = (time) => bookings.find((b) => b.date === selectedDay && b.time === time);
  const bookedCount = (date) => bookings.filter((b) => b.date === date).length;

  function changeWeek(index) {
    setWeekIndex(index);
    setSelectedDay(firstOpenDay(index));
    setSelectedTime(null);
    setMessage("");
  }

  function chooseDay(date) {
    setSelectedDay(date);
    setSelectedTime(null);
    setMessage("");
  }

  function chooseTime(time) {
    setMessage("");
    if (moving) {
      moveBooking(moving.id, selectedDay, time);
      setMessage(`${moving.patient.name} is moved to ${labelFor(selectedDay, time)}.`);
      setMoving(null);
      return;
    }
    setSelectedTime(time);
  }

  function book({ patient, exam }) {
    bookAppointment({ date: selectedDay, time: selectedTime, patientId: patient.id, exam });
    setMessage(`${patient.name} is booked for ${labelFor(selectedDay, selectedTime)}.`);
    setSelectedTime(null);
  }

  function cancel(booking) {
    cancelBooking(booking.id);
    setMessage(`The booking for ${booking.patient.name} on ${labelFor(booking.date, booking.time)} is cancelled.`);
  }

  function startMoving(booking) {
    setMoving(booking);
    setSelectedTime(null);
    setMessage("");
  }

  let sidePanel;
  if (moving) {
    sidePanel = (
      <MovingCard booking={moving} fromLabel={labelFor(moving.date, moving.time)} onStop={() => setMoving(null)} />
    );
  } else if (selectedTime) {
    sidePanel = (
      <BookingForm
        key={`${selectedDay}-${selectedTime}`}
        dayLabel={dayLabel}
        time={selectedTime}
        startPatient={startPatient}
        onBook={book}
        onCancel={() => setSelectedTime(null)}
      />
    );
  } else {
    sidePanel = (
      <Card title="Book appointment">
        <div className="text-[17px] text-muted">Tap a free time on the left to book it.</div>
        {startPatient && (
          <div className="rounded-xl bg-teal-soft px-4 py-3 text-base text-teal-dark">
            Booking for <strong>{startPatient.name}</strong>
          </div>
        )}
      </Card>
    );
  }

  return (
    <AppLayout active="appointments">
      <header>
        <h1 className="m-0 text-[32px] font-bold">Appointments</h1>
        <p className="mt-1 mb-0 text-base text-muted">
          Mon–Fri 2:30pm–7:00pm · Sat 9:00am–4:00pm · Book up to 2 months ahead
        </p>
      </header>

      <WeekNav
        label={weekLabel}
        canGoBack={weekIndex > 0}
        canGoForward={weekIndex < range.lastWeekIndex}
        onBack={() => changeWeek(weekIndex - 1)}
        onForward={() => changeWeek(weekIndex + 1)}
      />

      <DayButtons
        days={week}
        selected={selectedDay}
        today={todayDate}
        bookedCount={bookedCount}
        onSelect={chooseDay}
      />

      {message && (
        <div role="status" className="flex items-center gap-3 rounded-2xl bg-teal px-5 py-4 text-white">
          <Icon name="check" size={24} />
          <span className="text-[17px] font-bold">{message}</span>
        </div>
      )}

      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[3_1_380px]">
          <Card title={dayLabel}>
            <TimeSlots
              slots={slotsFor(selectedDay)}
              bookingAt={bookingAt}
              selectedTime={selectedTime}
              moving={moving}
              onSelect={chooseTime}
              onMove={startMoving}
              onCancel={cancel}
            />
          </Card>
        </div>
        <div className="min-w-0 flex-[2_1_320px]">{sidePanel}</div>
      </div>
    </AppLayout>
  );
}
