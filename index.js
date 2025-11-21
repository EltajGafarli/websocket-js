const { Client } = require('@stomp/stompjs');
const WebSocket = require('ws');

// const socketUrl = 'ws://dev.dlp.az/api/booking-offer-chat/ws-chat';
// const socketUrl = 'ws://10.3.3.5:8092/ws-chat';
// const socketUrl = 'ws://salam-az.xyz/ws-chat';
// const socketUrl = 'wss://dev.dlp.az/ws-chat';
// const socketUrl = 'ws://localhost:8090/ws-chat';
const socketUrl = 'ws://localhost:8090/ws-chat';

const TOKEN = 'eyJhbGciOiJSUzUxMiJ9.eyJzdWIiOiI3MzhiMTc3ZS1iNTFkLTRlZWEtYTQ0My04Mzc3NDg2YzFlNDkiLCJ1c2VyVHlwZSI6IlBIT05FX05VTUJFUiIsImlzcyI6Imh0dHBzOi8vYXV0aC5kbHAuYXoiLCJpYXQiOjE3NjM1NTExMjUsImV4cCI6MTc2MzU1MjkyNSwianRpIjoiMjE4YWEwNmQtYmI0NS00OWQ5LThkOGItMzgyNDNkNzk4NmQ0In0.RKChw-CknJEqz7sQ_ASdlOsOV2A-SG9manpFEzfyNcaA66bPA3zbTvyMrKLCrNY7NfRrofgJjs0vn66m_9mTlitoWDUB0K70YtN_NK5Ya3cUENVcq1BmH0vKS3gC_3dU-MOW1ffMwvW1qUw3_RiHadFCvA_P6Nde4r2lJK4P6sci_NR3rSb5ZcpPD4Hs7vCrKy05YgVYOqqtgqCx2DVvpUQzAYDiZuw1-y69gRQP2pz3d1aS9sxGQxA-Q_bHv8MEDb80hzstj7C1jyaqR0r9C4hqOx11Z8omShJMnfX0jmaWFhsSo7OtxJCtLi6mNc9_1on9eZITJzfbi8-S3MPaKdjN6aZId7-DOqSWqowe4taXCslV8CqFl6PBrSykpWJdpksj_T4G-fizxshLqzIWNwDwOAkgpLMSwINZetf_jtQbkYyyLrKmkMCvhsYrPx_s0rp-wFKwrj3xbZ5RQJ_d9gUyKSQKRteNHaIAFxtetZJjGRC_FJxlqkMUpErgv1byMNaXBK6e9aFtRFFQxFSy1bVcrydF1ixHKAu_ksI7KgQeDJ92t_BYMt0IoQySR-Q-6K8hQ8xnQPy_EYqurhxD5lPejFyzMBjZu4_f8sveTu0Vjp0mcHR0Nogsx-UOPoLI-6l_NIv2IPGUmIwucOP2cXfI7p2qQbzp9eALqqDQX7s';

function createClient(accountId) {
    const client = new Client({
        reconnectDelay: 5000,
        webSocketFactory: () => new WebSocket(socketUrl),
        connectHeaders: {
            Cookie: `access_token=${TOKEN}`
        },
        debug: (msg) => console.log(`Salam: [${accountId}] ${msg}`)
    })

    client.onConnect = () => {
        console.log(`[${accountId}] ✅ Connected`);
        //
        // client.publish({
        //     destination: '/queue/presence-online',
        //     body: accountId, // plain string
        //     headers: { 'content-type': 'text/plain' }
        // });
        // // Subscribe to status updates
        // client.subscribe('/topic/status', (msg) => {
        //     console.log(`[${accountId}] STATUS: ${msg.body}`);
        // });

        client.subscribe(`/topic/chat/264/12740335-d38d-4e7a-8f74-7a738ddd518d`, (msg) => {
            const message = JSON.parse(msg.body);
            console.log(`New message for offer:`, message);
        });
    };


    client.activate();
}

// simulate multiple users
['user7', 'user8', '5'].forEach(createClient);
// ['user7'].forEach(createClient);
