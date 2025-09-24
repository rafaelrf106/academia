import { useState } from 'react'
import './App.css'
import cademia1 from './assets/cademia1.jpg'
import cademia2 from './assets/cademia2.jpg'
import cademia3 from './assets/cademia3.jpg'
import logo1 from './assets/logo1.jpg'
import LogoInsta from './assets/instagram.svg'
import LogoDiscord from './assets/discord.svg'
import LogoWhats from './assets/whatsapp.svg'
import Slide1 from './assets/slide1.jpg'
import Slide2 from './assets/slide2.jpg'
import Slide3 from './assets/slide3.jpg'
import Slide4 from './assets/slide4.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import 'swiper/css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          {/* Aqui fica o SLIDER */}  
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slide1} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slide2} alt="" />
            </SwiperSlide>
            <SwiperSlide><img src={Slide3} alt="" />
            </SwiperSlide>
            <SwiperSlide><img src={Slide4} alt="" />
            </SwiperSlide>

          </Swiper>
        </header>
        <section className="produtos">
          
          {/* Card 1 */}
          <a href="#" className="link-card">
            <div className="card">

              <img src={cademia1} alt="" className="img-card"/>

              <h2> </h2>
              <p className="desc">Nossa aula de alongamento é voltada para todas as idades e níveis de condicionamento físico.</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (479)</p>
              <p className="preco">R$ 99,99</p>
              <p className="off">- 5%</p>
            </div>
          </a>

          {/* Card 2 */}
          <a href="#" className="link-card">
            <div className="card">

              <img src={cademia2} alt="" className="img-card"/>

              <h2>Tênis Suede XL Alien</h2>
              <p className="desc">Se você quer aumentar a massa muscular de forma segura e eficiente</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (479)</p>
              <p className="preco">R$ 299,99</p>
              <p className="off">- 5%</p>
            </div>
          </a>

          {/* Card 3 */}
          <a href="#" className="link-card">
            <div className="card">

              <img src={cademia3} alt="" className="img-card"/>

              <h2>Tênis Suede XL Alien</h2>
              <p className="desc">Essa aula é ideal para quem quer emagrecer de forma saudável, com treinos dinâmicos, motivadores e cheios de energia!</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (479)</p>
              <p className="preco">R$ 199,99</p>
              <p className="off">- 5%</p>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="https://www.youtube.com/embed/539E17WX0Ls?autoplay=1&mute=1&controls=0&loop=1&playlist=539E17WX0Ls&modestbranding=1&showinfo=0" frameborder="0" allow="autoplay; fullscreen"></iframe>

        </section>

        <footer>

          { <img src={logo1} alt="" className="logo-footer" /> }

          <div className="social-footer">
            <div className="icon-social">
              <a href="https://www.instagram.com/pumabrasil/" target="_blank">
                <img src={LogoInsta} alt="" className="instagram" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://discord.com/invite/puma" target="_blank">
                <img src={LogoDiscord} alt="" className="discord" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://web.whatsapp.com/" target="_blank">
                <img src={LogoWhats} alt="" className="whatsapp" />
              </a>
            </div>
          </div>

          <p className="txt-footer">
                        PUMA SPORTS LTDA CNPJ 05.406.034/0023-00 Inscrição Estadual 278.205.224.119 Endereço: Rua Passadena 104 - Parque Industrial, Cotia - SP CEP: 06715864.
          </p>

        </footer>
      </main>
    </>
  )
}

export default App
