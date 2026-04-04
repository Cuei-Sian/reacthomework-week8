import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { getProductsApi } from '../../services/products';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentCategory, setCurrentCategory] = useState('all');
  //切換分頁元件
  const navigate = useNavigate();

  //產品分類
  useEffect(() => {
    //全部
    const getAllProducts = async () => {
      try {
        const response = await axios.get(
          `${API_BASE}/api/${API_PATH}/products/all`,
        );
        console.log(response.data.products);
        const result = [
          'all',
          ...new Set(response.data.products.map((product) => product.category)),
        ];
        console.log(result);
        setCategories(result);
      } catch (error) {
        console.log(error.response);
      }
    };
    getAllProducts();
    //切換產品分類
    const getProducts = async (page = 1, category) => {
      try {
        // const response = await axios.get(
        //   `${API_BASE}/api/${API_PATH}/products`,
        //   {
        //     params: {
        //       page,
        //       category: category === 'all' ? null : category,
        //     },
        //   },
        // );
        // 用products.js抽換axios
        const response = await getProductsApi(page, category);

        console.log(response.data.products);
        setProducts(response.data.products);
      } catch (error) {
        console.log(error.response);
      }
    };
    getProducts(1, currentCategory);
  }, [currentCategory]);

  //點擊進入產品詳細頁
  const handleViewDetail = (e, id) => {
    e.preventDefault();
    navigate(`/product/${id}`);
  };
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light justify-content-center border border-start-0 border-end-0 border-top border-bottom">
        <div className="navbar-nav flex-row overflow-auto navbar-custom-scroll">
          {/* 產品分類項目 */}
          {categories.map((category) => (
            <a
              key={category}
              className={`nav-item nav-link text-nowrap px-2 
                ${currentCategory === category && 'active'}`}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setCurrentCategory(category);
              }}
            >
              {category}
            </a>
          ))}
          {/* <a className="nav-item nav-link text-nowrap px-2" href="#">
            Lorem ipsum
          </a>
          <a className="nav-item nav-link text-nowrap px-2 active" href="#">
            Lorem ipsum <span className="sr-only">(current)</span>
          </a>
          <a className="nav-item nav-link text-nowrap px-2" href="#">
            Lorem ipsum
          </a>
          <a className="nav-item nav-link text-nowrap px-2" href="#">
            Lorem ipsum
          </a> */}
        </div>
      </nav>
      <div className="container mt-md-5 mt-3 mb-7">
        <div className="row">
          {/* 產品列表 */}
          {products.map((product) => (
            <div className="col-md-3" key={product.id}>
              <div className="card border-0 mb-4 position-relative position-relative">
                <img
                  src={product.imageUrl}
                  className="card-img-top rounded-0 "
                  alt="產品主圖片"
                />
                <a href="#" className="text-dark">
                  <i
                    className="far fa-heart position-absolute"
                    style={{ right: '16px', top: '16px' }}
                  ></i>
                </a>
                <div className="card-body p-0">
                  <h4 className="mb-0 mt-3">
                    <a
                      href="#"
                      onClick={(e) => handleViewDetail(e, product.id)}
                    >
                      {product.title}
                    </a>
                  </h4>
                  <p className="card-text text-muted mb-0">
                    {product.description}
                  </p>
                  <p className="text-muted mt-3">NT$ {product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <nav className="d-flex justify-content-center">
          <ul className="pagination">
            <li className="page-item">
              <a className="page-link" href="#" aria-label="Previous">
                <span aria-hidden="true">&laquo;</span>
              </a>
            </li>
            <li className="page-item active">
              <a className="page-link" href="#">
                1
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                2
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                3
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#" aria-label="Next">
                <span aria-hidden="true">&raquo;</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Products;
