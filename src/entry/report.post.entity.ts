import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';
// Report Post Entity
@Entity('reportPosts')
export class ReportPost {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  reason: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int', nullable: true })
  postId: number;

  @Column({ type: 'int', nullable: true })
  byUserId: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Join with Post and User
  // post: Post;
  // user: User;
}