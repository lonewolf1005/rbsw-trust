import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Past Chairs',
};

export default function PastChairsPage() {
  redirect('/leadership');
}
