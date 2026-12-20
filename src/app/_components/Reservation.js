import { connection } from "next/server";
import { auth } from "../_lib/auth";
import ReservationForm from "./ReservationForm";
import DateSelector from "./DateSelector";
import LoginMessage from "./LoginMessage";
import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";

async function Reservation({ cabin }) {
  await connection();

  const session = await auth();

  const [settings, bookedDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(cabin.id),
  ]);

  return (
    <div className="grid grid-cols-2 border ml-1 gap-4 border-primary-800 min-h-[300px]">
      <DateSelector
        settings={settings}
        bookedDates={bookedDates}
        cabin={cabin}
      />

      {session?.user ? (
        <ReservationForm user={session.user} cabin={cabin} />
      ) : (
        <LoginMessage />
      )}
    </div>
  );
}

export default Reservation;