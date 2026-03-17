import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

@Entity('restrictionUsernames')
export class RestrictionUsername {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 555, nullable: true })
  username: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}