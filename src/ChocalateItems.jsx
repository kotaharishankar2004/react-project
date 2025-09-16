import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Chocalate.css";
import { addItemToCart } from "./Store";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Chocalateitems() {
  const dispatch = useDispatch();
  const chocolateItems = useSelector(
    (state) => state.products?.chocolateItems ?? []
  );

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Total pages
  const totalPages = Math.ceil(chocolateItems.length / itemsPerPage) || 1;

  // Current items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = chocolateItems.slice(indexOfFirstItem, indexOfLastItem);

  // Render items
  const ChocolateItemList = currentItems.map((item) => (
    <li key={item.id} className="chocolate-item">
      <div className="img-container">
        <img src={item.imageUrl} alt={item.name} />
      </div>
      <h3>{item.name}</h3>
      <strong>₹{item.price}</strong>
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
    </li>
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
      <h1 >
        Chocolate Items
      </h1>

      {chocolateItems.length === 0 ? (
        <h2 style={{ color: "red", textAlign: "center" }}>
          No Chocolate Items Found!
        </h2>
      ) : (
        <>
          <ul className="item">{ChocolateItemList}</ul>

          <div className="pagination-container">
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

export default Chocalateitems;
