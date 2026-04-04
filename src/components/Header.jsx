import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { createAsyncGetCart } from '../slice/cartSlice';

function Header() {
  const carts = useSelector((state) => state.cart.carts); //取得資料
  const dispatch = useDispatch(); //要做Store的什麼改動

  useEffect(() => {
    dispatch(createAsyncGetCart());
  }, [dispatch]);

  return (
    <div className="bg-white sticky-top">
      <div className="container">
        <nav className="navbar px-0 navbar-expand-lg navbar-light bg-white">
          <Link
            className="navbar-brand position-absolute"
            to="/"
            style={{
              left: '50%',
              transform: 'translate(-50%, -50%)',
              top: '50%',
            }}
          >
            焙樂多
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse bg-white custom-header-md-open"
            id="navbarNav"
          >
            <ul className="navbar-nav">
              <li className="nav-item active">
                <Link className="nav-link ps-0" to="/product">
                  產品列表
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/product/id">
                  產品詳細
                </Link>
              </li>
            </ul>
          </div>
          <div className="d-flex">
            <a href="#">
              <i className="bi bi-heart-fill me-5"></i>
            </a>
            <Link to="/cart" className="position-relative">
              <i className="bi bi-cart-fill">
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {carts.length}
                </span>
              </i>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Header;
