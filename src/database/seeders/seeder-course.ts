import { seeder } from "nestjs-seeder";
import { MongooseModule } from "@nestjs/mongoose";
import { Course, CourseSchema } from "../schemas/course.schema";
import { User, UserSchema } from "../schemas/user.schema";
import { CourseSeeder } from "./seeds/course.seeder";
import { ConfigModule, ConfigService } from "@nestjs/config";

const schemas = [
    {name: Course.name, schema: CourseSchema},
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
}).run([CourseSeeder]);
