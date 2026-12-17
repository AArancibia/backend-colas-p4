import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Ventanilla } from '../ventanilla/ventanilla.entity';
import * as jwt from 'jsonwebtoken';

@Entity('tb_usuario')
export class Usuario {
  @PrimaryGeneratedColumn()
  idusuario: number;

  @Column()
  username: string;

  @Column({nullable: true})
  password: string;

  @Column('boolean', {
    default: true,
    name: 'estado',
    comment: 'Estado del usuario ( ACTIVO - INACTIVO )',
    nullable: false,
  })
  estado: boolean;

  @Column('int4', {
    nullable: true,
  })
  idpersonal: number;

  @OneToMany(type => Ventanilla, ventanilla => ventanilla.id)
  ventanillas: Ventanilla[];

  get token() {
    const { idusuario, username } = this;
    return jwt.sign(
      {
        idusuario,
        username,
      },
      process.env.SECRET,
      {
        expiresIn: '1d',
      },
    );
  }

  toResponseObject(mostrarToken = false) {
    const { idusuario, username, idpersonal } = this;
    let responseObject: any = { idusuario, username, idpersonal };
    if (mostrarToken) {
      responseObject.token = this.token;
    }
    return responseObject;
  }
}
