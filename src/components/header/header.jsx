import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="row justify-content-between align-items-center">
          <div className="col-3">
            <img src="/assets/logo-white.svg" alt="" className="header__logo" />
          </div>
          <div className="col-7">
            <ul className="header__menu">
              <li className="nav__item"><a href="#" className="nav__btn">Sobre</a></li>
              <li className="nav__item"><a href="" className="nav__btn">Serviços</a></li>
              <li className="nav__item"><a href="" className="nav__btn">Contato</a></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
