// associations.ts
import { User } from './user';
import { Auth } from './auth';
import { Product } from './product';

User.hasOne(Auth, { foreignKey: 'userId' });
Auth.belongsTo(User, { foreignKey: 'userId' });
///
User.hasMany(Product,{foreignKey:"userId"})
Product.belongsTo(User, { foreignKey: 'userId' });


export { User, Auth }