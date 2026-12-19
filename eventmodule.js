import { EventEmitter } from 'node:events';

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('waterfull', () => {
  console.log('please trun off the motor');
  setTimeout (() => {
    console.log("please trun off the motor! its a genral remonder");
  }, 3000);
});
 myEmitter.emit('waterfull');
