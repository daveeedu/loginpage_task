import { APP_NAME } from '@/config/constants';
import { IloginIllustrate } from '@/assets/icons';
import LoginForm from '../components/LoginForm';
import SocialLoginButtons from '../components/SocialLoginButtons';

export default function LoginPage() {
  return (
    <div className="lg:grid lg:grid-cols-2 2xl:gap-14 lg:p-8 md:p-14 p-4 items-center 2xl:h-full bg-[#F4F4F4]">
      <div className="flex justify-center items-center lg:mb-0 mb-10">
        <picture className="lg:w-[501px] lg:h-[500px]">
          <img
            src={IloginIllustrate}
            alt="Login Illustration"
            className="w-full h-full object-cover"
          />
        </picture>
      </div>
      <div className="text-white w-full m-auto md:h-full md:mb-0 mb-8 md:p-8 p-4 bg-white rounded-[20px] border border-[#E2E2E2]">
        <h2 className="text-start font-poppins text-4xl font-medium mb-6 text-[#1C1B1F]">
          Welcome to <br />
          <span className="text-5xl font-black text-[#6358DC]">{APP_NAME}</span>
        </h2>
        <SocialLoginButtons />
        <div className="flex items-center gap-4 justify-center my-8">
          <div className="h-px bg-[#BFBFBF] w-full" />
          <span className="text-base font-normal uppercase text-[#1C1B1F]">or</span>
          <div className="h-px bg-[#BFBFBF] w-full" />
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
