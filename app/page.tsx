import { redirect } from 'next/navigation';

export default function Home() {
  // Assume a default user is logged in for the admin side
  redirect('/dashboard');
}
