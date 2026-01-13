import React from "react";
import { CompleteProfileLayout } from "../../Layouts/auth";
import CompleteProfileForm from "../../components/forms/CompleteProfile";
const CompleteProfile = () => {
	return (
		<CompleteProfileLayout>
			<CompleteProfileForm />
		</CompleteProfileLayout>
	);
};

export default CompleteProfile;
