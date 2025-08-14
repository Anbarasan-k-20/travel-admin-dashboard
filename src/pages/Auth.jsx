import React from 'react';
import { useForm } from 'react-hook-form';
import { setSession } from '../lib/auth';
import { Link, useNavigate } from 'react-router-dom';

export function Login() {
  const { register, handleSubmit } = useForm({ defaultValues: { email: '', password: '' } });
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async (data) => {
    await new Promise((r) => setTimeout(r, 200));
    setSession({ email: data.email });
    navigate('/dashboard');
  });

  return (
    <form onSubmit={onSubmit} className="max-w-sm mx-auto mt-10 space-y-4">
      <h1 className="text-2xl font-semibold">Login</h1>
      <div>
        <label className="block text-sm mb-1">Email</label>
        <input
          aria-label="email"
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
          {...register('email')}
        />
      </div>
      <div>
        <label className="block text-sm mb-1">Password</label>
        <input
          aria-label="password"
          type="password"
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
          {...register('password')}
        />
      </div>
      <button type="submit" className="px-3 py-2 rounded-xl border w-full">
        Sign in
      </button>
      <p className="text-sm text-center">
        No account? <Link to="/register" className="underline">Register</Link>
      </p>
    </form>
  );
}

export function Register() {
  const { register, handleSubmit } = useForm({ defaultValues: { email: '', password: '' } });
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async (data) => {
    await new Promise((r) => setTimeout(r, 200));
    setSession({ email: data.email });
    navigate('/dashboard');
  });

  return (
    <form onSubmit={onSubmit} className="max-w-sm mx-auto mt-10 space-y-4">
      <h1 className="text-2xl font-semibold">Register</h1>
      <div>
        <label className="block text-sm mb-1">Email</label>
        <input
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
          {...register('email')}
        />
      </div>
      <div>
        <label className="block text-sm mb-1">Password</label>
        <input
          type="password"
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
          {...register('password')}
        />
      </div>
      <button type="submit" className="px-3 py-2 rounded-xl border w-full">
        Create account
      </button>
      <p className="text-sm text-center">
        Have an account? <Link to="/login" className="underline">Login</Link>
      </p>
    </form>
  );
}
