import React from 'react';
import Accordion from 'react-bootstrap/Accordion';

const AccordionItem = ({eventkey, title, children }) => (
  <Accordion.Item eventKey={eventkey}>
    <Accordion.Header>{title}</Accordion.Header>
    <Accordion.Body>
      {children}
    </Accordion.Body>
  </Accordion.Item>
);

export default AccordionItem;
