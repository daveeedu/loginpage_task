import { useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { loginSchema, type LoginFormData } from '@/utils/validators';
import { useAuth } from '../hooks/use-auth';
import Button from '@/components/ui/Button';
import { IaccountCircle, Ikey, Imail, Ivisibility } from '@/assets/icons';

export default function LoginForm() {
  const { login, isLoading, error } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const initialValues: LoginFormData = {
    username: '',
    email: '',
    password: '',
    rememberMe: false,
  };

  const handleSubmit = async (values: LoginFormData) => {
    await login({
      username: values.username,
      password: values.password,
      email: values.email ?? undefined,
      rememberMe: values.rememberMe,
    });
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={loginSchema}
      onSubmit={handleSubmit}
    >
      {({ isValid, dirty }) => (
        <Form className="max-w-full mx-auto flex flex-col gap-4 font-poppins">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* Username */}
          <div>
            <div className="flex items-center text-start w-full bg-[#F4F4F4] rounded-2xl relative">
              <div className="md:w-10/12 w-9/12 m-auto pt-2 pb-4">
                <label className="text-start text-xs font-normal text-[#1C1B1F] mb-2">
                  User name
                </label>
                <Field
                  type="text"
                  name="username"
                  placeholder="Username (emilys)"
                  className="w-full text-[#1C1B1F] font-bold placeholder:text-[#1C1B1F] focus:ring-0 focus:outline-none"
                />
              </div>
              <img
                src={IaccountCircle}
                alt="profile icon"
                className="absolute 2xl:w-8 md:w-6 w-5 2xl:left-4 lg:left-3 md:left-4 left-3"
              />
            </div>
            <ErrorMessage
              name="username"
              component="p"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Email */}
          <div>
            <div className="flex items-center text-start w-full bg-[#F4F4F4] rounded-2xl relative">
              <div className="md:w-10/12 w-9/12 m-auto pt-2 pb-4">
                <label className="text-start text-xs font-normal text-[#1C1B1F] mb-2">
                  Email
                </label>
                <Field
                  type="email"
                  name="email"
                  placeholder="Email (optional)"
                  className="w-full text-[#1C1B1F] font-bold placeholder:text-[#1C1B1F] focus:ring-0 focus:outline-none"
                />
              </div>
              <img
                src={Imail}
                alt="email icon"
                className="absolute 2xl:w-8 md:w-6 w-5 2xl:left-4 lg:left-3 md:left-4 left-3"
              />
            </div>
            <ErrorMessage
              name="email"
              component="p"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center text-start w-full bg-[#F4F4F4] rounded-2xl relative">
              <div className="md:w-10/12 w-9/12 m-auto pt-2 pb-4">
                <label className="text-start text-xs font-normal text-[#1C1B1F] mb-2">
                  Password
                </label>
                <Field
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="••••••••"
                  className="w-full text-[#1C1B1F] font-bold placeholder:text-[#1C1B1F] focus:ring-0 focus:outline-none"
                />
              </div>
              <img
                src={Ikey}
                alt="key icon"
                className="absolute 2xl:w-8 md:w-6 w-5 2xl:left-4 lg:left-3 md:left-4 left-3"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute 2xl:right-4 lg:right-3 md:right-4 right-3"
              >
                <img
                  src={Ivisibility}
                  alt="toggle visibility"
                  className="2xl:w-8 md:w-6 w-5"
                />
              </button>
            </div>
            <ErrorMessage
              name="password"
              component="p"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Remember Me + Forgot Password */}
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-[#1C1B1F]">
              <Field type="checkbox" name="rememberMe" className="accent-[#6358DC]" />
              Remember me
            </label>
            <a href="#" className="text-[#6358DC] font-medium hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            text={isLoading ? 'Logging in...' : 'Login'}
            disabled={!isValid || !dirty || isLoading}
            isLoading={isLoading}
            variant="primary"
            className="text-base font-medium font-poppins w-full bg-[#6358DC] text-white py-4 rounded-2xl flex items-center justify-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </Form>
      )}
    </Formik>
  );
}
