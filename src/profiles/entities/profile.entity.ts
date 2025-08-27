import { ObjectType, Field, Int } from '@nestjs/graphql';
import { User } from 'src/users/entities/user.entity';
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
@Entity()
export class Profile {
  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  fullname: string;

  @Column()
  school: string;

  @Column("int")
  @Field(() => Int)
  acadamicYear: number;

  @OneToOne(() => User)
  @Field(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;
}
