import { Suspense } from "react";
import ProfileContent from "../../_components/ProfileContent";

export const metadata = {
  title: "Profile",
};

export default function Page() {
  return (
    <Suspense fallback={<p>Loading your profile...</p>}>
      <ProfileContent />
    </Suspense>
  );
}