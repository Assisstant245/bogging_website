import React, { useState } from "react";
import Header from "../../comp/Header";
import Sidebar from "../../comp/Sidebar";
import Footer from "../../comp/Footer";
import CategoryForm from "./comp/CategoryForm";
import CategoriesTable from "./comp/CategoriesTable";

const Categories = () => {
  const [refresh, setRefresh] = useState(false);

  const handleAdd = () => {
    setRefresh(!refresh);
  };

  return (
    <>
      <div className="app">
        <div className="app-wrap">
          <Header />
          <div className="app-container">
            <Sidebar />
            <div className="app-main" id="main">
              <div className="container-fluid">
                <div className="row">
                  <div className="col-md-12 m-b-30">
                    <div className="d-block d-sm-flex flex-nowrap align-items-center">
                      <div className="page-title mb-2 mb-sm-0">
                        <h1>Categories</h1>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <CategoryForm onAdd={handleAdd} />
                    <CategoriesTable refresh={refresh} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Categories;
