import "./About.css";
import { useNavigate } from "react-router-dom";



export function About() {

    const handleNavigate = (url: string) => {
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.click();

    }

    const navigate = useNavigate();

    return (
        <div id="ab-body">
            <div id="ab-header-scope">

                <div id="ab-header-name">
                    <h1>Engenharia de Software</h1>
                    <h2>Instituto Politécnico de Castelo Branco</h2>
                </div>
                <div id="ab-header-info">

                    <div className="ab-header-info-item" id="ab-header-info-item1">
                        <div className="ab-header-icons" id="local" />

                        <p>Castelo Branco, PT</p>
                    </div>

                    <div className="ab-header-info-item" id="ab-header-info-item2">
                        <div className="ab-header-icons" id="tempo" />

                        <p>2 anos</p>
                    </div>

                    <div className="ab-header-info-item" id="ab-header-info-item3">

                        <div className="ab-header-icons" id="lingua" />
                        <p>Português</p>
                    </div>
                </div>

            </div>

            <div id="ab-apply-scope">

                <div className="ab-apply-container">
                    <div className="ab-apply-program">
                        <div className="ab-ap-level">
                            <h2>Graduação</h2>
                            <input list="niveis" value="CTeSP" className="ab-ap-level-input" />

                        </div>

                        <div className="ab-ap-subject">
                            <h2>Engenharia de Software</h2>
                            <p>CTeSP</p>
                        </div>

                        <div className="ab-ap-price">
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-faculdade"  />
                                <p>Instituto politécnico de Castelo Branco</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-preco"  />
                                <p>€ 1,350/ano</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-data"  />
                                <p>1 de jan. - 31 de jul.</p>
                            </div>
                        </div>

                        <div className="ab-ap-btn">
                            <button className="apply-button" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/academicos/candclassNameaturas/licenciaturas/estudante-internacional/')}>Candidatar-se</button>
                        </div>
                    </div>

                    <div className="ab-apply-requirements">
                        <h2>Requisitos</h2>
                        <ul>
                            <li>Visto de Estudo (D4) ✔️</li>
                            <li>Fotografias recentes ✔️</li>
                            <li>Formulário de candclassNameatura preenchclassNameo ✔️</li>
                            <li>Certificado de conclusão do ensino secundário ✔️</li>
                            <li>Documentos de classNameentificação pessoal (BI/CC) ✔️</li>
                            <li>Comprovativo de proficiência em língua portuguesa ✔️</li>
                            <p>*não aplicável aos candclassNameatos de países de língua de expressão portuguesa*</p>
                        </ul>
                        <div className="ab-ap-require-btn">
                            <button className="see-more-btn" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/cursos/licenciatura/licenciatura-em-engenharia-informatica/')}>Veja mais</button>
                        </div>
                    </div>

                </div>

               <div className="ab-apply-container">
                    <div className="ab-apply-program">
                        <div className="ab-ap-level">
                            <h2>Graduação</h2>
                            <input list="niveis" value="Licenciatura" className="ab-ap-level-input" />

                        </div>

                        <div className="ab-ap-subject">
                            <h2>Engenharia de Software</h2>
                            <p>Licenciatura</p>
                        </div>

                        <div className="ab-ap-price">
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-faculdade"  />
                                <p>Instituto politécnico de Castelo Branco</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-preco"  />
                                <p>€ 1,350/ano</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-data"  />
                                <p>1 de jan. - 31 de jul.</p>
                            </div>
                        </div>

                        <div className="ab-ap-btn">
                            <button className="apply-button" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/academicos/candclassNameaturas/licenciaturas/estudante-internacional/')}>Candidatar-se</button>
                        </div>
                    </div>

                    <div className="ab-apply-requirements">
                        <h2>Requisitos</h2>
                        <ul>
                            <li>Visto de Estudo (D4) ✔️</li>
                            <li>Fotografias recentes ✔️</li>
                            <li>Formulário de candclassNameatura preenchclassNameo ✔️</li>
                            <li>Certificado de conclusão do ensino secundário ✔️</li>
                            <li>Documentos de classNameentificação pessoal (BI/CC) ✔️</li>
                            <li>Comprovativo de proficiência em língua portuguesa ✔️</li>
                            <p>*não aplicável aos candclassNameatos de países de língua de expressão portuguesa*</p>
                        </ul>
                        <div className="ab-ap-require-btn">
                            <button className="see-more-btn" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/cursos/licenciatura/licenciatura-em-engenharia-informatica/')}>Veja mais</button>
                        </div>
                    </div>

                </div>

                <div className="ab-apply-container">
                    <div className="ab-apply-program">
                        <div className="ab-ap-level">
                            <h2>Graduação</h2>
                            <input list="niveis" value="Mestrado" className="ab-ap-level-input" />

                        </div>

                        <div className="ab-ap-subject">
                            <h2>Engenharia de Software</h2>
                            <p>Mestrado</p>
                        </div>

                        <div className="ab-ap-price">
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-faculdade"  />
                                <p>Instituto politécnico de Castelo Branco</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-preco"  />
                                <p>€ 1,350/ano</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-data"  />
                                <p>1 de jan. - 31 de jul.</p>
                            </div>
                        </div>

                        <div className="ab-ap-btn">
                            <button className="apply-button" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/academicos/candclassNameaturas/licenciaturas/estudante-internacional/')}>Candidatar-se</button>
                        </div>
                    </div>

                    <div className="ab-apply-requirements">
                        <h2>Requisitos</h2>
                        <ul>
                            <li>Visto de Estudo (D4) ✔️</li>
                            <li>Fotografias recentes ✔️</li>
                            <li>Formulário de candclassNameatura preenchclassNameo ✔️</li>
                            <li>Certificado de conclusão do ensino secundário ✔️</li>
                            <li>Documentos de classNameentificação pessoal (BI/CC) ✔️</li>
                            <li>Comprovativo de proficiência em língua portuguesa ✔️</li>
                            <p>*não aplicável aos candclassNameatos de países de língua de expressão portuguesa*</p>
                        </ul>
                        <div className="ab-ap-require-btn">
                            <button className="see-more-btn" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/cursos/licenciatura/licenciatura-em-engenharia-informatica/')}>Veja mais</button>
                        </div>
                    </div>

                </div>
                
                <div className="ab-apply-container">
                    <div className="ab-apply-program">
                        <div className="ab-ap-level">
                            <h2>Graduação</h2>
                            <input list="niveis" value="Doutoramento" className="ab-ap-level-input" />

                        </div>

                        <div className="ab-ap-subject">
                            <h2>Engenharia de Software</h2>
                            <p>Doutoramento</p>
                        </div>

                        <div className="ab-ap-price">
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-faculdade"  />
                                <p>Instituto politécnico de Castelo Branco</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-preco"  />
                                <p>€ 1,350/ano</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-data"  />
                                <p>1 de jan. - 31 de jul.</p>
                            </div>
                        </div>

                        <div className="ab-ap-require-btn">
                            <button className="apply-button" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/academicos/candclassNameaturas/licenciaturas/estudante-internacional/')}>Candidatar-se</button>
                        </div>
                    </div>

                    <div className="ab-apply-requirements">
                        <h2>Requisitos</h2>
                        <ul>
                            <li>Visto de Estudo (D4) ✔️</li>
                            <li>Fotografias recentes ✔️</li>
                            <li>Formulário de candclassNameatura preenchclassNameo ✔️</li>
                            <li>Certificado de conclusão do ensino secundário ✔️</li>
                            <li>Documentos de classNameentificação pessoal (BI/CC) ✔️</li>
                            <li>Comprovativo de proficiência em língua portuguesa ✔️</li>
                            <p>*não aplicável aos candclassNameatos de países de língua de expressão portuguesa*</p>
                        </ul>
                        <div className="ab-ap-require-btn">
                            <button className="see-more-btn" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/cursos/licenciatura/licenciatura-em-engenharia-informatica/')}>Veja mais</button>
                        </div>
                    </div>

                </div>

                <div className="ab-apply-container">
                    <div className="ab-apply-program">
                        <div className="ab-ap-level">
                            <h2>Graduação</h2>
                            <input list="niveis" value="Pós-Graduações" className="ab-ap-level-input" />

                        </div>

                        <div className="ab-ap-subject">
                            <h2>Engenharia de Software</h2>
                            <p>Pós-Graduações</p>
                        </div>

                        <div className="ab-ap-price">
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-faculdade"  />
                                <p>Instituto politécnico de Castelo Branco</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-preco"  />
                                <p>€ 1,350/ano</p>
                            </div>
                            <div className="ab-ap-price-items">
                                <div className="ab-ap-icons-data"  />
                                <p>1 de jan. - 31 de jul.</p>
                            </div>
                        </div>

                        <div className="ab-ap-btn">
                            <button className="apply-button" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/academicos/candclassNameaturas/licenciaturas/estudante-internacional/')}>Candidatar-se</button>
                        </div>
                    </div>

                    <div className="ab-apply-requirements">
                        <h2>Requisitos</h2>
                        <ul>
                            <li>Visto de Estudo (D4) ✔️</li>
                            <li>Fotografias recentes ✔️</li>
                            <li>Formulário de candclassNameatura preenchclassNameo ✔️</li>
                            <li>Certificado de conclusão do ensino secundário ✔️</li>
                            <li>Documentos de classNameentificação pessoal (BI/CC) ✔️</li>
                            <li>Comprovativo de proficiência em língua portuguesa ✔️</li>
                            <p>*não aplicável aos candclassNameatos de países de língua de expressão portuguesa*</p>
                        </ul>
                        <div className="ab-ap-require-btn">
                            <button className="see-more-btn" onClick={() => handleNavigate('https://www.ipcb.pt/estudar/cursos/licenciatura/licenciatura-em-engenharia-informatica/')}>Veja mais</button>
                        </div>
                    </div>

                </div>

            </div>

            <div id="ab-back-scope">
                <button id="back-button" onClick={() => navigate("/")}>Voltar</button>
            </div>

        </div>
    )
}