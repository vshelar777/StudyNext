import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose"

export type CategoryDocument = HydratedDocument<Category>;

@Schema(
    {collection: "product_categories",} // 👈 your custom collection name
)
export class Category{
    @Prop({required: true , unique: true})
    name!:string;
    @Prop({required: true})
    description?: string;
    @Prop({required: true})
    sizes !: string[]
    @Prop()
    icon?: string;
    @Prop({required: true})
    slug !: string;
    
}

export const CategorySchema= SchemaFactory.createForClass(Category);