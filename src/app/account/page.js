import { Suspense } from "react";
import Guest from "../_components/Guest";

export const metadata = {
  title: "Guest Area",
};

export default function Page() {
  return (
    <Suspense fallback={<p>Loading guest area...</p>}>
      <Guest />
    </Suspense>
  );
}