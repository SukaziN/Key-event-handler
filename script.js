function logInput() {
  let key = event.key;
  //console.log("Let me take this Balenciaga mask off"); //logged when a key is pressed
  console.log(key); //logs the identity/value of the key pressed into the target input box
}
function displayInput() {
  let keyPressed = event.key;
  console.log(keyPressed);
  document.getElementById("output").innerText = keyPressed; //this function runs when the key is released
}
//Maybe make a mini microsoft Word app with this as your next personal project
//also use this to check input fields for type. eg. if the input requires a number, restrict the entry of NAN inputs, you'll need a forEach loop to check each input
function reportPaste() {
  console.log("You cannot paste in this field"); //turns out a paste event handler can coexist with another event handler on the same element without returning an error or the need to make one into an event listener.
}
