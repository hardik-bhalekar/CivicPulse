"use client";
import dynamic from 'next/dynamic';

const LiveMapWrapper = dynamic(
  () => import('./LiveMap'),
  { ssr: false, loading: () => <div className="w-full h-full flex items-center justify-center bg-[#111827] text-[#9CA3AF] border border-[#374151]">Initializing Geospatial Feed...</div> }
);

export default LiveMapWrapper;
