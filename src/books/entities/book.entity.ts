import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { Category } from "src/categories/entities/category.entity";
import { Librarian } from "src/librarian/entities/librarian.entity";

@Schema({ timestamps: true})
export class Book{
      @Prop({ required: true, trim: true })
       title: string;

      @Prop({ required: true, trim: true })
       author: string;

      @Prop({ required: true, unique: true })
       isbn: string;

      @Prop({ default: true })
       isActive: boolean;

      @Prop({ type: Types.ObjectId, ref: Category.name })
       category:  Types.ObjectId;


       @Prop({ type: Types.ObjectId, ref: Librarian.name })
        createdBy:  Types.ObjectId;



      @Prop()
       publishedYear?: number;
}

export const BookSchema = SchemaFactory.createForClass(Book);