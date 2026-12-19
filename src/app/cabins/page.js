import { Suspense } from "react";
import Spinner from "../_components/Spinner";
import Filter from "../_components/Filter";
import CabinResults from "../_components/CabinResults";
import DateSelector from "../_components/DateSelector";
import ReservationForm from "../_components/ReservationForm";

export const metadata = {
  title: "Cabins",
};

export default function Page({ searchParams }) {
  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-400 font-medium">
        Our Luxury Cabins
      </h1>

      <p className="text-primary-200 text-lg mb-10">
        Cozy yet luxurious cabins, located right in the heart of the Italian
        Dolomites. Imagine waking up to beautiful mountain views, spending your
        days exploring the dark forests around, or just relaxing in your private
        hot tub under the stars. Enjoy nature&apos;s beauty in your own little
        home away from home. The perfect spot for a peaceful, calm vacation.
        Welcome to paradise.
      </p>

      <div className="flex justify-end mb-9">
        <Suspense fallback={<div>Loading filters...</div>}>
          <Filter />
        </Suspense>
      </div>

      <Suspense
        fallback={
          <div className="grid items-center justify-center">
            <Spinner />
            <p className="text-xl text-primary-200">
              Loading cabin data...
            </p>
          </div>
        } 
      >
        <CabinResults searchParams={searchParams} />
      </Suspense>


    </div>
  );
}