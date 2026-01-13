import { LoginLayout } from "../../layouts/auth";
import RegisterForm from "../../components/forms/register";

const Registerpage = () => {
  return (
    <>
      <LoginLayout>
        <RegisterForm />
      </LoginLayout>
    </>
  );
};

export default Registerpage;
