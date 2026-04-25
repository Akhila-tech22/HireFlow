import React from 'react'
import './Category.css'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";

const Category = () => {
  return (
    <div className="category">
      <div className="category-body">
        <h1>Search by Category</h1>
        <h4>Search your career opportunity with our category</h4>
{/* <span className="all-category">
  All Categories <span className="arrow">→</span>
</span> */}

        <div className="category-list">
            <div className="category-div">
             <div className="div-body">
               <div className="category-img">
                <i class="fa fa-pie-chart" aria-hidden="true"></i>
              </div>
              <h2>Business Development</h2>
             <small>1 open position</small>
             </div>
            </div>

            <div className="category-div">
             <div className="div-body">
               <div className="category-img">
                <i class="fa fa-cubes"></i>
              </div>
              <h2>Construction</h2>
              <small>1 open position</small>
             </div>
            </div>

            <div className="category-div">
             <div className="div-body">
               <div className="category-img">
                <i class="fa fa-comments"></i>
              </div>
              <h2>Customer Service</h2>
              <small>1 open position</small>
             </div>
            </div>

            <div className="category-div">
             <div className="div-body">
               <div className="category-img">
                <i class="fa fa-line-chart"></i>
              </div>
              <h2>Finance</h2>
             <small>1 open position</small>
             </div>
            </div>

              <div className="category-div">
             <div className="div-body">
               <div className="category-img">
               <i class="fa-solid fa-heart-pulse"></i>
              </div>
              <h2>Health Care</h2>
             <small>1 open position</small>
             </div>
            </div>

            
              <div className="category-div">
             <div className="div-body">
               <div className="category-img">
               <i class="fa-solid fa-heart-pulse"></i>
              </div>
              <h2>Health Care</h2>
             <small>1 open position</small>
             </div>
            </div>

               <div className="category-div">
             <div className="div-body">
               <div className="category-img">
               <i class="fa-solid fa-heart-pulse"></i>
              </div>
              <h2>Health Care</h2>
             <small>1 open position</small>
             </div>
            </div>


        </div>
      </div>
      
    </div>
  )
}

export default Category