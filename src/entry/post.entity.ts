import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';


// Post Entity
@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: 'tinyint', default: 1, comment: '1=reel 2=image 3=video 4=text' })
  postType: number;

  @Column({ nullable: true })
  userId: string;

  @Column({ nullable: true })
  soundId: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  metadata: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  hashtags: string;

  @Column({ type: 'varchar', length: 555, nullable: true })
  video: string;

  @Column({ type: 'varchar', length: 555, nullable: true })
  thumbnail: string;

  @Column({ type: 'int', default: 0 })
  views: number;

  @Column({ type: 'int', default: 0 })
  likes: number;

  @Column({ type: 'int', default: 0 })
  comments: number;

  @Column({ type: 'int', default: 0 })
  saves: number;

  @Column({ type: 'int', default: 0 })
  shares: number;

  @Column({ type: 'mediumtext', nullable: true })
  mentionedUserIds: string;

  @Column({ type: 'tinyint', default: 0 })
  isTrending: number;

  @Column({ type: 'tinyint', default: 1, comment: '0=no 1=yes' })
  canComment: number;

  @Column({ type: 'varchar', length: 200, nullable: true })
  placeTitle: string;

  @Column({ type: 'float', nullable: true })
  placeLat: number;

  @Column({ type: 'float', nullable: true })
  placeLon: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  state: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  country: string;

  @Column({ type: 'tinyint', default: 0, comment: '0=no 1=pinned' })
  isPinned: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // // Relations
  // @OneToMany(() => Comment, comment => comment.post)
  // postComments: Comment[];

  // @OneToMany(() => Like, like => like.post)
  // postLikes: Like[];

  // @OneToMany(() => PostImage, image => image.post)
  // images: PostImage[];

  // @OneToMany(() => PostSave, save => save.post)
  // postSaves: PostSave[];

  // Join with User
  //user: User;
}