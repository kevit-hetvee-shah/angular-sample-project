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
import { CategoryProducts } from './components/category-products/category-products';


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
    },
    {
        path: 'category/:id',
        title: 'Category',
        loadComponent: () => import('../app/components/category-products/category-products').then(m => m.CategoryProducts)
    },
    {
        path: 'company/:id',
        title: 'Company',
        loadComponent: () => import('../app/components/company-products/company-products').then(m => m.CompanyProducts)
    }
];
