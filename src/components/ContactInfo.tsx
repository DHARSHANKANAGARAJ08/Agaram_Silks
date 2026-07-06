import React from 'react';
import { Phone, Mail, MessageSquare } from 'lucide-react';

const ContactInfo: React.FC = () => (
  <div className="flex flex-col space-y-2 text-cream/80 text-sm">
    <div className="flex items-center space-x-2">
      <Phone className="w-4 h-4 text-primary-accent" />
      <span>+91 9080205899</span>
    </div>
    <div className="flex items-center space-x-2">
      <Mail className="w-4 h-4 text-primary-accent" />
      <span>agaramsilksandsarees@gmail.com</span>
    </div>
    <div className="flex items-center space-x-2">
      <MessageSquare className="w-4 h-4 text-primary-accent" />
      <a href="https://chat.whatsapp.com/GtrtNWgt64IE6OHzO1eB58?s=cl&p=a&mlu=2" target="_blank" rel="noopener noreferrer" className="hover:text-primary-accent transition-colors">
        Join WhatsApp Group
      </a>
    </div>
  </div>
);

export default ContactInfo;
