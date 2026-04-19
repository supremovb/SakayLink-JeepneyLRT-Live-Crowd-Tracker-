import { IsString, IsNumber, IsOptional, IsBoolean, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCheckinDto {
  @ApiProperty({ example: 'user-abc123' })
  @IsString()
  userId: string;

  @ApiProperty({ example: 'lrt1' })
  @IsString()
  routeId: string;

  @ApiProperty({ example: 'ayala' })
  @IsString()
  stationId: string;

  @ApiProperty({ example: 3, minimum: 1, maximum: 5 })
  @IsNumber()
  @Min(1)
  @Max(5)
  crowdLevel: 1 | 2 | 3 | 4 | 5;

  @ApiProperty({ example: 10, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(120)
  waitTimeMins?: number;

  @ApiProperty({ example: 'Train just left, next one in 5 mins', required: false })
  @IsOptional()
  @IsString()
  comment?: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  vehicleSpotted?: boolean;
}

export class ReportSightingDto {
  @ApiProperty({ example: 'mrt3' })
  @IsString()
  routeId: string;

  @ApiProperty({ example: 'ayala' })
  @IsString()
  nearStationId: string;

  @ApiProperty({ example: 'user-abc123' })
  @IsString()
  reportedBy: string;

  @ApiProperty({ example: 5 })
  @IsNumber()
  @Min(0)
  @Max(60)
  estimatedArrivalMins: number;

  @ApiProperty({ example: 'inbound', enum: ['inbound', 'outbound'] })
  @IsString()
  direction: 'inbound' | 'outbound';
}
