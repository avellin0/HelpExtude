import { useNavigate } from 'react-router-dom'
import './HomePage.css'

export function HomePage() {

  const navigate = useNavigate();

  const handleNavigate = (url: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();

  }

  return (
    <>
      <div id='home-body'>
        <div id='home-header'>
          <div id='home-header-logo'>
            <img src={"/checkpoint.png"} alt="" />
            <h1>Extude</h1>
          </div>
          <div id='home-header-links'>
            <p>Explorar</p>
            <p>Conta</p>
            <p>Candidaturas</p>
          </div>
        </div>


        <div id='home-main'>
          <div id='home-main-intro-how-use'>

            <div id='home-main-intro-how-use-container'>

              <div id='home-main-intro'>
                <h1>Seu Futuro começa aqui!</h1>
                <p>Reunimos, em um só lugar, as melhores oportunidades de estudo no exterior — bolsas, vistos, universidades e programas que realmente combinam com o seu perfil. Sem complicação, 
                  sem promessas falsas: apenas informação clara para você dar o próximo passo com segurança</p>
              </div>

              <div id='home-main-how-use'>
                <h2>Como funciona</h2>

                <div id='home-main-features'>

                  <div className='home-main-feature-scope' >
                    <div className='home-main-feature-img' id='search' />
                    <div className='home-main-feature-text'>
                      <h3>Buscar</h3>
                      <p>Encontre oportunidades de estudo no exterior</p>
                    </div>
                  </div>

                  <div className='home-main-feature-scope' >
                    <div className='home-main-feature-img' id='reserved' />
                    <div className='home-main-feature-text'>
                      <h3>Candidatura</h3>
                      <p>Faça a sua candidatura para as oportunidades desejadas</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <div id='home-main-intro-how-use-img' />
          </div>

          <div id='home-main-explore'>
            <h1>Explore Espaços</h1>

            <div id='home-main-explore-cards-container'>
              <div className='home-main-explore-cards'>
                <div className='home-main-explore-img' id='setup' />
                <p>Moradias</p>
              </div>

              <div className='home-main-explore-cards'>
                <div className='home-main-explore-img' id='coffee' />
                <p>Alimentação</p>
              </div>

              <div className='home-main-explore-cards'>
                <div className='home-main-explore-img' id='chat' />
                <p>Sponsors</p>
              </div>

              <div className='home-main-explore-cards'>
                <div className='home-main-explore-img' id='study' />
                <p>Vistos</p>
              </div>



            </div>
          </div>
        </div>

        <div id='home-available-spaces-scope'>

          <div id='home-available-title'>
            <h1>Explorar Ensinos Disponiveis</h1>
          </div>

          <div id='home-available-search'>
            <input type="text" placeholder='Digite a cidade ou local' id='home-available-search-input'/>
            <button id='home-available-search-btn'>Buscar</button>
          </div>

          <div id='home-available-space-types'>
            <div className='home-available-space'><p>Licenciaturas</p></div>
            <div className='home-available-space'><p>Mestrados</p></div>
            <div className='home-available-space'><p>Doutorados</p></div>
            <div className='home-available-space'><p>Intercâmbios</p></div>
          </div>

          <div id='home-available-space-list'>
            <div className="home-available-space-column">

              <div className='home-available-space-item'>
                <div className='home-available-space-item-img' id='office1' onClick={() => handleNavigate('/about')} />
                <div className='home-available-space-item-info'>
                  <h3>Tecnologia</h3>
                  <p>Castelo Branco, Portugal</p>
                  <p>€1,350/ano</p>
                </div>
              </div>

              <div className='home-available-space-item'>
                <div className='home-available-space-item-img' id='cafe1' />
                <div className='home-available-space-item-info'>
                  <h3>Medicina</h3>
                  <p>Bragança, Portugal</p>
                  <p>€1,570/ano</p>
                </div>
              </div>
            </div>

            <div className="home-available-space-column">
              <div className='home-available-space-item'>
                <div className='home-available-space-item-img' id='office1'  />
                <div className='home-available-space-item-info'>
                  <h3>Medicina</h3>
                  <p>Castelo Branco, Portugal</p>
                  <p>€1,700/ano</p>
                </div>
              </div>

              
              <div className='home-available-space-item'>
                <div className='home-available-space-item-img' id='cafe1' />
                <div className='home-available-space-item-info'>
                  <h3>Administração</h3>
                  <p>Castelo Branco, Portugal</p>
                  <p>€1,350/ano</p>
                </div>
              </div>
            </div>

            <div className="home-available-space-column">

              <div className='home-available-space-item'>
                <div className='home-available-space-item-img' id='office1' onClick={() => handleNavigate('https://www.ipcb.pt/escolas/gestao/')} />
                <div className='home-available-space-item-info'>
                  <h3>Administração</h3>
                  <p>Castelo Branco, Portugal</p>
                  <p>€1,150/ano</p>
                </div>
              </div>

              



              <div className='home-available-space-item'>
                <div className='home-available-space-item-img' id='cafe1' />
                <div className='home-available-space-item-info'>
                   <h3>Programação</h3>
                  <p>Bragança, Portugal</p>
                  <p>€1,240/ano</p>
                </div>
              </div>
            </div>
          </div>

          <div id='home-available-see-more-btn-scope'>
            <button id='home-available-see-more-btn'>Ver Mais</button>
          </div>

        </div>

        <div id='home-footer'></div>
      </div>
    </>
  )
}


