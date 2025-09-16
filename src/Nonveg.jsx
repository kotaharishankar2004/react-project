import React, { useState } from "react";
import "./Nonveg.css";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { addItemToCart } from "./Store";

function Nonvegitems() {
  const dispatch = useDispatch();
  const nonvegItems = useSelector(
    (state) => state.products?.nonVegItems ?? []
  );

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(nonvegItems.length / itemsPerPage) || 1;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = nonvegItems.slice(indexOfFirstItem, indexOfLastItem);

  const NonvegItemList = currentItems.map((item) => (
    <div key={item.id} className="nonveg-card">
      <div className="img-container">
        <img src={item.Imageurl} alt={item.name} />
      </div>
      <h3>{item.name}</h3>
      <strong className="price">₹{item.price}</strong>
      <p>{item.description}</p>
      <p style={{ color: item.isAvailable ? "green" : "red" }}>
        {item.isAvailable ? "Available" : "Not Available"}
      </p>
      <button
        type="button"
        onClick={() => {
          dispatch(addItemToCart(item));
          toast.success(`✔ ${item.name} added to cart!`);
        }}
      >
        Add To Cart
      </button>
    </div>
  ));

  const paginationButtons = Array.from({ length: totalPages }, (_, index) => (
    <button
      key={index + 1}
      onClick={() => setCurrentPage(index + 1)}
      className={`pagination-button ${
        currentPage === index + 1 ? "active" : ""
      }`}
    >
      {index + 1}
    </button>
  ));

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} />
      <h1 >Non-Veg Items</h1>

      {nonvegItems.length === 0 ? (
        <h2 className="empty-message">No Non-Veg Items Found!</h2>
      ) : (
        <>
          <div className="nonveg-container">{NonvegItemList}</div>

          <div className="pagination-controls">
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="previous-button"
            >
              Prev
            </button>

            <div>{paginationButtons}</div>

            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
              className="next-button"
            >
              Next
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default Nonvegitems;
