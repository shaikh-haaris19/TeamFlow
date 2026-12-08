import { SignUp } from "@clerk/nextjs";
import { Loader } from 'lucide-react';

const SignUpPage = () => {
  return (

    <SignUp fallback={

      // SHOW LOADING SPINNER WHILE SIGN-UP COMPONENT IS LOADING
      <div className="flex flex-col items-center gap-2 text-gray-700">
        <Loader className="animate-spin" />
        <span>Loading...</span>
      </div>

    } />

  )
}

export default SignUpPage
