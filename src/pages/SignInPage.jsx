import { SignIn } from "@clerk/clerk-react";

const SignInPage = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50 dark:bg-gray-950">
      <SignIn path="/sign-in" routing="path" />
    </div>
  );
};

export default SignInPage;