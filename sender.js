const { Client } = require('@stomp/stompjs');
const WebSocket = require('ws');

const client = new Client({
    webSocketFactory: () => new WebSocket('ws://localhost:8090/ws-chat'),
    reconnectDelay: 5000
});

client.onConnect = () => {
    console.log('✅ Connected');

    client.publish({
        destination: '/app/messages/read-receipt',
        body: JSON.stringify({ offerId: 100, lastReadMessageId: 61, viewerAccountId: '5' }),
        headers: { 'content-type': 'application/json' }
    });
};

client.activate();
