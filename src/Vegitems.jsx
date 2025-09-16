import React, { useState } from "react";
import "./veg.css";
import { useDispatch, useSelector } from "react-redux";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import { addItemToCart } from "./Store";

function Veg() {
  const vegItems = useSelector((state) => state.products?.vegItems ?? []);
  const dispatch = useDispatch();

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(vegItems.length / itemsPerPage) || 1;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = vegItems.slice(indexOfFirstItem, indexOfLastItem);

  // Render items
  const vegListItems = currentItems.map((product) => (
    <div key={product.id} className="veg-card">
      <div className="img-container">
        <img src={product.imageurl} alt={product.name} />
      </div>
      <h3>{product.name}</h3>
      <strong className="price">₹{product.price}</strong>
      <p>{product.description}</p>
      <p style={{ color: product.isAvailable ? "green" : "red" }}>
        {product.isAvailable ? "Available" : "Not Available"}
      </p>
      <button
        type="button"
        onClick={() => {
          dispatch(
            addItemToCart({
              ...product,
              imageUrl: product.imageurl,
            })
          );
          toast.success(`✔ ${product.name} added to cart!`);
        }}
      >
        Add To Cart
      </button>
    </div>
  ));

  // Pagination buttons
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
      <h1 >Veg Items</h1>

      {vegItems.length === 0 ? (
        <h2 className="empty-message">No Veg Items Found!</h2>
      ) : (
        <>
          <div className="veg-container">{vegListItems}</div>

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

export default Veg;
