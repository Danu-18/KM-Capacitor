import { LoginLayout } from "../../layouts/auth";
// import LoginForm from "../forms/login";
import LoginForm from "../../components/forms/login";
// import { useSelector } from "react-redux";

const LoginPage = () => {
  console.log("rendered loginPage");
  return (
    <>
      <LoginLayout>
        <LoginForm />
      </LoginLayout>
    </>
  );
};

export default LoginPage;
