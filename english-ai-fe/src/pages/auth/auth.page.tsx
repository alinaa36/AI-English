import React from "react";
import { AuthHeader } from "../../components/AuthHeader/AuthHeader";
import { AuthForm }  from "../../components/AuthForm/AuthForm";

export const AuthPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 flex items-center justify-center p-4 relative overflow-hidden">
     
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full animate-pulse blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-indigo-400/10 rounded-full animate-pulse blur-2xl" style={{ animationDelay: '700ms' }}></div>
        <div className="absolute top-3/4 left-1/3 w-32 h-32 bg-purple-600/10 rounded-full animate-pulse blur-xl" style={{ animationDelay: '1000ms' }}></div>
      </div>

      <div className="relative w-full max-w-md z-10 flex flex-col gap-2">
        <AuthHeader />
        <AuthForm />
        
      </div>
    </div>
  );
}