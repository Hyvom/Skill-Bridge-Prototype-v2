
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  baseHref: "/",
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/projects"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/register"
  },
  {
    "renderMode": 2,
    "route": "/login"
  },
  {
    "renderMode": 2,
    "route": "/student-dashboard"
  },
  {
    "renderMode": 2,
    "route": "/my-projects"
  },
  {
    "renderMode": 2,
    "route": "/add-project"
  },
  {
    "renderMode": 2,
    "route": "/project-details"
  },
  {
    "renderMode": 0,
    "route": "/project-details/*"
  },
  {
    "renderMode": 2,
    "route": "/my-orders"
  },
  {
    "renderMode": 0,
    "route": "/order-details/*"
  },
  {
    "renderMode": 2,
    "route": "/messages"
  },
  {
    "renderMode": 2,
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "route": "/earnings"
  },
  {
    "renderMode": 2,
    "route": "/settings"
  },
  {
    "renderMode": 2,
    "redirectTo": "/admin/dashboard",
    "relativeRedirect": true,
    "route": "/admin"
  },
  {
    "renderMode": 2,
    "route": "/admin/dashboard"
  },
  {
    "renderMode": 2,
    "route": "/admin/users"
  },
  {
    "renderMode": 2,
    "route": "/admin/projects"
  },
  {
    "renderMode": 2,
    "route": "/admin/transactions"
  },
  {
    "renderMode": 2,
    "route": "/admin/reports"
  },
  {
    "renderMode": 2,
    "route": "/admin/settings"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "relativeRedirect": true,
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    "index.csr.html": {size: 852, hash: "b5ce50c706f519fc", text: () => import("./assets-chunks/index.csr.html.mjs").then(m => m.default)},
    "index.server.html": {size: 1392, hash: "f29349282e10026b", text: () => import("./assets-chunks/index.server.html.mjs").then(m => m.default)},
    "student-dashboard/index.html": {size: 30241, hash: "66be253ff461713c", text: () => import("./assets-chunks/student-dashboard/index.html.mjs").then(m => m.default)},
    "admin/dashboard/index.html": {size: 24361, hash: "f9736a1aa7ae6d25", text: () => import("./assets-chunks/admin/dashboard/index.html.mjs").then(m => m.default)},
    "register/index.html": {size: 23730, hash: "6588d511cb36c145", text: () => import("./assets-chunks/register/index.html.mjs").then(m => m.default)},
    "login/index.html": {size: 12234, hash: "d101e352d2e4a2a3", text: () => import("./assets-chunks/login/index.html.mjs").then(m => m.default)},
    "admin/reports/index.html": {size: 21646, hash: "e10c3c4254ee89fb", text: () => import("./assets-chunks/admin/reports/index.html.mjs").then(m => m.default)},
    "add-project/index.html": {size: 25719, hash: "b54309fb38505f78", text: () => import("./assets-chunks/add-project/index.html.mjs").then(m => m.default)},
    "admin/projects/index.html": {size: 26677, hash: "84c5392f45bb19ea", text: () => import("./assets-chunks/admin/projects/index.html.mjs").then(m => m.default)},
    "settings/index.html": {size: 18963, hash: "bed871974d67aa91", text: () => import("./assets-chunks/settings/index.html.mjs").then(m => m.default)},
    "admin/settings/index.html": {size: 16958, hash: "9d91d4420178a71f", text: () => import("./assets-chunks/admin/settings/index.html.mjs").then(m => m.default)},
    "admin/transactions/index.html": {size: 18202, hash: "d80a9c7175f65eac", text: () => import("./assets-chunks/admin/transactions/index.html.mjs").then(m => m.default)},
    "projects/index.html": {size: 30801, hash: "2dd7fa530215bbff", text: () => import("./assets-chunks/projects/index.html.mjs").then(m => m.default)},
    "project-details/index.html": {size: 26707, hash: "1170cfb02d8c6a08", text: () => import("./assets-chunks/project-details/index.html.mjs").then(m => m.default)},
    "my-projects/index.html": {size: 28627, hash: "a9254591d3b82f90", text: () => import("./assets-chunks/my-projects/index.html.mjs").then(m => m.default)},
    "admin/users/index.html": {size: 30896, hash: "b0908c5d1e6b9a74", text: () => import("./assets-chunks/admin/users/index.html.mjs").then(m => m.default)},
    "calendar/index.html": {size: 23682, hash: "3ef58920c21bf339", text: () => import("./assets-chunks/calendar/index.html.mjs").then(m => m.default)},
    "contact/index.html": {size: 27174, hash: "d53bfb9699fa8dc7", text: () => import("./assets-chunks/contact/index.html.mjs").then(m => m.default)},
    "about/index.html": {size: 25991, hash: "7c937a254ca7b4b7", text: () => import("./assets-chunks/about/index.html.mjs").then(m => m.default)},
    "index.html": {size: 63875, hash: "c2d755d33a7fff4c", text: () => import("./assets-chunks/index.html.mjs").then(m => m.default)},
    "messages/index.html": {size: 24588, hash: "f4252db50aa39706", text: () => import("./assets-chunks/messages/index.html.mjs").then(m => m.default)},
    "home/index.html": {size: 63848, hash: "ee87d044ea8e8d55", text: () => import("./assets-chunks/home/index.html.mjs").then(m => m.default)},
    "my-orders/index.html": {size: 21069, hash: "2540b793f6277a2b", text: () => import("./assets-chunks/my-orders/index.html.mjs").then(m => m.default)},
    "earnings/index.html": {size: 22357, hash: "12cc775c29418459", text: () => import("./assets-chunks/earnings/index.html.mjs").then(m => m.default)}
  },
};
