
"use client";

import React, { useState } from 'react';
import { useForm } from 'https://esm.sh/react-hook-form@^7.48.2';
import { zodResolver } from 'https://esm.sh/@hookform/resolvers@^3.3.2/zod';
import { LoginSchema, LoginFormValues } from '../../lib/validators/auth';
import { Eye, EyeOff, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const LoginForm = ({ onLogin }: { onLogin: (data: LoginFormValues) => void }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema)
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1500)); // Simulate API
    onLogin(data);
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Selamat Datang Kembali</h1>
        <p className="text-gray-500 font-medium text-sm">Masuk untuk mengelola bisnis atau kegiatan mentoring Anda.</p>
      </div>

      {/* Social Login */}
      <button 
        className="w-full py-4 px-6 border-2 border-gray-100 rounded-2xl flex items-center justify-center gap-3 font-bold text-gray-700 hover:bg-gray-50 transition active:scale-[0.98]"
        onClick={() => console.log('Google Auth')}
      >
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
        Masuk dengan Google
      </button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
        <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-gray-400 font-bold tracking-widest">Atau masuk dengan email</span></div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-1">
          <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              {...register("email")}
              placeholder="nama@bisnis.com"
              className={`w-full pl-12 pr-4 py-4 bg-gray-50 border-2 rounded-2xl outline-none transition-all ${errors.email ? 'border-red-100 ring-2 ring-red-500' : 'border-transparent focus:bg-white focus:border-blue-500'}`}
            />
          </div>
          {errors.email && <p className="text-[10px] text-red-500 font-bold ml-2">{errors.email.message}</p>}
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center px-1">
             <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Kata Sandi</label>
             <button type="button" className="text-xs font-bold text-blue-600 hover:underline">Lupa Sandi?</button>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className={`w-full pl-12 pr-12 py-4 bg-gray-50 border-2 rounded-2xl outline-none transition-all ${errors.password ? 'border-red-100 ring-2 ring-red-500' : 'border-transparent focus:bg-white focus:border-blue-500'}`}
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <p className="text-[10px] text-red-500 font-bold ml-2">{errors.password.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 hover:bg-blue-700 transition active:scale-[0.98] disabled:opacity-50"
        >
          {isLoading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>Masuk Sekarang <ArrowRight size={20} /></>
          )}
        </button>
      </form>

      <p className="text-center text-sm font-medium text-gray-500">
        Belum punya akun? <button className="text-blue-600 font-black hover:underline">Daftar Sekarang</button>
      </p>
    </div>
  );
};
