import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MqttModule } from '../mqtt/mqtt.module';
import { SocketModule } from '../socket/socket.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AccountModule } from 'src/api/account/account.module';

@Module({
	imports: [
		MongooseModule.forRoot(
			process.env.MONGO_URI || 'mongodb://localhost:27017/dev',
		),

		MqttModule,
		SocketModule,

		AccountModule,
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
