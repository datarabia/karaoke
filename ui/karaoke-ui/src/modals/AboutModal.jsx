// ChildComponent.jsx
import React from 'react';
import { Form, Modal, Button } from 'react-bootstrap';

function AboutModal(props) {
  
  const handleClick = () => {
    // Call the function passed from the parent, passing data back
    props.onClose();
  };

  return (
    <div>
       <Modal show={props.showModal}>
        <Modal.Header>
          <Modal.Title>About</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Karoke in the Philippines is fun, but finding your
            song and getting it played is often tedious.  Most bars have a single, dog-earred notebook with small fonts that must be
            passed between multiple patrons, usually in a dimly-lit environment.</p>

          <p>Once you do find your song, you then have to write down the number on a strip of paper the size
            of your fingernail and walk it to the bar owner who will hopefully enter the data correctly in the system.</p>

          <p>I wrote this app to make the process easier.  Simply select your karoke system and search type (song or artist)
            then start typing.  Click on the track number in the results and it is copied to your clipboard for you to message your karoke manager!

            If your karoake system is not in the list send me a pointer to its songlist at <a href="mailto:rsmith@datarabia.com">rsmith@datarabia.com</a></p>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClick}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      </div>
  );
}

export default AboutModal;