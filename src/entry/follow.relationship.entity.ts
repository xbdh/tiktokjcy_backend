import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Follow Relationship Entity
@Entity('followRelationships')
export class FollowRelationship {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  fromUserId: string;

  @Column()
  toUserId: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Join with Users
  // fromUser: User;
  // toUser: User;
}
