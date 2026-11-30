import { Component } from '@angular/core';
import { Router } from '@angular/router';
export interface Product {
  id:number;
  name: string;
  price: number;
  image: string;
  available: boolean;
  discount:number;
  Category:string;
}
export const products: Product[] = [
  {
      id:1,
      name: 'Chocolate Cake',
      price: 12,
      image: 'https://images.openai.com/static-rsc-4/6sclXFJYcQcsB8QCquEHmM3tumGGz2UUEEkh-0ssb7pLtpt-9xPz1OtABFQy4tgtfOs6vBx96oivuQCZz3lTDD3_QlJ7-orBgO4XNhBil3Xd7ITMSnzRqffD_oI1CuvCSOAEzjvXlLuFi3N1fqDJwLD-m1vl6qqckwc8oc4b_gXB75hCzGrCJbPK_0KszHOy?purpose=fullsize',
      available: true,
      discount:2,
      Category:"cake"
    },
    {
      id:2,
      name: 'Red Velvet Cake',
      price: 14,
      image: 'blob:https://chatgpt.com/68806af3-bd07-4af0-8494-3935ef14ff15',
      available: true,
      discount:0,
      Category:"cake"
    },
    {
      id:3,
      name: 'Oreo Cupcake',
      price: 8,
      image: 'https://images.openai.com/static-rsc-4/YDDL_FxfQt2105z3Sit1S2ia-66Q_Z2KLdyr5ifiaRbPEhBKfUUWHvYa_sjVnOFsFCs6-4Y_jx0ub7U2VTx0R8VEJLWGvkmIrcyjEmS2_LFqkIcjU7nyd18TFMfcQP6a3z5MdiwNirMh1w4Ck5m5zolVumMnqBMc8Kq-AE28Vj8?purpose=inline',
      available: true,
      discount:10,
      Category:"Cupcakes"
    },
    {
      id:4,
      name: 'Strawberry Cupcake',
      price: 20,
      image: 'https://images.openai.com/static-rsc-4/YDDL_FxfQt2105z3Sit1S2ia-66Q_Z2KLdyr5ifiaRbPEhBKfUUWHvYa_sjVnOFsFCs6-4Y_jx0ub7U2VTx0R8VEJLWGvkmIrcyjEmS2_LFqkIcjU7nyd18TFMfcQP6a3z5MdiwNirMh1w4Ck5m5zolVumMnqBMc8Kq-AE28Vj8?purpose=inline',
      available: true,
      discount:4,
      Category:"Cupcakes"
    },
    {
      id:5,
      name: 'Pistachio Ice Cream',
      price: 5,
      image: 'https://images.openai.com/static-rsc-4/nd801bSvUWRUfo4TZiMiBR3JbiNg0PR0AFIKzWhqIQGHOyOxDAJzQO9UNVNrNg0wwCPZM9xO-jTESm3uNM1Qqk_uqsoNGKQzXQBBiWoP6lDR1VxrMSIqabhF1z3EEOeYYktVeQxDCigoRaIvMhj_ClKoxB9UUr-xpPILeOmCXL0?purpose=inline',
      available: false,
      discount:0,
      Category:"Ice Cream"
    },
     {
      id:6,
      name: 'Strawberry Cheesecake',
      price: 30,
      image: 'https://images.openai.com/static-rsc-4/lcKf2UP6bDak0iCkI6l4KftpnmzdO4tz9HBebSt_kyz7RxDEXkpqjLUxoUcptk3Qmlli7rAknb_GsI2FQrMFTCJNQRA7ws8TDYi2lS7Iv75h78l50x9BW4Ltf2WV8YfLBrQ6PdmME69LuRbSqQ9HvoXsdU2wn91xxa_P-J4PUqBErEj2KK7f7l-784gngoFa?purpose=fullsize',
      available: false,
      discount:5,
      Category:"Cheesecake"
    },
     {
      id:7,
      name: 'Lotus Cheesecake',
      price: 9,
      image: 'https://images.openai.com/static-rsc-4/LhNCHlnVWCkdlItGexoQL0NRmy1JB5e3Cqt5fur6EWlSuehleG9ZBC-yd6BycYoKzRLS3BJT6oW3troRtAXYM3Uzk90mJWVTylwbkDAbQAzgdyBzJ_q_zk7cg3rq4FAv4owShl_O1rSdpVZ_XH7FgsW3oUQtKySL-jtRP2DyFKmXZRzOwSd3-Ev31e5wr4xQ?purpose=fullsize',
      available: true,
      discount:2,
      Category:"Cheesecake"
    },
     {
      id:8,
      name: 'Vanilla Cake',
      price: 22,
      image: 'blob:https://chatgpt.com/68806af3-bd07-4af0-8494-3935ef14ff15',
      available: false,
      discount:0,
      Category:"cake"
    }
];
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
    products = products;
    constructor(private router: Router) {}
    goToDetails(id: number) {
      this.router.navigate(['/details', id]);
    }
}
