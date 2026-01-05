import { seeder } from "nestjs-seeder";
import { MongooseModule } from "@nestjs/mongoose";
import { User, UserSchema } from "./database/schemas/user.schema";
import { UserSeeder } from "./database/seeders/seeds/user.seeder";
import { ConfigModule, ConfigService } from "@nestjs/config";


const schemas = [
    {name: User.name, schema: UserSchema}
]
seeder({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
      inject: [ConfigService],
    }),
    MongooseModule.forFeature([...schemas]),
  ],
}).run([UserSeeder]);