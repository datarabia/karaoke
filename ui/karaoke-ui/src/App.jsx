// ============================================
// CLIENT (App.jsx - React Component)
// ============================================
/*
Save this as a separate React component or in your main App.jsx
Make sure to install: npm install react react-dom axios bootstrap
Import Bootstrap CSS in your index.html or main file:
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
*/

import { useState, useEffect } from 'react';
import './App.css';
import * as reactRouterDom from 'react-router-dom';
import { Form, Modal, Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'react-toastify/dist/ReactToastify.css'; // Don't forget to import the CSS!
import AboutModal from './modals/AboutModal';
import Search from './Search';
import PlayList from './PlayList';
import Invite from './Invite';
import * as reactBootstrap from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap'; // For integrating Nav.Link with React Router
import { useGlobalState } from "./GlobalState";


function App() {
  const [showModal, setShowModal] = useState(false);
  const [globalState, updateGlobalState] = useGlobalState();


  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', globalState.theme ? 'dark' : 'light');
  }, [globalState.theme]); // Re-run effect when theme changes

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSwitchChange = (event) => {
    updateGlobalState('theme', event.target.checked);
  };

  return (
    <div>
      <Container>
        <Navbar expand={false} className="bg-body-tertiary" >

          <Navbar.Brand href="#home">Rick's Karaoke Song Search</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mr-auto">
              <Nav.Link onClick={(e) => setShowModal(true)}>About</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Navbar>

        <div className="mt-5">
          <reactRouterDom.BrowserRouter >
            <reactBootstrap.Tab.Container className="mb-3" id="my-tabs" defaultActiveKey="/" fill forceRender >
              <Nav variant="tabs" className="flex-grow-1 justify-content-evenly">
                <Nav.Item className="flex-grow-1">
                  <LinkContainer to="search">
                    <Nav.Link>Search</Nav.Link>
                  </LinkContainer>
                </Nav.Item>
                <Nav.Item className="flex-grow-1">
                  <LinkContainer to="list">
                    <Nav.Link disabled={!globalState.listId}>Play List</Nav.Link>
                  </LinkContainer>
                </Nav.Item>
              </Nav>

                <div className="col-lg-12">
                      <reactBootstrap.Tab.Content>
                        {/* Content will be rendered by React Router based on the URL */}
                      </reactBootstrap.Tab.Content>
                    </div>
            </reactBootstrap.Tab.Container>
            <reactRouterDom.Routes>
              <reactRouterDom.Route path="/search" element={<Search />} />
              <reactRouterDom.Route path="/list" element={<PlayList />} />
              <reactRouterDom.Route path="/invite" element={<Invite />} />
              <reactRouterDom.Route path="/" element={<Search />} />
            </reactRouterDom.Routes>
          </reactRouterDom.BrowserRouter>
        </div>
        <div className="row mt-5">
          <div className="col-md-6">
            <Form className="float-begin">
              <Form.Check // prettier-ignore
                type="switch"
                title="Dark Mode"
                id="custom-switch"
                checked={globalState.theme}
                onChange={handleSwitchChange}
                label="Dark Mode"
              />
           </Form>
          </div>
          <div className=""><span className="float-end">&copy; Online Bios 2025</span></div>
        </div>
        <AboutModal
          showModal={showModal}
          onClose={handleCloseModal}
        />
      </Container>
    </div>





  );
}

export default App;