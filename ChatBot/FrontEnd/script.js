const socket=io()


const userName=prompt('Please give your user name')

socket.on('receiveMessage',(message,sender)=>{
  displayMessage(message,sender)
})
document.getElementById('send-btn').addEventListener('click', function() {
    const userInput = document.getElementById('user-input').value;
    if (userInput.trim() === "") return;
    
    displayMessage(userInput,userName);
    document.getElementById('user-input').value = "";
  
    socket.emit('sendMessage',userInput,userName)
   
  });
  
  document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      document.getElementById('send-btn').click();
    }
  });
  
  function displayMessage(message,sender) {
    
    const messageBox = document.createElement('div');
    
    messageBox.classList.add('message', sender === userName ? 'user-message' : 'bot-message');
    
    const speaker=sender===userName?'You':sender

    messageBox.textContent = `${speaker}: `+message;
    
    document.getElementById('chat-box').appendChild(messageBox);
    document.getElementById('chat-box').scrollTop = document.getElementById('chat-box').scrollHeight;
  }
