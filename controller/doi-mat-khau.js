function DoiMatKhauController($http, $scope) {
    // app.controller('ChangePasswordController', function($scope) {
    $scope.changePassword = function () {
        // Kiểm tra xem các trường dữ liệu đã được điền đầy đủ và trùng khớp không
        if (!$scope.username || !$scope.oldPassword || !$scope.newPassword || !$scope.confirmPassword) {
            // Hiển thị thông báo lỗi nếu dữ liệu không hợp lệ
            alert('Vui lòng điền đầy đủ thông tin.');
            return;
        }

        if ($scope.newPassword !== $scope.confirmPassword) {
            // Hiển thị thông báo lỗi nếu mật khẩu mới và xác nhận mật khẩu không trùng khớp
            alert('Mật khẩu mới và xác nhận mật khẩu không trùng khớp.');
            return;
        }

        // Xử lý logic đổi mật khẩu tại đây
        // Gửi dữ liệu đổi mật khẩu đến máy chủ hoặc thực hiện các tác vụ cần thiết

        // Sau khi xử lý thành công, bạn có thể hiển thị thông báo thành công hoặc thực hiện hành động khác
    };
    //   });
}