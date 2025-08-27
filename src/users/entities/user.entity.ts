import { ObjectType, Field} from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
@ObjectType()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    @Field()
    email: string;

    @Column()
    password: string;

    @Column({ default: false })
    emailVerified: boolean;
}
