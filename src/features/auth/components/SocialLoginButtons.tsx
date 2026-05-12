import Button from '@/components/ui/Button';
import { Igoogle, IfaceBook } from '@/assets/icons';

export default function SocialLoginButtons() {
  return (
    <>
      <Button
        className="text-base font-medium font-poppins w-full mb-4 bg-white border border-[#E2E2E2] text-[#1C1B1F] py-4 rounded-2xl flex items-center justify-center gap-2 shadow-md mt-8"
        icon={Igoogle}
        text="Login with Google"
        onClick={() => alert('Login with Google')}
      />
      <Button
        className="text-base font-medium font-poppins w-full mb-4 bg-white border border-[#E2E2E2] text-[#1C1B1F] py-4 rounded-2xl flex items-center justify-center gap-2 shadow-md"
        icon={IfaceBook}
        text="Login with Facebook"
        onClick={() => alert('Login with Facebook')}
      />
    </>
  );
}
