import { useState } from "react";

import Footer from "../../comp/Footer";
import Header from "../../comp/Header";
import Sidebar from "../../comp/Sidebar";
import TeamMemberForm from "./comp/TeamMemberForm";
import TeamMembersTable from "./comp/TeamMembersTable ";

const Team = () => {
  const [refresh, setRefresh] = useState(false);

  const handleAdd = () => {
    setRefresh(!refresh); // Toggle the refresh state to re-trigger useEffect in TeamMembersTable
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
                        <h1>Team</h1>
                      </div>
                      <div className="ml-auto d-flex align-items-center">
                        <nav>
                          <ol className="breadcrumb p-0 m-b-0">
                            <li className="breadcrumb-item">
                              <a href="index.html">
                                <i className="ti ti-home"></i>
                              </a>
                            </li>
                            <li className="breadcrumb-item">User Management</li>
                            <li
                              className="breadcrumb-item active text-primary"
                              aria-current="page"
                            >
                              Team
                            </li>
                          </ol>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <TeamMemberForm onAdd={handleAdd} />
                    <TeamMembersTable refresh={refresh} />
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

export default Team;
