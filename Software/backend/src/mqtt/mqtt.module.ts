import { Module, Global } from '@nestjs/common';
import { MqttService } from './mqtt.service';
import mqtt from 'mqtt';

@Global()
@Module({
	providers: [
		{
			provide: 'MQTT_CLIENT',
			useFactory: () => {
				const client = mqtt.connect(
					process.env.MQTT_URI || 'mqtt://mosquitto:1883',
				);

				return client;
			},
		},
		MqttService,
	],
	exports: ['MQTT_CLIENT', MqttService],
})
export class MqttModule {}
