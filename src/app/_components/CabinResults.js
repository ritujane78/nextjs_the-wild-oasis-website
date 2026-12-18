import { Suspense } from "react";
import CabinList from "./CabinList";
import Spinner from "./Spinner";

export default async function CabinResults({ searchParams }) {
  const { capacity } = await searchParams;
  const filter = capacity ?? "all";
  return (
    <Suspense fallback={<Spinner />} key={filter}>
      <CabinList filter={filter} />
    </Suspense>
  );
}
