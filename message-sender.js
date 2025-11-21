const { Client } = require('@stomp/stompjs');
const WebSocket = require('ws');

// Make STOMP work in Node.js
Object.assign(global, { WebSocket });

const client = new Client({
    webSocketFactory: () => new WebSocket('ws://dev.dlp.az/ws-chat'),
    reconnectDelay: 1000, // auto reconnect every 5s
    debug: (str) => console.log('🐛', str),
});

client.onConnect = (frame) => {
    console.log('✅ Connected:', frame.headers);

    // Optionally subscribe to see any server responses
    // client.subscribe('/topic/chat/258/7d2cc458-157a-48dc-bb0a-3a3850ddf80d', (message) => {
    //     console.log('📩 Received message:', message.body);
    // });

    // Send your read receipt
    client.publish({
        destination: '/app/messages/read-receipt',
        body: JSON.stringify({
            offerId: 258,
            lastReadMessageId: 194,
            viewerAccountId: '7d2cc458-157a-48dc-bb0a-3a3850ddf80d',
        }),
        headers: { 'content-type': 'application/json' },
    });

    // console.log('📤 Read receipt sent');
};

client.onStompError = (frame) => {
    console.error('❌ STOMP error:', frame.headers['message']);
    console.error('Details:', frame.body);
};

client.onWebSocketError = (err) => {
    console.error('❌ WebSocket error:', err.message);
};

client.onDisconnect = () => {
    console.log('🔌 Disconnected');
};

client.activate();
