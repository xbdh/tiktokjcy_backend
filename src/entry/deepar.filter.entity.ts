import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';
// DeepAR Filters Entity
@Entity('deeparFilters')
export class DeeparFilter {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 25, nullable: true })
  title: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  image: string;

  @Column({ type: 'varchar', length: 999, nullable: true })
  filterFile: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}