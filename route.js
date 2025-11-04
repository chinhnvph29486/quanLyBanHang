// Khai báo app
var app = angular.module('appBH', ['ngRoute']);

// Khai báo controller
app.controller('TrangChuController', TrangChuController);
app.controller('DangKyController', DangKyController);
app.controller('DangNhapController', DangNhapController);
app.controller('DoiMatKhauController', DoiMatKhauController);
app.controller('TrangGioiThieuController', TrangGioiThieuController);
app.controller('QuanLySanPhamController', QuanLySanPhamController);
app.controller('QuanLyLoaiSanPhamController', QuanLyLoaiSanPhamController);

// Cấu hình route
app.config(function ($routeProvider, $locationProvider) {
    $locationProvider.hashPrefix("");

    $routeProvider
        .when("/trang-chu", {
            templateUrl: './page/trang-chu.html',
            controller: 'TrangChuController'
        })
        .when("/dang-ky", {
            templateUrl: './page/dang-ky.html',
            controller: 'DangKyController'
        })
        .when("/dang-nhap", {
            templateUrl: './page/dang-nhap.html',
            controller: 'DangNhapController'
        })
        .when("/doi-mat-khau", {
            templateUrl: './page/doi-mat-khau.html',
            controller: 'DoiMatKhauController'
        })
        .when("/trang-gioi-thieu", {
            templateUrl: './page/trang-gioi-thieu.html',
            controller: 'TrangGioiThieuController'
        })
        .when("/chi-tiet-san-pham", {
            templateUrl: './page/chi-tiet-san-pham(detail).html',
            controller: 'ChiTietSanPhamController'
        })
        .when("/gio-hang", {
            templateUrl: './page/gio-hang.html',
            controller: 'GioHangController'
        })
        .when("/mua-hang", {
            templateUrl: './page/mua-hang.html',
            controller: 'MuaHangController'
        })
        .when("/san-pham", {
            templateUrl: './page/san-pham.html',
            controller: 'SanPhamController'
        })
        .when("/quan-ly-san-pham", {
            templateUrl: './page/quan-ly-san-pham.html',
            controller: 'QuanLySanPhamController'
        })
        .when("/quan-ly-loai-san-pham", {
            templateUrl: './page/quan-ly-loai-san-pham(category).html',
            controller: 'QuanLyLoaiSanPhamController'
        })
        // .when("/trang-gioi-thieu", {
        //     templateUrl: './page/trang-gioi-thieu.html',
        //     controller: 'TrangGioiThieuController'
        // })
        .otherwise({ redirectTo: "/trang-chu" })

});