'use client';

import { useParams } from 'next/navigation';
import { MineralDetailView } from '@/components/mineralDetailView/mineralDetailView';

export default function MineralDetailPage() {
  const params = useParams();
  const mineralId = params.id as string;

  return <MineralDetailView mineralId={mineralId} />;
}
