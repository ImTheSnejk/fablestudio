import React from 'react'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion';

const StatsCard = ({end, label, suffix}) => {

    const [count, setCount] = useState(0);

    const startCount = () => {
    
       if(count > 0) return;

       let current = 0;
       const duration = 1500;
       const increment =  end / (duration / 16);
       
       const counter = setInterval(() => {

                current += increment;
                if (current  >= end) 
                {
                    setCount(end);
                    clearInterval(counter);
                }
                else
                {
                    setCount(Math.floor(current));
                }

            }, 16);
    };

  return (
     <motion.div
    
     initial = "hidden"
     whileInView = "visible"
     onViewportEnter = {startCount}
     viewport = {{once: true, amount: 0.3}}
     variants= {{hidden: {opacity: 0, y:40}, visible: {opacity: 1, y: 0, transition: { duration: 0.6 } }}}

     className='carddiv'>

        <h1 className='text-4xl font-bold text-[#D4AF37]'>{count}{suffix}</h1>

        <p className='mt-2 text-white/70'>{label}</p>

    </motion.div>
  )
}

export default StatsCard
