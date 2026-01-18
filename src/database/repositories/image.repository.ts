import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Image } from 'src/database/schemas';

@Injectable()
export class ImageRepository {
  constructor(@InjectModel(Image.name) private imageModel: Model<Image>) {}

  async create(image: any): Promise<any> {
    return await this.imageModel.create(image);
  }
}
