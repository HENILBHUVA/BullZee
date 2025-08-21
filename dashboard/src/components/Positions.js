import React, {useState, useEffect} from "react";
// import { positions } from "../data/data";
import axios from "axios";
import { LineChart } from "./LineChart";

const Positions = () => {

  const [allPositions, setAllPositions] = useState([])
  useEffect(()=>{
    axios.get('http://localhost:3003/allPositions').then((res)=>{
      console.log(res.data);
      setAllPositions(res.data);
    })
  }, []);

  // const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
  
  const labels = allPositions.map((stock) => stock.name);
  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allPositions.map((stock) => stock.price),
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
    ],
  };
  // export const data = {
  //   labels,
  //   datasets: [
  //     {
  //       label: 'Dataset 1',
  //       data: labels.map(() => faker.datatype.number({ min: -1000, max: 1000 })),
  //       borderColor: 'rgb(255, 99, 132)',
  //       backgroundColor: 'rgba(255, 99, 132, 0.5)',
  //     },
  //     {
  //       label: 'Dataset 2',
  //       data: labels.map(() => faker.datatype.number({ min: -1000, max: 1000 })),
        // borderColor: 'rgb(53, 162, 235)',
        // backgroundColor: 'rgba(53, 162, 235, 0.5)',
  //     },
  //   ],
  // };

  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

           {/* dynamic data */}
           {allPositions.map((stocks, index) => {
            const curValue = stocks.price * stocks.qty;
            const isProfit = curValue - stocks.avg * stocks.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stocks.isloss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stocks.product}</td>
                <td>{stocks.name}</td>
                <td>{stocks.qty}</td>
                <td>{stocks.avg.toFixed(2)}</td>
                <td>{stocks.price.toFixed(2)}</td>
                <td className={profClass}>{stocks.net}</td>
                <td className={dayClass}>{stocks.day}</td>
              </tr>
            );
          })}
        </table>
      </div>
      <LineChart data={data}/>
    </>
  );
};

export default Positions;
