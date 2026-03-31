import React from 'react'
import rec1 from "../producer/rec1.png"
import rec2 from "../producer/rec2.png"
import rec3 from "../producer/rec3.png"
import rec4 from "../producer/rec4.png"
import rec5 from "../producer/rec5.png"
import rec6 from "../producer/rec6.png"
function SectionReclama() {
  return (
    <div className='sm:w-[1500px] h-[200px] w-[433px] flex-wrap  p-[20px] sm:h-[150px] m-auto flex  justify-between items-center'>
        <img src={rec1} alt=""  className='sm:w-[180px] w-[120px]' />
        <img src={rec2} alt=""  className='sm:w-[180px] w-[120px]' />
        <img src={rec3} alt=""  className='sm:w-[180px] w-[120px]' />
        <img src={rec4} alt=""  className='sm:w-[180px] w-[120px]' />
        <img src={rec5} alt=""  className='sm:w-[180px] w-[120px]' />
        <img src={rec6} alt=""  className='sm:w-[180px] w-[120px]' />
    </div>
  )
}

export default SectionReclama