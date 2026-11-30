import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';

const routes: Routes = [
  {path:'home',component:Home},
  {path:'',component:Home},
  {path:'products',component:Products},
  {path:'categories',component:Categories},
  {path:'products/:id',component:ProductDetails},
  { path: 'details/:id', component:ProductDetails },
  {path:'**',component:Home}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
