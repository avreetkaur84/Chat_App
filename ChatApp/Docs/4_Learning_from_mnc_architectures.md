### WhatsApp
1. Important technology that WhatsApp uses on the frontend is an SQLite database. SQLite is a stand-alone, self-contained, relational database that is meant to be embedded into applications — which means it lives on your device. WhatsApp uses it to store conversations. Since it would be a waste of resources to download all the messages from the cloud every time you open the app, WhatsApp chooses to store the messages locally. In fact, WhatsApp only stores messages until they are received at which point they get removed.
2. The XMPP on the client opens an SSL socket to the WhatsApp servers. All the sent messages are queued on the servers until the client opens or reconnects to this socket to retrieve the messages. Once a message is successfully retrieved by the client, a success status is sent back to the WhatsApp server. The server then forwards this status to the original sender; letting them know that the message was received by adding the “checkmark” icon next to the successfully sent message.
3. WhatsApp’s encryption technology is called Signal Encryption Protocol, which was developed by Open System Whispers to be a modern, open-source, strong encryption protocol for asynchronous messaging systems.


## Websocket Session

1. The backend is aware of the client’s connection ID to find the right client to send data to. But if the connection temporarily fails, the client reconnects with a new connection ID. If the backend does not have a mechanism to associate a new connection ID with the same client, the interaction context is lost and the user must start over again. 
2. When the user connects to the WebSocket API, the client generates a user ID and saves it in the browser’s session storage. The user ID is a random string. When the client opens a WebSocket connection, the frontend sends the user ID inside the Sec-WebSocket-Protocol header, which is standard for WebSocket APIs.
3. The backend receives the connection request with the user ID and connection ID. The WebSocket API generates the connection ID automatically.
4. Implementing pub-sub architecture. Websocket server will be soleley responsible for keeping the connection and messages will be sent to correct client with the help of pub-sub.
5. `Keep-alive mechanisms`: Implement pings or heartbeat messages to detect and prevent connection drops. WebSocket doesn’t natively handle reconnections, so you’ll need a method to take care of re-establishing connections once you’ve detected a problem
6. Implement backpressure: Not every component of your system will have the same resources or process data at the same speed. For instance, if you have a high-frequency sensor system that sends thousands of readings per second, the microservice to process that data might have capacity to run at a lower pace. Without backpressure management, the processing service would get overwhelmed, potentially dropping data. By implementing techniques like throttling or buffering, you can regulate the data flow, ensuring the downstream components receive information at a rate they can handle without compromising the system's stability.


- We created the connection and then session will be created. If a user disconnects, the session will be on the browser and user can be connected again with the help of session without trying to re-establish the connection. During the time user was not connected and he receives the messages, then it will be handled according to same technique as that when user is offline.
- If I am using pub-sub model for sending messages, then offline problem can be solved, as till the user is inactive all the messages for the user will be in pub-sub.
- Message queue can be also used, it will faster as message queue will be in redis and as user will come online, instantly all teh messages will be delivered without quering the database.


- Optimization: Use Redis (NOT queue) for unread
- Redis: user_123_unread_messages → [msg1, msg2, msg3]
- Flow when message arrives:
    - push to Redis list
    - If user online → also send via WebSocket
    - If offline → stays in Redis
- When user reconnects:
    - Read from Redis (fast)
    - Then sync with DB

---

1. User A sends message
2. Message Service:
     - saves to DB
     - publishes event to PubSub

3. WebSocket Service (subscriber) receives event

4. WebSocket Service checks Redis:
     userId → connectionId ?

     YES → send via WebSocket
     NO  → user offline → do nothing


--------

1. User account will be created and we will have access and refresh tokens for saving user from logging in again
2. Now, problem is as user logins into his account, his websocket connection will be made, but if this is the case then we can't keep our session expiry to 1 month. We have to limit it to 5 minutes. If I do this, then my session will expire in 5 minutes and user will have to relogin after minutes if user leaves the session or websocket connection breaks for more than 5 minutes. But, this approach doesn't seen right.


| Concept      | Meaning                                |
| ------------ | -------------------------------------- |
| connectionId | temporary pointer to live socket       |
| registry     | map of user → active connections       |
| TTL          | garbage collector for dead connections |
| WebSocket    | actual live pipe (not stored in Redis) |
