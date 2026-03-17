import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';
// Coin Plan Entity
@Entity('coinPlans')
export class CoinPlan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 999, nullable: true })
  image: string;

  @Column({ type: 'tinyint', default: 1, comment: '1=on 0=off' })
  status: number;

  @Column({ type: 'int' })
  coinAmount: number;

  @Column({ type: 'float', default: 0 })
  coinPlanPrice: number;

  @Column({ type: 'varchar', length: 100 })
  playstoreProductId: string;

  @Column({ type: 'varchar', length: 100 })
  appstoreProductId: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp'})
  updatedAt: Date;
}
