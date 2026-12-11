// ChildComponent.jsx
import { Modal, Button } from 'react-bootstrap';
import QRCode from "react-qr-code";
import { ToastContainer, toast } from 'react-toastify';
import { useGlobalState } from "../GlobalState";
import { generateURL } from '../utils/generateUrl';

function QRModal(props) {
  const [globalState, updateGlobalState] = useGlobalState();
  

  const handleClick = () => {
    // Call the function passed from the parent, passing data back
    props.onClose();
  };
    
  const copyToClipboard = async () => {
    try {
      navigator.clipboard.writeText(generateURL() + '/invite?playlist=' + globalState.listId);
      toast('Link copied');
    } catch (err) {

    }
  }

  return (
    <div>
      <Modal show={props.showModal}>
        <Modal.Header>
          <Modal.Title>{props.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div style={{ background: 'white', padding: '16px' }}>
            <div style={{ height: "auto", margin: "0 auto", maxWidth: 200, width: "100%" }}>
              <QRCode
                size={256}
                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                value={props.url}
                viewBox={`0 0 256 256`}
              />
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>

          <div className="d-grid gap-2 width-100">
          <Button className="btn btn-primary align-left" onClick={() => copyToClipboard()}>Copy Link {generateURL()}</Button>
          </div>
          <Button variant="secondary" onClick={handleClick}>
            Close
          </Button>

        </Modal.Footer>
      </Modal>

    </div>
  );
}

export default QRModal;