import Header from './components/header/header.jsx';
import './App.css';




function App() {
  return (
    <>
      <Header />
      <div className="index__services">


      </div>
      <div className="index__about">
        <svg className='index__about-decoration' width="1920" height="960" viewBox="0 0 1920 960" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M-59.0005 812.444C257.762 982.136 513.593 865.527 751.271 670.893C844.857 594.259 936.487 505.373 1027.85 416.752C1114.34 332.852 1200.6 249.177 1289.55 174.742C1537.36 -32.6282 1797.09 -163.142 2106 -13.167L2061.27 16.1419C1774.43 -119.757 1537.44 -1.6683 1312.75 186.352C1227.02 258.094 1141.9 340.664 1056.54 423.456C963.545 513.667 870.265 604.153 773.726 683.207C537.026 877.038 285.748 1001.06 -11.0326 885.02L-59.0005 812.444Z" fill="#543B6C" fill-opacity="0.12"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M-442 864.696C365.517 1106.64 885.494 671.271 1283.68 337.759C1394.03 245.328 1495.4 160.422 1593.42 96.852C1794.44 -33.5093 1971.19 -72.7387 2147 96.0973L2075.43 132.685C1927.99 -3.7711 1785.39 26.353 1626.03 129.711C1535.2 188.615 1436.43 271.34 1328.92 361.388C924.058 700.494 399.718 1139.51 -402.962 940.319L-442 864.696Z" fill="#D15DFF" fill-opacity="0.3"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M-427.001 702.819C127.781 1076.96 490.927 935.549 807.211 679.165C902.473 601.941 994.394 513.902 1085.96 426.208C1410.87 115.017 1731.47 -191.969 2204.77 -51.7838L2160.47 -22.7824C1720.49 -146.29 1418.58 142.809 1112.64 435.827C1019.75 524.793 926.498 614.106 828.406 693.622C511.376 950.61 153.038 1101.11 -366.065 795.083L-427.001 702.819Z" fill="#9C44DC" fill-opacity="0.3"/>
        </svg>

        <div className="container">
          <div className="index__about-content row align-items-center justify-content-between">
            <div className="col-md-6">
              <h1 className="index__about-title">
                Cuidar de cada movimento é devolver liberdade à sua vida.
              </h1>
                {/* <p className='index__about'>
                Olá! Eu sou Isabel Targa Cavalcante, fisioterapeuta formada pela Universidade de Marília (UNIMAR) e pós-graduada em Fisioterapia em Ortopedia, Traumatologia e Dor.
                Tenho 25 anos e escolhi a fisioterapia por acreditar que cuidar do corpo é também cuidar da vida e que cada pessoa merece atenção, respeito e movimento com qualidade.

                Meu trabalho é voltado especialmente para o atendimento de idosos, um público que me inspira diariamente pela força, pela história e pela alegria que carregam.
                Procuro sempre unir técnica, empatia e leveza, criando um ambiente acolhedor, divertido e cheio de bom humor porque um sorriso também faz parte do processo de recuperação 💛.

                Meu compromisso é ajudar cada paciente a reconquistar autonomia, aliviar dores e redescobrir o prazer de se movimentar sempre com cuidado, carinho e dedicação.
              </p> */}
            </div>
            <div className="col-md-6">
              <img width={500} height={500} src="/assets/isa-3.png" alt="" className="index__about-img" />
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
}

export default App;
