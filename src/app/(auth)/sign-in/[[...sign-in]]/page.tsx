import { SignIn } from "@clerk/nextjs";
import { Loader } from 'lucide-react';

const SignInPage = () => {
  return (

    <SignIn
      transferable={false}
      withSignUp={false}
      fallback={

        // SHOW LOADING SPINNER WHILE SIGN-IN COMPONENT IS LOADING
        <div className="flex justify-center items-center min-h-screen">
          <p className="flex flex-col items-center text-gray-700">
            <Loader className="animate-spin" />
            <span className="ml-2">Loading...</span>
          </p>
        </div>

      } />

  )
}

export default SignInPage
