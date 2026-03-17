import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Story Entity
@Entity('stories')
export class Story {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: true })
  userId: number;

  @Column({ type: 'tinyint', default: 0, comment: '0=image 1=video' })
  type: number;

  @Column({ type: 'varchar', length: 999, nullable: true })
  content: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  thumbnail: string;

  @Column({ type: 'int', nullable: true })
  soundId: number;

  @Column({ type: 'varchar', length: 10, nullable: true })
  duration: string;

  @Column({ type: 'text', nullable: true })
  viewByUserIds: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // // Join with User and Sound
  // user: User;
  // sound: Sound;
}