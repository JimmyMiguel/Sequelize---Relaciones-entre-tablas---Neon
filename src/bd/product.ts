import { Model, DataTypes } from "sequelize"
import { sequelize } from "./index"
 

export class Product extends Model{
    declare name:string
    declare price:number
  declare userId: string


}

Product.init({
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    price:{
        type:DataTypes.FLOAT,
        allowNull:false
    },
      userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "Users",
      key: "id"
    }

  }
},
{
    sequelize,
    modelName:"product",
    tableName:"products",
}


)
 