// import React from "react";
// import Logo from "../../../../assets/weBloom.png";
// import Pic1 from "../../../../assets/pic-2.png";
// import Input from "../../../../Ui/components/Input/Input";
// import useRegister from "../../../hooks/useRegister";
// import {
//   EmailValidation,
//   PasswordValidation,
//   UsernameValidation,
// } from "../../../../utils/ValidationRules";

// const Register = () => {
//   const { handleSubmit, onSubmit, register, errors } = useRegister();
//   return (
//     <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
//       <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
//         <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
//           <div>
//             <img src={Logo} className="w-md mx-auto" />
//           </div>
//           <div className="mt-12 flex flex-col items-center">
//             <h1 className="text-2xl xl:text-4xl font-extrabold  text-indigo-700">
//               Register Now
//             </h1>
//             <div className="w-full flex-1 mt-8">
//               <div className="mx-auto max-w-xs">
//                 <form onSubmit={handleSubmit(onSubmit)}>
//                   {/* <Input
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     type={"email"}
//                     label={"email"}
//                     message={"Kindly enter your email"}
//                     register={register}
//                     errors={errors}
//                   />

//                   <Input
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     type={"password"}
//                     label={"password"}
//                     message={"Kindly enter your password"}
//                     register={register}
//                     errors={errors}
//                   />

//                   <Input
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     type={"text"}
//                     label={"username"}
//                     message={"Kindly enter your username"}
//                     register={register}
//                     errors={errors}
//                   />

//                   <Input
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     type={"text"}
//                     label={"name"}
//                     message={"Kindly enter your name"}
//                     register={register}
//                     errors={errors}
//                   />

//                   <Input
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     type={"text"}
//                     label={"role"}
//                     message={"Kindly enter your  role"}
//                     register={register}
//                     errors={errors}
//                   /> */}
//                   <Input
//                     name="email"
//                     type="email"
//                     label="Email"
//                     placeholder={" Enter Your Email"}
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     register={register}
//                     errors={errors}
//                     validation={EmailValidation}
//                   />

//                   <Input
//                     name="password"
//                     type="password"
//                     label="Password"
//                     placeholder={" Enter Your Password"}
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     register={register}
//                     errors={errors}
//                     validation={PasswordValidation}
//                   />

//                   <Input
//                     name="username"
//                     type="text"
//                     label="Username"
//                     placeholder={" User Name "}
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     register={register}
//                     errors={errors}
//                     validation={UsernameValidation}
//                   />

//                   <Input
//                     name="name"
//                     type="text"
//                     label="Full Name"
//                     placeholder={" Enter Your FullName"}
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     register={register}
//                     errors={errors}
//                     validation={{ required: "Name is required" }}
//                   />

//                   <Input
//                     name="role"
//                     type="text"
//                     label="Role"
//                     placeholder={" Enter Your Role please"}
//                     className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
//                     register={register}
//                     errors={errors}
//                     validation={{ required: "Role is required" }}
//                   />

//                   <button type="submit" className="mt-5 tracking-wide font-semibold bg-indigo-500 text-gray-100 w-full py-4 rounded-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none">
//                     <svg
//                       className="w-6 h-6 -ml-2"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth={2}
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
//                       <circle cx="8.5" cy={7} r={4} />
//                       <path d="M20 8v6M23 11h-6" />
//                     </svg>
//                     <span className="ml-3">Register</span>
//                   </button>
//                 </form>
//                 <p className="mt-6 text-xs text-gray-600 text-center">
//                   I agree to abide by templatana's
//                   <a
//                     href="#"
//                     className="border-b border-gray-500 border-dotted"
//                   >
//                     Terms of Service
//                   </a>
//                   and its
//                   <a
//                     href="#"
//                     className="border-b border-gray-500 border-dotted"
//                   >
//                     Privacy Policy
//                   </a>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div
//           className="flex-1 bg-indigo-100 text-center hidden lg:flex bg-cover bg-center bg-no-repeat"
//           style={{
//             backgroundImage: `url(${Pic1})`,
//           }}
//         >
          
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;
import React from "react";
import Logo from "../../../../assets/weBloom.png";
import Pic1 from "../../../../assets/pic-2.png";
import Input from "../../../../Ui/components/Input/Input";
import Button from "../../../../Ui/components/Button/Button";
import Header from "../../../../Ui/components/Header/Header";
import useRegister from "../../../hooks/useRegister";
import {
  EmailValidation,
  PasswordValidation,
  UsernameValidation,
} from "../../../../utils/ValidationRules";

const Register = () => {
  const { handleSubmit, onSubmit, register, errors } = useRegister();

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
      <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
          <div>
            <img src={Logo} alt="Logo" className="w-md mx-auto" />
          </div>

          <div className="mt-12 flex flex-col items-center">
            <Header title="Register Now" />

            <div className="w-full flex-1 mt-8">
              <div className="mx-auto max-w-xs">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="Enter your email"
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                    register={register}
                    validation={EmailValidation}
                    errors={errors}
                  />

                  <Input
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="Enter your password"
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                    register={register}
                    validation={PasswordValidation}
                    errors={errors}
                  />

                  <Input
                    name="username"
                    type="text"
                    label="Username"
                    placeholder="Enter your username"
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                    register={register}
                    validation={UsernameValidation}
                    errors={errors}
                  />

                  <Input
                    name="name"
                    type="text"
                    label="Full Name"
                    placeholder="Enter your full name"
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                    register={register}
                    validation={{ required: "Name is required" }}
                    errors={errors}
                  />

                  <Input
                    name="role"
                    type="text"
                    label="Role"
                    placeholder="Enter your role"
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                    register={register}
                    validation={{ required: "Role is required" }}
                    errors={errors}
                  />

                  <Button
                    type="submit"
                    buttonTitle="Register"
                    className="mt-5"
                  />
                </form>

               
              </div>
            </div>
          </div>
        </div>

        <div
          className="flex-1 bg-indigo-100 text-center hidden lg:flex bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${Pic1})` }}
        ></div>
      </div>
    </div>
  );
};

export default Register;

