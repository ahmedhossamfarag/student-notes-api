import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class UserOTP {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    otp: string;

    @CreateDateColumn()
    createdAt: Date;

    @Column()
    email: string;
}