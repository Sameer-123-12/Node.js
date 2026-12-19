const EventEmitter = require ('events');
const event = new EventEmitter();

event.on('greet' , () => {
   console.log('evet emitter');
})
event.emit('greet');
console.log(process.pid);
console.log(process.platform);
console.log(process.version);