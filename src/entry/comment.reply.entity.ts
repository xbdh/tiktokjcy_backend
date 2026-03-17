import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Comment Reply Entity
@Entity('commentReplies')
export class CommentReply {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: true })
  commentId: number;

  @Column({ type: 'int', nullable: true })
  userId: number;

  @Column({ type: 'varchar', length: 999, nullable: true })
  reply: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  mentionedUserIds: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Join with Comment and User
  //comment: Comment;
  //user: User;
}