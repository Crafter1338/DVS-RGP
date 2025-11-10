import {
	WebSocketGateway,
	WebSocketServer,
	OnGatewayInit,
	OnGatewayConnection,
	OnGatewayDisconnect,
	SubscribeMessage,
	MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
	cors: { origin: '*' }, // adjust in production
	namespace: '/', // default namespace
})
export class SocketGateway
	implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
	@WebSocketServer() public readonly server: Server;

	async afterInit(server: Server) {
		console.log('[WebSocket] Gateway initialized');
	}

	handleConnection(client: Socket) {
		console.log('[WebSocket] Client connected:', client.id);
	}

	handleDisconnect(client: Socket) {
		console.log('[WebSocket] Client disconnected:', client.id);
	}

	// ------------------------------
	// Event Handlers
	// ------------------------------
	@SubscribeMessage('message')
	handleMessage(@MessageBody() payload: any, client: Socket) {
		console.log('[WebSocket] Received message:', payload);
		this.broadcast('message', payload);
	}

	// ------------------------------
	// Room Helpers
	// ------------------------------
	joinRoom(clientId: string, room: string) {
		const client = this.server.sockets.sockets.get(clientId);
		if (client) client.join(room);
	}

	leaveRoom(clientId: string, room: string) {
		const client = this.server.sockets.sockets.get(clientId);
		if (client) client.leave(room);
	}

	joinRooms(clientId: string, rooms: string[]) {
		const client = this.server.sockets.sockets.get(clientId);
		if (client) {
			rooms.forEach((room) => client.join(room));
		}
	}

	leaveRooms(clientId: string, rooms: string[]) {
		const client = this.server.sockets.sockets.get(clientId);
		if (client) {
			rooms.forEach((room) => client.leave(room));
		}
	}

	emitToRoom(room: string, event: string, payload: any) {
		this.server.to(room).emit(event, payload);
	}

	emitToRooms(rooms: string[], event: string, payload: any) {
		const sentClientIds = new Set<string>();

		rooms.forEach((room) => {
			const clients = this.server.sockets.adapter.rooms.get(room);
			if (!clients) return;

			clients.forEach((clientId) => {
				if (!sentClientIds.has(clientId)) {
					const client = this.server.sockets.sockets.get(clientId);
					if (client) {
						client.emit(event, payload);
						sentClientIds.add(clientId);
					}
				}
			});
		});
	}

	// ------------------------------
	// Broadcast Helpers
	// ------------------------------
	broadcast(event: string, payload: any) {
		this.server.emit(event, payload);
	}

	broadcastExcept(clientId: string, event: string, payload: any) {
		const client = this.server.sockets.sockets.get(clientId);
		if (client) client.broadcast.emit(event, payload);
	}

	broadcastToClients(clientIds: string[], event: string, payload: any) {
		clientIds.forEach((id) => {
			const client = this.server.sockets.sockets.get(id);
			if (client) client.emit(event, payload);
		});
	}

	// ------------------------------
	// Client / Room Query Helpers
	// ------------------------------
	getClientsInRoom(room: string): string[] {
		const clients = this.server.sockets.adapter.rooms.get(room);
		return clients ? Array.from(clients) : [];
	}

	isClientInRoom(clientId: string, room: string): boolean {
		const clients = this.server.sockets.adapter.rooms.get(room);
		return clients ? clients.has(clientId) : false;
	}

	// ------------------------------
	// Notification Helper
	// ------------------------------
	notify(
		event: string,
		payload: any,
		room?: string,
		excludeClientId?: string,
	) {
		if (room) {
			this.emitToRoom(room, event, payload);
		} else if (excludeClientId) {
			this.broadcastExcept(excludeClientId, event, payload);
		} else {
			this.broadcast(event, payload);
		}
	}
}
