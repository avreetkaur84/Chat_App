import SockJS from "sockjs-client";
import Stomp from "stompjs";

let stompClient = null;

export const connectSocket = (onMessageReceived) => {
  const socket = new SockJS("http://localhost:8080/ws");

  stompClient = Stomp.over(socket);

  stompClient.connect({}, () => {
    console.log("WebSocket Connected");

    stompClient.subscribe("/topic/messages", (msg) => {
      onMessageReceived(JSON.parse(msg.body));
    });
  });
};

export const sendMessageWS = (message) => {
  if (stompClient && stompClient.connected) {
    stompClient.send("/app/sendMessage", {}, JSON.stringify(message));
  }
};