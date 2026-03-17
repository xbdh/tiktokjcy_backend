// User Entity
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  // @Column({nullable: true, comment: '0=no 1=yes'})
  // isDummy: Boolean

  @Column({ type: 'mediumtext', nullable: true })
  identity: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  fullname: string;

  @Column({ type: 'varchar', length: 50, nullable: true, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 50, nullable: true, unique: true })
  userEmail: string;

  // @Column({ nullable: true })
  // mobileCountryCode: String

  // @Column({ type: 'varchar', length: 20, nullable: true })
  // userMobileNo: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  profilePhoto: string;

  @Column({ type: 'varchar', length: 10, nullable: true, comment: 'email,google,apple' })
  loginMethod: string;

  @Column({  nullable: true, comment: 'android,ios' })
  device: string;

  @Column({ type: 'mediumtext', nullable: true })
  deviceToken: string;

  // @Column({ type: 'tinyint', width: 1, default: 1, comment: '0=no 1=yes' })
  // notifyPostLike: number;

  // @Column({ type: 'tinyint', width: 1, default: 1, comment: '0=no 1=yes' })
  // notifyPostComment: number;

  // @Column({ type: 'tinyint', width: 1, default: 1, comment: '0=no 1=yes' })
  // notifyFollow: number;

  // @Column({ type: 'tinyint', width: 1, default: 1, comment: '0=no 1=yes' })
  // notifyMention: number;

  // @Column({ type: 'tinyint', width: 1, default: 1, comment: '0=no 1=yes' })
  // notifyGiftReceived: number;

  // @Column({ type: 'tinyint', width: 1, default: 1, comment: '0=no 1=yes' })
  // notifyChat: number;

  // @Column({ type: 'tinyint', width: 1, default: 0, comment: '1=yes 0=no' })
  // isVerify: number;

  // @Column({ type: 'tinyint', width: 1, default: 0, comment: '0=everyone 1=followers_only' })
  // whoCanViewPost: number;

  // @Column({ type: 'tinyint', width: 1, default: 1, comment: '1=yes 0=no' })
  // showMyFollowing: number;

  // @Column({ type: 'tinyint', width: 1, default: 1, comment: '1=yes 0=no' })
  // receiveMessage: number;

  // @Column({ type: 'bigint', unsigned: true, default: 0 })
  // coinWallet: number;

  // @Column({ type: 'bigint', unsigned: true, default: 0 })
  // coinCollectedLifetime: number;

  // @Column({ type: 'bigint', unsigned: true, default: 0 })
  // coinGiftedLifetime: number;

  // @Column({ type: 'bigint', unsigned: true, default: 0 })
  // coinPurchasedLifetime: number;

  // @Column({ type: 'varchar', length: 555, nullable: true })
  // bio: string;

  @Column({ type: 'int', default: 0 })
  followerCount: number;

  @Column({ type: 'int', default: 0 })
  followingCount: number;

  @Column({ type: 'int', default: 0 })
  totalPostLikesCount: number;

  // @Column({ default: 0, comment: '1=freeze 0=no' })
  // isFreez: boolean;

  // @Column({ type: 'varchar', length: 55, nullable: true })
  // country: string;

  // @Column({ type: 'varchar', length: 10, nullable: true })
  // countryCode: string;

  // @Column({ type: 'varchar', length: 10, nullable: true })
  // region: string;

  // @Column({ type: 'varchar', length: 55, nullable: true })
  // regionName: string;

  // @Column({ type: 'varchar', length: 55, nullable: true })
  // city: string;

  // @Column({ type: 'float', nullable: true })
  // lat: number;

  // @Column({ type: 'float', nullable: true })
  // lon: number;

  // @Column({ type: 'varchar', length: 50, nullable: true })
  // timezone: string;

  // @Column({ type: 'timestamp', nullable: true })
  // appLastUsedAt: Date;

  // @Column({ type: 'text', nullable: true })
  // savedMusicIds: string;

  // @Column({ type: 'tinyint', default: 0, comment: '0=no 1=moderator' })
  // isModerator: number;

  // @Column({ type: 'varchar', length: 10, default: 'en' })
  // appLanguage: string;

  // @Column({ type: 'varchar', length: 555, nullable: true })
  // password: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp'})
  updatedAt: Date;

  // // Relations
  // @OneToMany(() => Post, post => post.user)
  // posts: Post[];

  // @OneToMany(() => Comment, comment => comment.user)
  // comments: Comment[];

  // @OneToMany(() => Like, like => like.user)
  // likes: Like[];

  // @OneToMany(() => Follower, follower => follower.fromUser)
  // following: Follower[];

  // @OneToMany(() => Follower, follower => follower.toUser)
  // followers: Follower[];
}





// Like Entity




