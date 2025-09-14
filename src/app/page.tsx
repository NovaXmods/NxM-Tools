import { redirect } from 'next/navigation';

export default function RootPage() {
  redirect('/auto-hook');
  return null;
}
