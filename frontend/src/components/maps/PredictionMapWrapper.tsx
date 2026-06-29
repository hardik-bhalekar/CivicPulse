"use client";
import dynamic from 'next/dynamic';

const PredictionMap = dynamic(
  () => import('./PredictionMap'),
  { ssr: false, loading: () => <div className="w-full h-full flex items-center justify-center bg-[#0B111B] text-[#A63D40] border border-[#A63D40] animate-pulse font-mono tracking-widest uppercase">Initializing Urban Intelligence Core...</div> }
);

export default function PredictionMapWrapper(props: any) {
  return <PredictionMap {...props} />;
}
