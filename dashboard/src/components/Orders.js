import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3003/allOrders').then((res) => {
      console.log(res.data);
      setAllOrders(res.data);
    });
  }, []);

  const labels = allOrders.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Qty",
        data: allOrders.map((stock) => stock.qty),
        backgroundColor: 'rgba(204, 255, 144, 0.5)'  /* Light Yellow-Green */

      },
    ],
  };

  return (
    <div className="orders">
      <h3 className="title">Orders ({allOrders.length})</h3>

      {allOrders.length === 0 ? (
        <p>You haven't placed any orders today</p>
      ) : (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {allOrders.map((order, index) => (
                <tr key={index}>
                  <td>{order.name}</td>
                  <td>{order.qty}</td>
                  <td>{order.price.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <VerticalGraph data={data}></VerticalGraph>
        </div>
        
      )}
    </div>
  );
};

export default Orders;
