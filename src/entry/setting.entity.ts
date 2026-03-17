import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Settings Entity
@Entity('settings')
export class Settings {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, default: 'Shortzz' })
  appName: string;

  @Column({ type: 'varchar', length: 10, default: '$' })
  currency: string;

  @Column({ type: 'float', default: 0.001 })
  coinValue: number;

  @Column({ type: 'int', default: 1000 })
  minRedeemCoins: number;

  @Column({ type: 'int', default: 100 })
  minFollowersForLive: number;

  @Column({ type: 'varchar', length: 555, nullable: true })
  admobBanner: string;

  @Column({ type: 'varchar', length: 555, nullable: true })
  admobInt: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  admobBannerIos: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  admobIntIos: string;

  @Column({ type: 'tinyint', default: 0, comment: '0=off 1=on' })
  admobAndroidStatus: number;

  @Column({ type: 'tinyint', default: 0, comment: '0=off 1=on' })
  admobIosStatus: number;

  @Column({ type: 'int', default: 10 })
  maxUploadDaily: number;

  @Column({ type: 'int', default: 10 })
  maxStoryDaily: number;

  @Column({ type: 'int', default: 20 })
  maxCommentDaily: number;

  @Column({ type: 'int', default: 50 })
  maxCommentReplyDaily: number;

  @Column({ type: 'int', default: 3 })
  maxPostPins: number;

  @Column({ type: 'int', default: 3 })
  maxCommentPins: number;

  @Column({ type: 'int', default: 5 })
  maxImagesPerPost: number;

  @Column({ type: 'tinyint', default: 1, comment: '1=on 0=off' })
  isWithdrawalOn: number;

  @Column({ type: 'varchar', length: 999, nullable: true })
  helpMail: string;

  @Column({ type: 'text', nullable: true })
  privacyPolicy: string;

  @Column({ type: 'text', nullable: true })
  termsOfUses: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp'})
  updatedAt: Date;
}