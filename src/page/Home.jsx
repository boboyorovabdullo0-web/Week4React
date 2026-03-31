import React from 'react'
import Header from '../component/Header'
import SectionReclama from '../component/SectionReclama'
import Teg from '../component/Teg'
import Teg2 from '../component/Teg2'
import SectionBox from '../component/SectionBox'
import SectionUsers from '../component/SectionUsers'

function Home() {
  return (
    <div>
      <Header/>
    <SectionReclama/>
    <Teg/>
    <SectionUsers/>
    <Teg2 />
    <SectionBox/>
    </div>
  )
}

export default Home