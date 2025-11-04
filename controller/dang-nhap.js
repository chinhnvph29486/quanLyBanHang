function DangNhapController($http, $scope) {
    $scope.loginError = false;


    // $scope.login = function () {

    // };
    // app.controller('LoginController', function($scope) {
    $scope.login = function () {
        // Kiểm tra xem các trường dữ liệu đã được điền đầy đủ chưa
        if (!$scope.username || !$scope.password) {
            // Hiển thị thông báo lỗi nếu dữ liệu không hợp lệ
            alert('Vui lòng điền đầy đủ thông tin.');
            return;
        }

        var username = $scope.username;
        var password = $scope.password;

        // Kiểm tra thông tin đăng nhập
        $http.get('db.json').then(function (response) {
            var users = response.data.dangKy;
            var user = users.find(function (user) {
                return user.username === username && user.password === password;
            });

            if (user) {
                window.location.href = './index.html'; // Chuyển hướng đến trang chủ
            } else {
                $scope.loginErrorMessage = 'Tài khoản và mật khẩu không chính xác'; // Thiết lập thông báo lỗi
                $scope.loginError = true; // Hiển thị thông báo lỗi
            }
        }).catch(function (error) {
            console.log('Lỗi khi tải dữ liệu:', error);
        });
        // Xử lý logic đăng nhập tại đây
        // Gửi dữ liệu đăng nhập đến máy chủ hoặc thực hiện các tác vụ cần thiết

        // Sau khi xử lý thành công, bạn có thể chuyển hướng người dùng đến trang chính hoặc thực hiện hành động khác
    };
    //   });

}
function chuyentrangGG() {
    window.location.href = 'https://accounts.google.com/v3/signin/identifier?dsh=S2047322258%3A1686371260005170&authuser=0&continue=https%3A%2F%2Fwww.google.com.vn%2F%3Fhl%3Dvi&ec=GAlAmgQ&hl=vi&flowName=GlifWebSignIn&flowEntry=AddSession';
}