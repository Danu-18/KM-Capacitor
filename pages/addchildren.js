import DashboardLayout from "../layouts/dashboard";
import CompleteProfileForm3 from "../components/forms/CompleteProfile/complete-profile-step3";
import CompleteProfileForm4 from "../components/forms/CompleteProfile/complete-profile-step4";
import { useState } from "react";

export default function ChildrenPage() {
  const [step, setStep] = useState(3);

  return (
    <DashboardLayout>
      {step === 3 && <CompleteProfileForm3 onAddChild={() => setStep(4)} />}

      {step === 4 && <CompleteProfileForm4 />}
    </DashboardLayout>
  );
}
