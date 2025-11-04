function DangKyController($http, $scope) {
    $scope.lstAccount = [];
    const apiAccountUrl = "http://localhost:3000/dangKy";
    $scope.acc = {
        id: 0,
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    }
    function getAccountList() {
        $http
            .get(apiAccountUrl)
            .then(function (response) {
                $scope.lstAccount = response.data;
            })
            .catch(function (error) {
                console.log(error);
            });
    }

    // Gọi hàm để lấy danh sách tài khoản khi controller được khởi tạo
    getAccountList();

    // Hàm kiểm tra khớp mật khẩu
    $scope.checkPassword = function () {
        $scope.passwordMatchError = $scope.acc.password !== $scope.confirm_password;
    };

    // Hàm onSubmit()
    $scope.onSubmit = function (event) {
        event.preventDefault();
        var emailExists = false; // Ban đầu đặt giá trị emailExists là false
        // Kiểm tra xem email đã tồn tại trong danh sách tài khoản hay chưa
        $scope.lstAccount.forEach(function (account) {
            if (account.email === $scope.acc.email) {
                emailExists = true; // Đặt emailExists thành true nếu tìm thấy email trong danh sách
            }
        });

        if (emailExists) {
            alert("Email đã tồn tại");
        } else if ($scope.passwordMatchError) {
            alert("Mật khẩu không khớp");
        } else {
            $http
                .post(apiAccountUrl, $scope.acc)
                .then(function () {
                    // Trường hợp thành công
                    getAccountList(); // Gọi lại hàm để cập nhật danh sách tài khoản
                    window.location.href = 'login.html'
                    // $location.path('/login.html');
                })
                .catch(function (error) {
                    // Trường hợp thất bại
                    console.log(error);
                })
        }
    }
    // app.controller('RegisterController', function($scope) {
    $scope.register = function () {
        // Kiểm tra xem các trường dữ liệu đã được điền đầy đủ và đúng định dạng chưa
        if (!$scope.username || !$scope.email || !$scope.password || !$scope.confirmPassword) {
            // Hiển thị thông báo lỗi nếu dữ liệu không hợp lệ
            alert('Vui lòng điền đầy đủ thông tin.');
            return;
        }

        if ($scope.password !== $scope.confirmPassword) {
            // Hiển thị thông báo lỗi nếu mật khẩu không trùng khớp
            alert('Mật khẩu và Xác nhận mật khẩu không trùng khớp.');
            return;
        }

        // Xử lý logic đăng ký tại đây
        // Gửi dữ liệu đăng ký đến máy chủ hoặc thực hiện các tác vụ cần thiết

        // Sau khi xử lý thành công, bạn có thể chuyển hướng người dùng đến trang đăng nhập hoặc thực hiện hành động khác
    };
    // });
}
