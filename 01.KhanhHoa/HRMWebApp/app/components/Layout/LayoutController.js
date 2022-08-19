define(['app/app', 'app/directives/directives', 'app/components/Layout/LayoutService'], function (app) {
    "use strict";

    app.controller('HeaderController', function ($scope, $modal, $rootScope, $state, $stateParams, LayoutService) {
        $scope.ChangePassword = function () {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/Layout/ChangePassword.html',
                controller: 'ChangePasswordController'
            });
        }
        $scope.logout = function () {
            $.ajax({
                type: 'POST',
                url: '/Authentication/LogOff',
                contentType: "application/json; charset=utf-8",
                async: false,
                success: function (result) {
                    window.location = "/";
                }
            });
        }
    });
    app.controller('ChangePasswordController', function ($scope, $modalInstance, $rootScope, $state, $stateParams, LayoutService) {
        $scope.obj = {};
        $scope.save = function () {
            if ($scope.obj.PasswordNew != $scope.obj.PasswordNewConfirm) {
                Notify('Mật khẩu nhập lại không trùng khớp!', 'top-right', '3000', 'custom', 'fa-error', true);
                return;
            }
            $scope.obj.UserId = $rootScope.session.UserId;
            LayoutService.PostUpdatePassword($scope.obj).then(function (res) {
                if (res.data == 1){
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $modalInstance.close();
                }
                else if (res.data == 2)
                    Notify('Mật khẩu hiện tại không chính xác!', 'top-right', '3000', 'error', 'fa-warning', true);
                else Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
    });
});