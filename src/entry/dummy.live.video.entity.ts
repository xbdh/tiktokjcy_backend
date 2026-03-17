import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Dummy Live Videos Entity
@Entity('dummyLiveVideos')
export class DummyLiveVideo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'tinyint', width: 1, default: 1, comment: '1=on 0=off' })
  status: number;

  @Column({ type: 'varchar', length: 555, nullable: true })
  title: string;

  @Column({ type: 'int', nullable: true })
  userId: number;

  @Column({ type: 'text', nullable: true })
  link: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Join with User
  //user: User;
}