import React, { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
// Make sure to import the CSS file

const Sidebar = () => {
  const loggedUserType = sessionStorage.getItem("userType");
  const location = useLocation();
  const currentPage = location.pathname;

  const [expandedSections, setExpandedSections] = React.useState({
    user: false,
    manuscript: false,
  });

  useEffect(() => {
    setExpandedSections({
      user: ["/Users", "/Team"].includes(currentPage),
      manuscript: [
        "/Categories",
        "/Blog",
        "/Manuscripts",
        "/EicManuscripts",
        "/SeManuscripts",
        "/SeProManuscripts",
        "/AcceptedManuscripts",
        "/PreGalleyProof",
        "/ReadyGalleyProof",
        "/FinalGalleyProof",
        "/Publications",
        "/RejectedManuscripts",
        "/ReturnedManuscripts",
      ].includes(currentPage),
    });
  }, [currentPage]);

  const toggleSection = (section) => (event) => {
    event.preventDefault();
    setExpandedSections((prevState) => ({
      ...prevState,
      [section]: !prevState[section],
    }));
  };

  return (
    <aside className="app-navbar">
      <div className="sidebar-nav" style={{ overflowY: "auto" }}>
        <ul className="metismenu" id="sidebarNav">
          <li className="nav-static-title">Personal</li>
          <li className={currentPage === "/" ? "active" : ""}>
            <NavLink to="/">
              <i className="nav-icon ti ti-rocket"></i>
              <span className="nav-title">Dashboard</span>
            </NavLink>
          </li>
          {loggedUserType === "A" ? (
            <>
              <li
                className={`${
                  ["/Users", "/Team"].includes(currentPage) ? "active" : ""
                } ${expandedSections.user ? "expanded" : ""}`}
              >
                <a
                  className="has-arrow"
                  href="#!"
                  aria-expanded={expandedSections.user}
                  onClick={toggleSection("user")}
                >
                  <i className="nav-icon ti ti-user"></i>
                  <span className="nav-title">User Management</span>
                </a>
                {expandedSections.user && (
                  <ul>
                    <li className={currentPage === "/Users" ? "active" : ""}>
                      <NavLink to="/Users">All Users</NavLink>
                    </li>
                    <li className={currentPage === "/Team" ? "active" : ""}>
                      <NavLink to="/Team">Team</NavLink>
                    </li>
                  </ul>
                )}
              </li>
            </>
          ) : (
            <></>
          )}
          {loggedUserType == "A"  ? (
            <>
              <li
                className={`${
                  [
                    "/Categories",
                    "/Blog",
                    "/Manuscripts",
                    "/EicManuscripts",
                    "/SeManuscripts",
                    "/SeProManuscripts",
                    "/AcceptedManuscripts",
                    "/PreGalleyProof",
                    "/ReadyGalleyProof",
                    "/FinalGalleyProof",
                    "/Publications",
                    "/RejectedManuscripts",
                    "/ReturnedManuscripts",
                  ].includes(currentPage)
                    ? "active"
                    : ""
                } ${expandedSections.manuscript ? "expanded" : ""}`}
              >
                <a
                  className="has-arrow"
                  href="#!"
                  aria-expanded={expandedSections.manuscript}
                  onClick={toggleSection("manuscript")}
                >
                  <i className="nav-icon ti ti-book"></i>
                  <span className="nav-title">Blog Management</span>
                </a>
                {expandedSections.manuscript && (
                  <ul>
                    {loggedUserType === "A"  ? (
                      <>
                        <li
                          className={
                            currentPage === "/Categories" ? "active" : ""
                          }
                        >
                          <NavLink to="/Categories">Categories</NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "A"  ? (
                      <>
                        <li
                          className={
                            currentPage === "/Blog" ? "active" : ""
                          }
                        >
                          <NavLink to="/Blog">Blogs</NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/EicManuscripts" ? "active" : ""
                          }
                        >
                          <NavLink to="/EicManuscripts">EIC Manu.</NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/SeManuscripts" ? "active" : ""
                          }
                        >
                          <NavLink to="/SeManuscripts">
                            SE Assigned Manu.
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/SeProManuscripts" ? "active" : ""
                          }
                        >
                          <NavLink to="/SeProManuscripts">
                            SE Proceed Manu.
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/AcceptedManuscripts"
                              ? "active"
                              : ""
                          }
                        >
                          <NavLink to="/AcceptedManuscripts">
                            Accepted Manu.
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/PreGalleyProof" ? "active" : ""
                          }
                        >
                          <NavLink to="/PreGalleyProof">
                            Pre Galley Proof
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/ReadyGalleyProof" ? "active" : ""
                          }
                        >
                          <NavLink to="/ReadyGalleyProof">
                            Ready Galley Proof
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/FinalGalleyProof" ? "active" : ""
                          }
                        >
                          <NavLink to="/FinalGalleyProof">
                            Final Galley Proof
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/Publications" ? "active" : ""
                          }
                        >
                          <NavLink to="/Publications">Publications</NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/RejectedManuscripts"
                              ? "active"
                              : ""
                          }
                        >
                          <NavLink to="/RejectedManuscripts">
                            Rejected Manu.
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    {loggedUserType === "SA" ||
                    loggedUserType === "ME" ||
                    loggedUserType === "EO" ? (
                      <>
                        <li
                          className={
                            currentPage === "/ReturnedManuscripts"
                              ? "active"
                              : ""
                          }
                        >
                          <NavLink to="/ReturnedManuscripts">
                            Returned Manu.
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                  </ul>
                )}
              </li>
            </>
          ) : (
            <></>
          )}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
