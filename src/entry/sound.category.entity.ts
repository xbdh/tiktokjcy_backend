import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';


// Sound Category Entity
@Entity('soundCategories')
export class SoundCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  image: string;

  @Column({ type: 'tinyint', default: 0, comment: '0=not 1=deleted' })
  isDeleted: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Relations
  // @OneToMany(() => Sound, sound => sound.category)
  // sounds: Sound[];
}