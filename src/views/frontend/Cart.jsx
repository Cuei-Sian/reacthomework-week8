import { useDispatch, useSelector } from 'react-redux';
import { createAsyncDelCart } from '../../slice/cartSlice';
import { useForm } from 'react-hook-form';
import { emailValidation } from '../../utils/validation';
import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Cart() {
  const carts = useSelector((state) => state.cart.carts);
  const dispatch = useDispatch();
  const [cart, setCart] = useState([]);

  const handleRemoveCart = (e, id) => {
    e.preventDefault();
    dispatch(createAsyncDelCart(id));
  };

  //製作結帳表單react-form
  const {
    register,
    handleSubmit, //送出
    formState: { errors }, //顯示錯誤訊息
  } = useForm({
    mode: 'onChange',
  });

  // 送出訂單API
  const onSubmit = async (formData) => {
    console.log(formData);
    try {
      const data = {
        user: formData,
        message: formData.message,
      };
      const response = await axios.post(`${API_BASE}/api/${API_PATH}/order`, {
        data,
      });
      console.log(response.data);

      // 送出購物車資料之後，重新更新購物車
      const response2 = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      console.log(response2.data.data);
      setCart(response2.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div
          className="col-md-6 bg-white py-5"
          style={{
            minHeight: 'min-height: calc(100vh - 56px - 76px)',
          }}
        >
          <div className="d-flex justify-content-between">
            <h2 className="mt-2">購物車資訊</h2>
          </div>
          {carts.map((cartItem) => (
            <div className="d-flex mt-4 bg-light" key={cartItem.id}>
              <img
                src={cartItem.product.imageUrl}
                alt=""
                style={{
                  width: '120px',
                  height: '120px',
                  objectFit: 'cover',
                }}
              />
              <div className="w-100 p-3 position-relative">
                <a
                  href="#"
                  className="position-absolute"
                  style={{
                    top: '16px',
                    right: '16px',
                  }}
                  onClick={(e) => handleRemoveCart(e, cartItem.id)}
                >
                  <i className="fas fa-times"></i>
                </a>
                <p className="mb-0 fw-bold">{cartItem.product.title}</p>
                <p className="mb-1 text-muted" style={{ fontSize: '14px' }}>
                  {cartItem.product.description}
                </p>
                <div className="d-flex justify-content-between align-items-center w-100">
                  <div className="input-group w-50 align-items-center">
                    <div className="input-group-prepend pe-1">
                      <a href="#">
                        {' '}
                        <i className="fas fa-minus"></i>
                      </a>
                    </div>
                    <input
                      type="text"
                      className="form-control border-0 text-center my-auto shadow-none bg-light px-0"
                      placeholder=""
                      aria-label="Example text with button addon"
                      aria-describedby="button-addon1"
                      value="1"
                    />
                    <div className="input-group-append ps-1">
                      <a href="#">
                        <i className="fas fa-plus"></i>
                      </a>
                    </div>
                  </div>
                  <p className="mb-0 ms-auto">NT${cartItem.product.price}</p>
                </div>
              </div>
            </div>
          ))}

          <table className="table mt-4 text-muted">
            <tbody>
              <tr>
                <th scope="row" className="border-0 px-0 font-weight-normal">
                  小計
                </th>
                <td className="text-end border-0 px-0">NT$24,000</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="border-0 px-0 pt-0 font-weight-normal"
                >
                  折扣
                </th>
                <td className="text-end border-0 px-0 pt-0">NT$500</td>
              </tr>
            </tbody>
          </table>
          <div className="d-flex justify-content-between mt-4">
            <p className="mb-0 h4 fw-bold">總計</p>
            <p className="mb-0 h4 fw-bold">NT$24,500</p>
          </div>
          <Link
            to="/Checkout"
            className="btn btn-dark btn-block mt-4 rounded-0 py-3"
          >
            馬上結帳
          </Link>
        </div>
      </div>

      {/* 結帳頁面 */}
      <div className="my-5 row justify-content-center">
        <form className="col-md-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              placeholder="請輸入 Email"
              defaultValue="***@gamil.com"
              {...register('email', emailValidation)}
            />
            {errors.email && (
              <p className="text-danger">{errors.email.message}</p>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="name" className="form-label ">
              收件人姓名
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-control"
              placeholder="請輸入姓名"
              defaultValue="小明"
              {...register('name', {
                required: '請輸入姓名',
                minLength: {
                  value: 2,
                  message: '姓名最少兩個字',
                },
              })}
            />
            {errors.name && (
              <p className="text-danger">{errors.name.message}</p>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="tel" className="form-label">
              收件人電話
            </label>
            <input
              id="tel"
              name="tel"
              type="tel"
              className="form-control"
              placeholder="請輸入電話"
              defaultValue="09********"
              {...register('tel', {
                required: '請輸入電話',
                pattern: {
                  value: /^\d+$/,
                  message: '電話僅能輸入數字',
                },
                minLength: {
                  value: 8,
                  message: '電話最少8碼',
                },
              })}
            />
            {errors.tel && <p className="text-danger">{errors.tel.message}</p>}
          </div>

          <div className="mb-3">
            <label htmlFor="address" className="form-label">
              收件人地址
            </label>
            <input
              id="address"
              name="address"
              type="text"
              className="form-control"
              placeholder="請輸入地址"
              defaultValue="請輸入地址"
              {...register('address', {
                required: '請輸入地址',
              })}
            />
            {errors.address && (
              <p className="text-danger">{errors.address.message}</p>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              留言
            </label>
            <textarea
              id="message"
              className="form-control"
              cols="30"
              rows="10"
              {...register('message')}
            ></textarea>
          </div>
          <div className="text-end">
            <button type="submit" className="btn btn-danger">
              送出訂單
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Cart;
