
export const routes = function (app: any){
  app.use('/user', require('./user'));
  app.use('/category', require('./category'));
  app.use('/order', require('./order'));
  app.use('/product', require('./product'))
}
