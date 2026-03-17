import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Comment Entity
@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  postId: number;

  @Column({ type: 'int' })
  userId: number;

  @Column({ type: 'varchar', length: 999, nullable: true })
  comment: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  mentionedUserIds: string;

  @Column({ type: 'int', default: 0 })
  likes: number;

  @Column({ type: 'int', default: 0 })
  repliesCount: number;

  @Column({ type: 'tinyint', default: 0, comment: '0=no 1=yes' })
  isPinned: number;

  @Column({ type: 'tinyint', default: 0, comment: '0=text 1=image' })
  type: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Relations
  // @OneToMany(() => CommentReply, reply => reply.comment)
  // replies: CommentReply[];

  // @OneToMany(() => CommentLike, like => like.comment)
  // commentLikes: CommentLike[];

 
}