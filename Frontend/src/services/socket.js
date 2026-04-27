import { Client } from "@stomp/stompjs";

let client = null;
let connected = false;

export const connectSocket = (token, onConnected) => {
  if (client && connected) {
    onConnected?.();
    return;
  }

  client = new Client({
    brokerURL: "ws://localhost:8080/ws",
    reconnectDelay: 5000,

    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },

    onConnect: () => {
      connected = true;
      console.log("Socket connected");
      onConnected?.();
    },

    onDisconnect: () => {
      connected = false;
    },

    onWebSocketClose: () => {
      connected = false;
    },

    onStompError: (frame) => {
      console.error(frame);
    }
  });

  client.activate();
};

export const subscribeToGroup = (groupId, callback) => {
  if (!client || !connected) return null;

  return client.subscribe(`/topic/group/${groupId}`, (msg) => {
    callback(JSON.parse(msg.body));
  });
};

export const sendSocketMessage = (payload) => {
  if (!client || !connected) {
    console.warn("Socket not ready");
    return false;
  }

  client.publish({
    destination: "/app/send",
    body: JSON.stringify(payload),
  });

  return true;
};

export const isSocketConnected = () => connected;