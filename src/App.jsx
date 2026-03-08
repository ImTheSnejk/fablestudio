import React from "react";
import StatsCard from "./components/StatsCard";
import { motion} from "framer-motion";
import { InstagramIcon, LinkedinIcon, TwitterIcon } from "lucide-react";


function App() {

  return (
    <>

    <main>

      <section className="relative flex items-center justify-center w-full min-h-screen overflow-hidden">

        <video autoPlay muted loop playsInline aria-hidden="true" preload="metadata" className="hero-video" >
          <source src="/vid.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1 className="sh1 drop-shadow-md cursor-default">Fable Studio</h1>
          <h2 className="sh2 drop-shadow-md cursor-default">Built to Scale</h2>
          <p className="sh2 drop-shadow-md cursor-default">Designed to Dominate</p>
        </div>

        <div className="absolute bottom-8 md:bottom-12 left-0 w-full flex justify-center">
          <span className="scrolldown">Scroll ⬇</span> 
        </div>


      </section>

      <motion.section initial={{opacity: 0, y: 50}} whileInView={{opacity: 1, y: 0}} viewport={{once: false, amount: 0.3}} transition={{duration: 0.8}}
      id="about" className="sect">

        <div className="w-full flex flex-col justify-center items-center px-8 py-16 space-y-12">

            <h2 className="ah3">About us</h2>

              <p className="parag bgrd">

                We are Fable Studio, a marketing agency that takes your brand to the next level.
                <br></br><br></br>

                Founded in 2023, our young and creative team can turn ideas from nothing into something extraordinary! We’ve collaborated with brands such as <span className="sspan"> Adidas, Netflix, Starbucks, Samsung, H&M, and GoPro </span>

                We thrive on bold ideas and innovative campaigns that make our clients stand out. Let us help your brand make an unforgettable impact.

              </p>

        </div>

      </motion.section>

      <section id="results" className="sect">

          <h4 className="text-4xl font-semibold mb-12">Our Results</h4>

          <div className="grid md:grid-cols-4 gap-8">

            <StatsCard end={12} suffix="M+" label="Impressions Generated" />
            <StatsCard end={340} suffix="%" label="Average ROI" />
            <StatsCard end={85} suffix="+" label="Campaigns Launched"  />
            <StatsCard end={92} suffix="%" label="Client Retention" />
          
          </div>

      </section>

      <section className="sect">

        <div className="w-full flex flex-col px-3 py-6 space-y-16">

            <h5 className="whyh text-center">Why us?</h5>

            <div className="divl">
              <div className="flex flex-col space-y-2">
                  <span className="whyspan">Client-Focused Strategy</span>
                  <p>
                    Every brand is different.
                    We build marketing strategies tailored specifically to your business goals and target audience.
                  </p>
              </div>
            </div>

            <div className="divr">
              <div className="flex flex-col space-y-2">
                  <span className="whyspan">Data-Driven Marketing</span>
                  <p>
                     Our decisions are based on real analytics and performance data — not guesswork.
                  </p>
              </div>
            </div>

            <div className="divl">
              <div className="flex flex-col space-y-2">
                  <span className="whyspan">Fast & Transparent Communication</span>
                  <p>
                      No waiting weeks for answers.
                      We stay in constant contact and keep you updated at every stage.
                  </p>
              </div>
            </div>

            <div className="divr">
              <div className="flex flex-col space-y-2">
                  <span className="whyspan">Creative Campaigns</span>
                  <p>
                     We create bold, modern campaigns designed to make your brand stand out in crowded markets.
                  </p>
              </div>
            </div>

            <div className="divl">
              <div className="flex flex-col space-y-2">
                  <span className="whyspan">Real Results</span>
                  <p>
                      Our focus is simple! Growth, conversions, and measurable results for your business.
                  </p>
              </div>
            </div>

            <div className="divr">
              <div className="flex flex-col space-y-2">
                  <span className="whyspan">Friendly Partnership</span>
                  <p>
                      Working with us feels like working with your own marketing team, not an external agency.
                  </p>
              </div>
            </div>

        </div>

      </section>

      <section className="sect">

        <h6 className="text-2xl md:text-4xl text-center font-semibold mb-10">Trusted By</h6>

          <div className="content">

              <img src="/Adidas.svg" alt="Adidas logo" loading="lazy" />
              <img src="/GoPro.svg" alt="GoPro logo" loading="lazy" />
              <img src="/H-M.svg" alt="H&M logo" loading="lazy" />
              <img src="/Netflix.svg" alt="Netflix logo" loading="lazy" />
              <img src="/Samsung.svg" alt="Samsung logo" loading="lazy" />
              <img src="/Starbucks.svg" alt="Starbucks logo" loading="lazy" />

          </div>

      </section> 

    </main>
    <div className="fot-line"></div>
    <footer className="w-full bg-[#1E1E1E1E] py-10">

        <div className="flex w-full justify-center mx-auto">

          <div className="fotdiv-cont">

              <p className="foth7">Copyright ⓒ Fable Studio 2026</p>

              <div className="fot-con">
                <span>SOCIAL MEDIA</span>
                <ul className="flex flex-row gap-2">
                  <li><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="fot-link"><InstagramIcon /></a></li>
                  <li><a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="fot-link"><LinkedinIcon/></a></li>
                  <li><a href="https://x.com/?lang=pl" target="_blank" rel="noopener noreferrer" className="fot-link"><TwitterIcon/></a></li>
                </ul>
              </div>

              <div className="fot-con">
                <span>CONTACT US</span>
                <ul>
                  <li>info@fablestudio.com</li>
                  <li>+1 (555) 344-1223</li>
                </ul>                
              </div>

              <div className="fot-con">
                <span>WHERE U CAN FIND US?</span>
                <ul>
                  <li>NEW YORK NY 10033-3009, USA</li>
                  <li>701 W 184TH ST</li>
                </ul>


              </div>
          </div>
        </div>  
    </footer>
    </>

  );
}

export default App;
