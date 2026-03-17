import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Admin Entity
@Entity('admins')
export class Admin {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  adminName: string;

  @Column({ type: 'varchar', length: 100 })
  adminUsername: string;

  @Column({ type: 'text' })
  adminPassword: string;

  @Column({ type: 'varchar', length: 100 })
  adminProfile: string;

  @Column({ type: 'tinyint', width: 1, default: 0, comment: '1=admin 0=tester' })
  userType: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}