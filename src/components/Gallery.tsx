import { useState } from 'react';

const CITIES = ['All', 'Patna', 'Kolkata', 'Chandigarh', 'Hyderabad', 'Delhi'];

type GalleryItem = {
  city: string;
  name: string;
  date: string;
  image: string;
  rotate: number;
  tall?: boolean;
};

const ITEMS: GalleryItem[] = [
  {
    city: 'PATNA',
    name: 'Saavan Kavita Sandhya',
    date: 'AUG 2024',
    image: 'https://images.pexels.com/photos/4946515/pexels-photo-4946515.jpeg?auto=compress&cs=tinysrgb&w=800',
    rotate: -2,
    tall: true,
  },
  {
    city: 'CHANDIGARH',
    name: 'Shaam-e-Alfaaz Vol. 7',
    date: 'JUL 2024',
    image: 'https://images.pexels.com/photos/4709822/pexels-photo-4709822.jpeg?auto=compress&cs=tinysrgb&w=800',
    rotate: 1.5,
  },
  {
    city: 'KOLKATA',
    name: 'Bangla-Hindi Dopahar',
    date: 'JUN 2024',
    image: 'https://images.pexels.com/photos/5905902/pexels-photo-5905902.jpeg?auto=compress&cs=tinysrgb&w=800',
    rotate: -1,
  },
  {
    city: 'HYDERABAD',
    name: 'Dakshin Sangam 2024',
    date: 'MAY 2024',
    image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800',
    rotate: 2,
    tall: true,
  },
  {
    city: 'DELHI',
    name: 'Monsoon Open Mic',
    date: 'APR 2024',
    image: 'https://images.pexels.com/photos/7648408/pexels-photo-7648408.jpeg?auto=compress&cs=tinysrgb&w=800',
    rotate: -1.5,
  },
  {
    city: 'PATNA',
    name: 'Bihar Open Mic 2024',
    date: 'MAR 2024',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    rotate: 1,
  },
  {
    city: 'KOLKATA',
    name: 'Story Circle Vol. 4',
    date: 'FEB 2024',
    image: 'https://images.pexels.com/photos/7869702/pexels-photo-7869702.jpeg?auto=compress&cs=tinysrgb&w=800',
    rotate: -2,
    tall: true,
  },
  {
    city: 'CHANDIGARH',
    name: 'Mohali Storytellers',
    date: 'JAN 2024',
    image: 'https://images.pexels.com/photos/7647289/pexels-photo-7647289.jpeg?auto=compress&cs=tinysrgb&w=800',
    rotate: 2.5,
  },
];

export default function Gallery() {
  const [city, setCity] = useState('All');

  const filtered =
    city === 'All' ? ITEMS : ITEMS.filter((e) => e.city.toLowerCase() === city.toLowerCase());

  return (
    <section id="gallery" className="py-24" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="font-dm text-gold text-[11px] tracking-[0.25em] uppercase font-bold">
                EVENTS GALLERY
              </span>
            </div>
            <h2
              className="font-playfair text-white leading-[1.1]"
              style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 400 }}
            >
              Moments from<br />
              <em className="text-gold" style={{ fontStyle: 'italic' }}>across India</em>
            </h2>
          </div>
          <p className="font-dm text-ink-muted text-sm md:text-base leading-relaxed max-w-xs md:text-right mt-2 md:mt-8">
            38+ events, thousands of poems, countless<br className="hidden md:inline" /> emotions — documented.
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {CITIES.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className="font-dm text-sm px-5 py-2 border transition-all duration-150 tracking-widest uppercase"
              style={{
                borderColor: city === c ? '#C9A84C' : '#2A2A2A',
                color: city === c ? '#F0EBE0' : '#6B6660',
                backgroundColor: city === c ? 'rgba(201,168,76,0.08)' : 'transparent',
                fontSize: '11px',
                letterSpacing: '0.12em',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Polaroid grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {filtered.map((item, i) => (
            <div
              key={`${item.city}-${i}`}
              className="break-inside-avoid group cursor-pointer inline-block w-full"
              style={{
                transform: `rotate(${item.rotate}deg)`,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) scale(1.04)';
                (e.currentTarget as HTMLDivElement).style.zIndex = '10';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = `rotate(${item.rotate}deg) scale(1)`;
                (e.currentTarget as HTMLDivElement).style.zIndex = '1';
              }}
            >
              {/* Polaroid card */}
              <div
                style={{
                  backgroundColor: '#fff',
                  padding: '8px 8px 28px 8px',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.55), 0 1px 4px rgba(0,0,0,0.3)',
                }}
              >
                {/* Image */}
                <div
                  className="overflow-hidden"
                  style={{ aspectRatio: item.tall ? '3/4' : '4/3' }}
                >
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                </div>
              </div>
              {/* Caption below polaroid */}
              <div className="mt-3 px-1">
                <p
                  className="font-dm uppercase tracking-widest mb-0.5"
                  style={{ fontSize: '9px', color: '#C9A84C' }}
                >
                  {item.city} — {item.date}
                </p>
                <p className="font-playfair text-white text-sm leading-snug" style={{ fontWeight: 400 }}>
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
