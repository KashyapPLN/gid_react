import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';

const faqs = [
  {
    q: 'What is the customer care number?',
    a: 'You can reach us by e-mail or phone using the contact options on this page — we usually respond within a few hours.',
  },
  { q: 'Is there any order limit?', a: 'There is no order limit. Order as many sweets as you like!' },
  {
    q: 'How do I cancel my order?',
    a: 'You can cancel your order once it is confirmed by clicking the cancel order button in the current order section of the orders page.',
  },
  {
    q: 'How long does it take to get my refund?',
    a: 'It usually takes around 4–7 working days for your refund to be credited.',
  },
];

export default function HelpFaq() {
  return (
    <div className="page container narrow">
      <div className="help-hero">
        <SupportAgentRoundedIcon className="help-hero-icon" />
        <h1 className="page-title">How can we help?</h1>
        <p className="muted">Answers to common questions about orders, payments and refunds.</p>
      </div>

      <div className="surface-card faq-card">
        {faqs.map((f, i) => (
          <Accordion key={f.q} defaultExpanded={i === 0} className="faq-item">
            <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
              <span className="faq-q">{f.q}</span>
            </AccordionSummary>
            <AccordionDetails>
              <p className="faq-a">{f.a}</p>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>

      <h2 className="section-subtitle">Still need help?</h2>
      <div className="contact-grid">
        <a className="contact-card" href="http://www.gmail.com" target="_blank" rel="noopener noreferrer">
          <MailOutlineRoundedIcon />
          <div>
            <strong>E-mail us</strong>
            <span className="muted small">We reply within a few hours</span>
          </div>
        </a>
        <div className="contact-card">
          <CallOutlinedIcon />
          <div>
            <strong>Call us</strong>
            <span className="muted small">9am – 9pm, all days</span>
          </div>
        </div>
      </div>
    </div>
  );
}
