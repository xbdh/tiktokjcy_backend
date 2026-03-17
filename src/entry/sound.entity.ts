import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Sound Entity
@Entity('sounds')
export class Sound {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: true })
  categoryId: number;

  @Column({ type: 'int', default: 0 })
  postCount: number;

  @Column({ type: 'tinyint', default: 0, comment: '1=admin 0=user' })
  addedBy: number;

  @Column({ type: 'int', nullable: true })
  userId: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  title: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  sound: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  duration: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  artist: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  image: string;

  @Column({ type: 'tinyint', default: 0, comment: '0=not 1=deleted' })
  isDeleted: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Join with Category and User
  // category: SoundCategory;
  // user: User;
}