import { seeder } from "nestjs-seeder";
import { MongooseModule } from "@nestjs/mongoose";
import { Module as ModuleEntity, ModuleSchema } from "../schemas/module.schema";
import { Course, CourseSchema } from "../schemas/course.schema";
import { ModuleSeeder } from "./seeds/module.seeder";
import { ConfigModule, ConfigService } from "@nestjs/config";

const schemas = [
    {name: ModuleEntity.name, schema: ModuleSchema},
    {name: Course.name, schema: CourseSchema}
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
}).run([ModuleSeeder]);
