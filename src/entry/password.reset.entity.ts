
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';
// Password Resets Entity
@Entity('passwordResets')
export class PasswordReset {
  @Column({ type: 'varchar', length: 191, primary: true })
  email: string;

  @Column({ type: 'varchar', length: 191 })
  token: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
  @UpdateDateColumn({ type: 'timestamp'})
  updatedAt: Date;
}