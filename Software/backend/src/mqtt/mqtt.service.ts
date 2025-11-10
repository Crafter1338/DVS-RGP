import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import { MqttClient } from 'mqtt';

@Injectable()
export class MqttService implements OnModuleDestroy {
	private topicCallbacks = new Map<
		string,
		((message: any, topic: string) => void)[]
	>();
	private messageHandlerRegistered = false;

	constructor(@Inject('MQTT_CLIENT') public readonly mqtt: MqttClient) {
		this.mqtt.on('connect', () => console.log('[MQTT] Connected'));
		this.mqtt.on('reconnect', () => console.log('[MQTT] Reconnecting...'));
		this.mqtt.on('close', () => console.log('[MQTT] Connection closed'));
		this.mqtt.on('error', (err) => console.error('[MQTT ERROR]', err));
	}

	subscribe(topic: string, callback: (message: any, topic: string) => void) {
		if (!this.topicCallbacks.has(topic)) this.topicCallbacks.set(topic, []);
		this.topicCallbacks.get(topic)!.push(callback);

		this.mqtt.subscribe(topic, (err) => {
			if (err) console.error('[MQTT] Failed to subscribe to', topic, err);
		});

		if (!this.messageHandlerRegistered) {
			this.mqtt.on('message', this.handleMessage.bind(this));
			this.messageHandlerRegistered = true;
		}
	}

	private handleMessage(topic: string, message: Buffer) {
		const callbacks = this.topicCallbacks.get(topic);
		if (!callbacks) return;

		let payload: any;
		try {
			payload = JSON.parse(message.toString());
		} catch {
			payload = message.toString();
		}

		callbacks.forEach((cb) => cb(payload, topic));
	}

	publish(topic: string, payload: any) {
		const message =
			typeof payload === 'string' ? payload : JSON.stringify(payload);
		this.mqtt.publish(topic, message);
	}

	onModuleDestroy() {
		this.mqtt.end();
	}
}
