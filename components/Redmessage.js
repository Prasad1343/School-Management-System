import React from 'react';
import WithColor from './WithColor';
import Message from './Message';

const Redmessage = WithColor(Message, "red");

export default Redmessage;