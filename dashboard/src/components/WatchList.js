import React, { useState, useContext } from "react";

import axios from 'axios';
import GeneralContext from "./GeneralContext";
import { Tooltip, Grow } from "@mui/material";
import {BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, MoreHoriz} from '@mui/icons-material'

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";
const labels = watchlist.map((subArray) => subArray["name"]);
const WatchList = () => {

const data ={
  labels,
  datasets:[
    {
      label: 'Price',
      data: watchlist.map((stock)=>stock.price),
      backgroundColor: [
        'rgba(255, 99, 71, 0.4)',   // Tomato Red
        'rgba(0, 204, 255, 0.5)',   // Cyan
        'rgba(128, 110, 128, 0.5)',   // Purple
        'rgba(255, 69, 0, 0.6)',    // Red-Orange
        'rgba(255, 165, 0, 0.5)',   // Orange
        'rgba(34, 193, 195, 0.5)',  // Gradient Teal
        'rgba(75, 0, 130, 0.5)',    // Indigo
        'rgba(34, 139, 34, 0.5)',   // Forest Green
        'rgba(255, 20, 147, 0.5)',  // Deep Pink
    ],
    borderColor: [
        'rgba(255, 99, 71, 1)',     // Tomato Red
        'rgba(0, 204, 255, 1)',     // Cyan
        'rgba(128, 110, 128, 1)',     // Purple
        'rgba(255, 69, 0, 1)',      // Red-Orange
        'rgba(255, 165, 0, 1)',     // Orange
        'rgba(34, 193, 195, 1)',    // Gradient Teal
        'rgba(75, 0, 130, 1)',      // Indigo
        'rgba(34, 139, 34, 1)',     // Forest Green
        'rgba(255, 20, 147, 1)',    // Deep Pink
    ],
      borderWidth: 1,
    },
  ]
}

// export const data = {
//   labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
//   datasets: [
    // {
    //   label: '# of Votes',
    //   data: [12, 19, 3, 5, 2, 3],
    //   backgroundColor: [
    //     'rgba(255, 99, 132, 0.2)',
    //     'rgba(54, 162, 235, 0.2)',
    //     'rgba(255, 206, 86, 0.2)',
    //     'rgba(75, 192, 192, 0.2)',
    //     'rgba(153, 102, 255, 0.2)',
    //     'rgba(255, 159, 64, 0.2)',
    //   ],
    //   borderColor: [
    //     'rgba(255, 99, 132, 1)',
    //     'rgba(54, 162, 235, 1)',
    //     'rgba(255, 206, 86, 1)',
    //     'rgba(75, 192, 192, 1)',
    //     'rgba(153, 102, 255, 1)',
    //     'rgba(255, 159, 64, 1)',
    //   ],
    //   borderWidth: 1,
    // },
//   ],
// };

  
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {watchlist.length} / 50</span>
      </div>
      
      <ul className="list">
        {watchlist.map((stock, index) => {
          return(
          <WatchListItem stock={stock} key={index} />)
        })}
      </ul>
      <DoughnutChart data = {data}/>
    </div>
  );
};

export default WatchList;


const WatchListItem =({stock})=>{
  const [showWatchListActions, setShowWatchListActions] = useState(false);

  const handleMouseEnter= (e)=>{
    setShowWatchListActions(true);
  }
  const handleMouseLeave= (e)=>{
    setShowWatchListActions(false);
  }

  return(
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} >
      <div className="item">
        < p className={stock.isDown ? "down" :"up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent" style={{marginRight:"20px"}}>{stock.percent}</span>
          {stock.isDown?(
            <KeyboardArrowDown className="down"/>
          ): ( <KeyboardArrowUp className="up"/> )}
           <span className="price" style={{marginLeft:"20px"}}>{stock.price}</span>
        </div>
      </div>
          {showWatchListActions && <WatchListActions uid = {stock.name}/>}
    </li>
  )
}


const WatchListActions = ({uid})=>{
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };
  return(
    <span className="actions">
      <span>
        <Tooltip title='Buy (B)' placement="top" arrow TransitionComponent={Grow} onClick={handleBuyClick}>
          <button className="buy">Buy</button>
        </Tooltip>
        <Tooltip title='Sell (s)' placement="top" arrow TransitionComponent={Grow}>
          <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip title='Analytics (A)' placement="top" arrow TransitionComponent={Grow}>
          <button className="action"><BarChartOutlined className="icon"/></button>
        </Tooltip>
        <Tooltip title='More' placement="top" arrow TransitionComponent={Grow}>
          <button className="action"><MoreHoriz/></button>
        </Tooltip>
      </span>
    </span>
  )

}