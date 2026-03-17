import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';
// User Auth Token Entity
@Entity('userAuthTokens')
export class UserAuthToken {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({  nullable: true })
  userId: string;

  @Column({ type: 'text', nullable: true })
  authToken: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Join with User
  //user: User;
}