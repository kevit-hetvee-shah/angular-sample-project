import { Routes } from '@angular/router';
import { Home } from './components/home/home'
import { Settings } from './components/settings/settings'
import { Product } from './components/product/product'
import { Company } from './components/company/company'
import { Profile } from './components/profile/profile'
import { Login } from './components/login/login'
import { Register } from './components/register/register'
import { UserList } from './components/user-list/user-list';
import { ProductDetail } from './components/product-detail/product-detail';


export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Home'
    },
    {
        path: 'settings',
        component: Settings,
        title: 'Settings',
        // children: [
        //     {
        //         path: 'profile',
        //         // component: Profile,
        //         title: 'profile',
        //         loadChildren: () => import('./components/profile/profile').then(n => n.Profile)
        //     },
        //     // {
        //     //     // path: 'logout'
        //     // }
        // ]
    },
    {
        path: 'profile',
        component: Profile,
        title: 'profile',
        // loadChildren: () => import('./components/profile/profile').then(n => n.Profile)
    },
    {
        path: 'products/:id',
        component: ProductDetail,
        title: 'Product'
    },
    {
        path: 'products',
        component: Product,
        title: 'Product'
    },
    {
        path: 'company',
        component: Company,
        title: 'Company'
    },
    {
        path: 'dashboard',
        redirectTo: '',
        title: 'Dashboard'
    },
    {
        path: 'login',
        component: Login,
        title: 'Login'
    },
    {
        path: 'register',
        component: Register,
        title: 'Register'
    },
    {
        path: 'users',
        component: UserList,
        title: 'Users'
    }
];
