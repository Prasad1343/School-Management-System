import React from 'react';
import WithColor from './WithColor';
import Message from './Message';

const Bluemessage = WithColor(Message, "Blue");

export default Bluemessage;