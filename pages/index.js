import { LoginLayout } from "../layouts/auth";
import NewLogin from "../components/forms/newlogin";
// import LoginForm from "../components/forms/login";

const Homepage = () => {
  return (
    <>
      <LoginLayout>
        <NewLogin />
      </LoginLayout>
    </>
  );
};

export default Homepage;
