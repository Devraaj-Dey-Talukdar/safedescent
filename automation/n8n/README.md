# n8n integration

Initial intended flow:

1. Receive a structured event from the backend using an n8n Webhook node.
2. Check the event severity and route the notification.
3. Generate or retrieve an approved voice announcement with ElevenLabs.
4. Notify the designated demo supervisor.
5. Return/log an acknowledgement for the prototype.

Store sanitized workflow exports in `workflows/`. Do not include credentials in exports.
