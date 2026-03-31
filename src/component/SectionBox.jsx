import React from 'react'
import img from "../assets/image copy.png"
const testimonials = [
  {
    id: 1,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "John Doe",
    position: "Marketing Director"
  },
  {
    id: 2,
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Jane Smith",
    position: "Sales Manager"
  }
];

function SectionBox() {
  return (
    <section className='max-w-[1500px] m-auto py-10 px-5 sm:px-20 flex flex-col sm:flex-row items-center gap-10 overflow-hidden bg-white'>
      
      <div className='flex-1 z-10'>
        <h2 className='text-[45px] sm:text-[90px] font-bold uppercase mb-10 leading-[0.9] text-[#1A1A1A]'>
          Testimonials
        </h2>
        
        <div className='flex flex-col gap-8'>
          {testimonials.map((item) => (
            <div 
              key={item.id} 
              className='bg-white p-6 sm:p-8 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] flex gap-5 items-start max-w-[600px] border border-gray-50'
            >
              <div className='bg-[#F5333F] p-2 shrink-0 rounded-sm'>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              
              <div>
                <p className='text-[#1A1A1A] text-[15px] sm:text-[17px] mb-4 leading-relaxed font-medium'>
                  {item.text}
                </p>
                <h4 className='text-[#F5333F] font-bold text-[14px] sm:text-[16px] leading-none'>
                  {item.name}
                </h4>
                <p className='text-gray-900 font-bold text-[14px] sm:text-[15px] italic mt-1'>
                  {item.position}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className='flex-1 relative w-full h-[350px] sm:h-[650px] mt-10 sm:mt-0'>
        <div 
          className='absolute inset-0 bg-[#F5333F] z-20' 
          style={{ clipPath: 'polygon(0 20%, 35% 25%, 15% 85%, 0 65%)' }}
        ></div>
     <img src={img} alt="" />
      </div>

    </section>
  )
}

export default SectionBox
