import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

@Entity('redeemRequests')
export class RedeemRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  userId: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  requestNumber: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  gateway: string;

  @Column({ type: 'varchar', length: 100 })
  account: string;

  @Column({ type: 'varchar', length: 100 })
  amount: string;

  @Column({ type: 'int', default: 0 })
  coins: number;

  @Column({ type: 'float', default: 0 })
  coinValue: number;

  @Column({ type: 'tinyint', width: 1, default: 0, comment: '0=pending 1=completed 2=rejected' })
  status: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Join with User
  //user: User;
}