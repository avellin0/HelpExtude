import './LandingPage.css'

export function LandingPage() {

  return (
    <div id='landing-page'>

      <div id='lp-header'>
        <div id='lp-header-logo-scope'>
          <img src={"/checkpoint.png"} alt="" style={{ "width": "40px" }} />
          <h1>Mayonese</h1>
        </div>
        <div id='lp-header-link-scope'>
          <p>Explorar Espaços</p>
          <p>Minha Conta</p>
          <p>Cadastrar</p>
        </div>
      </div>

      <div id='lp-introduction'>
        <div id='lp-intro-scope'>
          <div id='lp-intro-left'>
            <h1>Find and Book <br /> Spaces <br /> Effortlessly</h1>
            <p>Browse a wide range of spaces to find the perfect match for your neels</p>
            <button id='lp-intro-btn'>Get Started</button>
          </div>

          <div id='lp-intro-right'>
            <div>
              <img src={"/mesa.png"} alt="" style={{ width: "100%" }} />
            </div>
          </div>
        </div>
      </div>

      <div id='lp-main'>

        <div id='lp-main-top'>
          <div id='lp-main-top-left'>
            <h1>Reserve espaços com <br /> Praticidade e Inteligência</h1>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nam inventore aperiam facere corporis natus labore voluptatum libero illum cumque officia fuga ipsum, provident magnam? Necessitatibus, autem. Exercitationem incidunt molestiae qui!</p>
            <button id='lp-main-top-left-btn'>Explorar Espaços</button>
          </div>
          <div id='lp-main-top-right'>
            <div id='lp-main-top-right-img' />
          </div>
        </div>

        <div id='lp-main-bottom'>
          <div id='lp-main-bottom-section-scope'>
            <div className='lp-main-bottom-section'>
              <div className='lp-main-bottom-section-img' id='lp-main-home' />
              <div className='lp-main-bottom-section-content'>
                <h1>Encontre</h1>
                <div className='lp-main-bottom-text'>
                  <p>Aqui você encontra espaços por  tipo, cidade e preços</p>
                </div>

              </div>

            </div>


            <div className='lp-main-bottom-section'>
              <div className='lp-main-bottom-section-img' id='lp-main-calendar' />
              <div className='lp-main-bottom-section-content'>
                <h1>Reserve</h1>
                <div className='lp-main-bottom-text'>
                  <p>Escolha a data e confirme sua reserva em poucos cliques</p>
                </div>

              </div>
            </div>
            <div className='lp-main-bottom-section'>
              <div className='lp-main-bottom-section-img' id='lp-main-card' />
              <div className='lp-main-bottom-section-content'>
                <h1>Encontre</h1>
                <div className='lp-main-bottom-text'>
                  <p>Compare experiências e avalie locais para ajudar outros usuarios</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id='lp-footer'>
        <div id='lp-footer-comunity'>
          <h1>Participe da nossa comunidade</h1>
          <p>Fique por dentro das novidades e atualizações</p>
          <div id='lp-footer-input-scope'>
            <input type="email" placeholder='Seu e-mail' id='lp-footer-input' />
            <button id='lp-footer-btn'>Increva-se</button>
          </div>
        </div>        
        <div>
          <p>© 2025 Mayonese. Todos os direitos reservados.</p>
        </div>

      </div>
    </div>
  )
}

