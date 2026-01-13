import LoginSwiper from "../components/swipers/Login";
import backgroundLogin from "../assets/images/background_1.PNG";

export const LoginLayout = ({ children }) => {
  return (
    <main
      className="min-h-screen w-full relative"
      style={{
        backgroundImage: `url(${backgroundLogin.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Added bg-black/50 overlay if you want the text to pop more against the background */}
      <div className="absolute inset-0 bg-black/20" /> 

      <section className="relative flex min-h-screen z-10">
        {/* Added items-center to vertically center the form */}
        <div className="flex flex-1 flex-col justify-center items-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24">
          {children}
        </div>

        {/* <div className="relative hidden flex-1 lg:block">
           <div className="mx-auto max-w-7xl px-8 py-16">
             <LoginSwiper />
           </div>
        </div> 
        */}
      </section>
    </main>
  );
};