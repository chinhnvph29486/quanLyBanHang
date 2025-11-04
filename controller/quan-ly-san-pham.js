function QuanLySanPhamController($scope, $http, $routeParams) {
    // var app = angular.module("appBH", [ngRoute]);
    // app.controller("ProductController", function ($scope) {
    // $scope.product = {};
    // $scope.lstAccount = [
    //     {
    //         id: 2,
    //         ten: "Áo thun",
    //         gia: 150000
    //     }
    // ];
    // // })
    // $scope.save = function () {
    //     $scope.list_products.push(angular.copy($scope.product))
    // }
    // $scope.clear = function () {
    //     $scope.product = {};
    // }

    // var id = $routeParams.bh;
    // $scope.bh = {
    //     id: "",
    //     ten: "",
    //     gia: 0
    // }
    // $http.get("http://localhost:3000/ban-hang/" + id).then(function (response) {
    //     $scope.bh = response.data
    // })

    // $scope.xacNhanXoa = function () {
    //     $http.delete("http://localhost:3000/ban-hang/" + id).then(function () {
    //         alert("Xóa thành công");
    //     })
    // }

    // myApp.controller("accountController", function ($scope, $http) {
    //Khai báo biến
    $scope.lstAccount = [];
    //Khai báo hằng số đường dẫn api
    const apiAccountUrl = "http://localhost:3000/ban-hang";
    //Khai báo đối tượng
    $scope.acc = {
        id: 0,
        ten: "",
        gia: ""
    }
    $scope.idDuocChon = -1;

    //Gọi api lấy danh sách
    $http.get(apiAccountUrl)
        .then(function (response) { // sẽ chạy vào nếu api trả về dữ liệu
            //Lấy data từ response trả về
            console.log(response);
            $scope.lstAccount = response.data;
        })
        .catch(function (error) {
            console.log(error);
        })

    //Hàm onSubmit()
    // $scope.onSubmit = function (event) {
    //     event.preventDefault();
    //     $http
    //         .post(apiAccountUrl, $scope.acc)
    //         .then(function () {
    //             //Trường hợp thành công
    //             $scope.lstAccount.push($scope.acc);

    //         })
    //         .catch(function (error) {
    //             //Trường hợp thất bại
    //             console.log(error);
    //         })
    // }
    $scope.onSubmit = function (event) {
        event.preventDefault();
        if ($scope.idDuocChon == -1) {
            $http
                .post(apiAccountUrl, $scope.acc)
                .then(function () {
                    //Trường hợp thành công
                    $scope.lstAccount.push($scope.acc);

                })
                .catch(function (error) {
                    //Trường hợp thất bại
                    console.log(error);
                })
        } else {
            // Sửa
            $http
                .put(apiAccountUrl + "/" + $scope.acc.id, $scope.acc)
                .then(function () {
                    $scope.idDuocChon = -1;
                    // $scope.lstAccount.splice($scope.idDuocChon, 1, $scope.acc);
                    $scope.lstAccount[$scope.idDuocChon] = $scope.acc;
                })
                .catch(function (error) {
                    console.log(error);
                });
        }
    }
    //Hàm delete
    $scope.delete = function (index) {
        var id = $scope.lstAccount[index].id;
        $http
            .delete(apiAccountUrl + "/" + id)
            .then(function () {
                $scope.lstAccount.splice(index, 1);
            })
            .catch(function (error) {
                console.log(error);
            });
    };

    //Hàm select (sửa)
    $scope.select = function (index) {
        var id = $scope.lstAccount[index].id;
        $scope.idDuocChon = index;
        $http
            .get(apiAccountUrl + "/" + id)
            .then(function (response) {
                console.log(response);
                $scope.acc = response.data;
            })
            .catch(function (error) {
                console.log(error);
            });
    };
    $scope.clear = function () {
        $scope.acc = {};
    }
    //Sửa
    $scope.update = function () {
        $http
            .put(apiAccountUrl + "/" + $scope.acc.id, $scope.acc)
            .then(function () {
                $scope.idDuocChon = -1;
                // $scope.lstAccount.splice($scope.idDuocChon, 1, $scope.acc);
                $scope.lstAccount[$scope.idDuocChon] = $scope.acc;
            })
            .catch(function (error) {
                console.log(error);
            });
    }

    // });
}