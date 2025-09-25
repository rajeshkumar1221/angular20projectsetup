import { Routes } from '@angular/router';
import { Admin } from './pages/admin/admin';
import { ControlFlow } from './pages/control-flow/control-flow';
import { DataBinding } from './pages/data-binding/data-binding';
import { SignalEx } from './pages/signal/signal-ex/signal-ex';
import { AttDirective } from './pages/att-directive/att-directive';
import { GetApi } from './pages/get-api/get-api';
import { User } from './pages/user/user';
import { PipeEx } from './pages/pipe-ex/pipe-ex';
import { Resourceapi } from './pages/resourceapi/resourceapi';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: 'login',
    component: Login,
  },
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'admin',
        component: Admin,
      },
      {
        path: 'control-flow',
        component: ControlFlow,
      },
      {
        path: 'data-binding',
        component: DataBinding,
      },
      {
        path: 'signal',
        component: SignalEx,
      },
      {
        path: 'attDirective',
        component: AttDirective,
      },
      {
        path: 'getApi',
        component: GetApi,
      },
      {
        path: 'user',
        component: User,
      },
      {
        path: 'pipeEx',
        component: PipeEx,
      },
      {
        path: 'resourceapi',
        component: Resourceapi,
      }],
  },
];
