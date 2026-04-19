import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { CrowdService } from '../crowd/crowd.service';
import { CheckinsService } from '../checkins/checkins.service';

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  },
  namespace: '/realtime',
})
export class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(RealtimeGateway.name);
  private activeConnections = 0;

  constructor(
    private readonly crowdService: CrowdService,
    private readonly checkinsService: CheckinsService,
  ) {}

  handleConnection(client: Socket) {
    this.activeConnections++;
    this.logger.log(`Client connected: ${client.id} (${this.activeConnections} active)`);
  }

  handleDisconnect(client: Socket) {
    this.activeConnections--;
    this.logger.log(`Client disconnected: ${client.id} (${this.activeConnections} active)`);
  }

  @SubscribeMessage('subscribe:route')
  handleSubscribeRoute(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { routeId: string },
  ) {
    client.join(`route:${data.routeId}`);
    this.logger.log(`Client ${client.id} subscribed to route: ${data.routeId}`);
    return { event: 'subscribed', data: { routeId: data.routeId } };
  }

  @SubscribeMessage('subscribe:station')
  handleSubscribeStation(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { routeId: string; stationId: string },
  ) {
    client.join(`station:${data.routeId}:${data.stationId}`);
    this.logger.log(`Client ${client.id} subscribed to station: ${data.stationId}`);
    return { event: 'subscribed', data };
  }

  @SubscribeMessage('checkin')
  async handleCheckin(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: any,
  ) {
    const checkin = await this.checkinsService.createCheckin(data);
    const crowdReport = await this.crowdService.getCrowdReport(data.routeId, data.stationId);

    // Broadcast to all subscribers
    this.server.to(`route:${data.routeId}`).emit('crowd:update', crowdReport);
    this.server.to(`station:${data.routeId}:${data.stationId}`).emit('crowd:update', crowdReport);
    this.server.emit('feed:update', {
      type: 'checkin',
      routeId: data.routeId,
      stationId: data.stationId,
      crowdLevel: data.crowdLevel,
      timestamp: Date.now(),
    });

    return { event: 'checkin:success', data: checkin };
  }

  @SubscribeMessage('sighting')
  async handleSighting(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: any,
  ) {
    const sighting = await this.checkinsService.reportSighting(data);

    this.server.to(`route:${data.routeId}`).emit('sighting:update', sighting);
    this.server.to(`station:${data.routeId}:${data.nearStationId}`).emit('sighting:update', sighting);
    this.server.emit('feed:update', {
      type: 'sighting',
      routeId: data.routeId,
      stationId: data.nearStationId,
      estimatedArrivalMins: data.estimatedArrivalMins,
      timestamp: Date.now(),
    });

    return { event: 'sighting:success', data: sighting };
  }

  @SubscribeMessage('get:crowd')
  async handleGetCrowd(
    @MessageBody() data: { routeId: string; stationId: string },
  ) {
    const report = await this.crowdService.getCrowdReport(data.routeId, data.stationId);
    return { event: 'crowd:data', data: report };
  }

  @SubscribeMessage('get:connections')
  handleGetConnections() {
    return { event: 'connections', data: { active: this.activeConnections } };
  }
}
