1. Which data to store in database
    - User data
    - Chat Messages -> heavy text and large in size
    - Message attachment 
        - Main media store on cloud (blob)
        - Metadata stored in db
    - Message reactions table
    - Chat Groups Data
    - Chat Groups Members Data
2. Main heavy data is chat messages 
3. Others tables except chat messages should go with relational database as they require cross tables query, so joins would be faster in SQL.
4. Now, for chat_message, it also requires query search that too heavy on group_id to get all the messages of that group. So, we would need to retreive the messages in sorted order and all the message should not be sent at same time but instead pagination should be applied to ease the load.
5. We also need to think, if we will store all the messages till date or will delete after certain time. If delete, then we need to have TTL for each message.
6. So, which database to use for chat messages table
7. I am trying to make this system to handle many concurrent users, and I will also introduce redis, pub-sub, kafka, message queue like according to need. I am making this project for my resume by focusing on system design.


----------------------------------------------------
1. At first I should start simple with postgres as it can handle easily complex joins and data retreival.
2. PostgreSQL starts struggling when write throughput becomes extremely high(thousands of millions) and when horizontal scaling is required. In this case, we have to switch to Dynamo DB for chat messages.
3. We can migrate the data later on from postgres to DynamoDB
4. So, for now I will go with postgres for all tables.