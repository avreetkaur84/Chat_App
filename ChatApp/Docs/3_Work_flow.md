1. User will create an account
2. User will login account and as user will login the account his websocket connection will be created.
3. Each user will have different websocket connection which will be `active till x minutes after user leaves the app` to ease the load of re-establishing the websocket connection every minute.
4. Till the time websocket connection is on, user can send and receive the messages immediately.
5. Once user opens the app, user can see the chats with its contacts in the sidebar, where for each contact profile image, name, last message, with delivery status and time can be seen. User active status will be shown. 
6. Once user clicks on any contact, he can see the chat history in the sorted order and if user will scroll to the top, then `with the help of pagination messages will be loaded to save the load on db` and make the process faster.
7. User can send the message to the contact.
8. Simple text message can be sent easily and it will be stored in encrypted form in the db. `Should I really store the messages in the db or use local storage of user to store messages`. For storing the messages on user storage, IndexedDB can be used for web apps.
9. User can also send multi-media and heavy files. For this I need to study how I can send heavy files concurrently, like if 1000 of users are sending the media files simultaneously then how db will handle. I will use S3 or other cloud storage that will give me url and on this url I will upload the file. Now, this file uploading task should be done in backend asyncronously, so that user's normal actions like sending messages or exploring the app should not be affected. I also need to decide if I will apply any limit to the file size that can be uploaded and how much latency it will take and with which process I will upload the file. `At last`
10. `If a user is offline and his websocket connection is not established then how I will handle this case?` I will store the message in the db and sender will see the status of message as not  received by user and once user is active, according to the last_active time, I can send all the messages. But, for this kafka or redis can also be used, like all the messages that user has not received will be pushed in message queue and once user is active all messages will be sent using FIFO.
11. Then, I will use redis to cache the total unchecked message by user for each contact to save the query time. 
- What else I am missing?


------------------------------------------------------------------------------------

1. I am limiting to one device per user, so there will be no issue of syncing the data across multiple devices
2. Websocket additional features like user is typing


Pending to Learn
1. Multi-media file upload stratergy
2. Pagination and its types
3. Websocket working in depth, how connection and reconnection will be handled.
4. How to handle the active status of the user. Whether to use redis for this?
5. How to handle the messages that user receives when he is offline
6. Rate limiting with respect to the number of messages a user can send within a timeframe.

Material for Learning Reference:
1. [Websocket](https://vishalrana9915.medium.com/understanding-websockets-in-depth-6eb07ab298b3)


-----------------------------------------------------------------------------------------------


### 1. Authentication Flow

1. User logs in via API Gateway → Auth Service
2. Auth Service:

   * validates credentials
   * returns:

     * access token (short-lived)
     * refresh token (long-lived)

---

### 2. WebSocket Connection Establishment

1. User opens app

2. Client establishes WebSocket connection to WebSocket Server

3. Client sends access token during connection (or immediately after)

4. WebSocket Server:

   * verifies token
   * extracts userId
   * generates connectionId
   * stores in Redis:

```
userId → connectionId
```

---

### 3. Sending a Message

1. User A sends message via HTTP API (Message Service)

2. Message Service:

   * stores message in database (source of truth)
   * publishes event to Pub-Sub with:

     * senderId
     * receiverId
     * messageId
     * content

---

### 4. Real-Time Delivery

1. WebSocket Server is subscribed to Pub-Sub

2. It receives message event

3. It checks Redis:

```
receiverId → connectionId
```

4. If connection exists:

   * send message via WebSocket

5. If sending fails:

   * remove connectionId from Redis

6. If no connection:

   * user is considered offline
   * no action required (message already in DB)

---

### 5. Receiving Messages (Client Side)

1. Client receives message via WebSocket
2. Client:

   * displays message
   * optionally sends ACK (delivered/read)

---

### 6. Disconnection Handling

1. If WebSocket disconnects:

   * server removes connection from Redis (or TTL expires)

2. Client:

   * detects disconnect
   * retries connection with backoff

3. On reconnect:

   * sends access token again
   * new connectionId is created and stored

---

### 7. Missed Message Recovery

1. On reconnect, client sends:

```
lastReceivedMessageId
```

2. Server queries database:

```
messages where id > lastReceivedMessageId
```

3. Server sends missed messages to client

---

### 8. Token Expiry Handling

1. If access token expires:

   * client uses refresh token to get new access token

2. WebSocket reconnection uses new token

---

### 9. Redis (WebSocket Registry)

Purpose:

* store active connections
* enable message routing

Structure:

```
userId → connectionId
```

TTL:

* used to clean stale entries
* refreshed via heartbeat (optional)

---

### 10. Failure Handling

* If Pub-Sub delivery fails:

  * message still सुरक्षित in DB

* If WebSocket delivery fails:

  * fallback is DB fetch on reconnect

* If Redis has stale connection:

  * send fails → remove entry

---

### Final Summary

* Database = source of truth
* Pub-Sub = real-time event propagation
* WebSocket = delivery channel
* Redis = connection lookup

---