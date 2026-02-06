import "./Header.css";
import { ikon, menyu, rasm } from "../../shared/maketData";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="headerTop">
        <div className="container headerTopInner">
          <div className="headerContact">
            <span>bestxtore@gmail.com</span>
            <span className="dot"></span>
            <span>0129523523</span>
          </div>

          <div className="headerPromo">
            Up to 50% Off All Items <span className="arrow">→</span>
          </div>

          <div className="headerSettings">
            <span>Track Your Order</span>
            <span className="dot"></span>
            <span>🇺🇸 ▾</span>
            <span className="dot"></span>
            <span>USD ▾</span>
          </div>
        </div>
      </div>

      <div className="headerMiddle">
        <div className="container headerMiddleInner">
          <Link to="/" className="brand">
            <img className="logo" src={rasm.logo} alt="" />
            <div className="brandName">BESTXTORE</div>
          </Link>

          <div className="searchBox">
            <input className="searchInput" placeholder="Search..." />
            <div className="divider"></div>

            <button className="categoryBtn" type="button">
              All Categories <span className="caret">▾</span>
            </button>

            <button className="searchBtn" type="button">
              <img className="icon whiteIcon" src={ikon.qidiruv} alt="" />
            </button>
          </div>

          <div className="headerActions">
            <div className="Header-icons">
            <button className="iconBtn" type="button">
              <img className="icon" src={ikon.yurak} alt="" />
              <span className="badge">3</span>
            </button>

            <button className="iconBtn" type="button">
              <img className="icon" src={ikon.solishtir} alt="" />
            </button>

            <Link to="/shop" className="iconBtn">
              <img className="icon" src={ikon.savat} alt="" />
              <span className="badge">2</span>
            </Link>

            <button className="iconBtn" type="button">
              <img className="icon" src={ikon.odam} alt="" />
            </button>
            </div>
            <div className="storeInfo">
              <div className="storeIcon">
                <img className="icon smallIcon" src={ikon.lokatsiya} alt="" />
              </div>
              <div className="storeText">
                <div className="storeTitle">Stores Near You</div>
                <div className="storeSub">20 Stores Nationwide</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="headerBottom">
        <div className="container headerBottomInner">
          <button className="allCategoriesBtn" type="button">
            All Categories <span className="caret">▾</span>
          </button>

          <nav className="navMenu">
            {menyu.map((m) => {
              let path = "/";

              if (m === "Product") {
                path = "/shop";
              } else if (m === "Blog") {
                path = "/blog";
              }

              return (
                <NavLink
                  key={m}
                  to={path}
                  className={({ isActive }) => {
                    if (isActive && (m === "Product" || m === "Blog")) {
                      return "navLink navLinkActive";
                    } else {
                      return "navLink";
                    }
                  }}
                >
                  {m}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
