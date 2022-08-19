define(['app/app', 'moment', 'app/components/BoTieuChi/BoTieuChiService', 'app/components/NhomTieuChi/NhomTieuChiController'], function (app) {
    "use strict";

    app.controller('BoTieuChiController', function ($scope, $modal, $rootScope, $state, $stateParams, BoTieuChiService) {
        $scope.GetList = function () {
            BoTieuChiService.GetAll().then(function (res) {
                $scope.list = res.data;
            })
        }
        $scope.GetList();

        $scope.Edit = function (id) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/NhomTieuChi/NhomTieuChi.html',
                controller: 'NhomTieuChiController',
                size: 'lg',
                resolve: {
                    boTieuChiId: function () {
                        return id;
                    }
                }
            }).result.then(function (result) {
                $scope.GetList();
            });
        }
        $scope.New = function () {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/NhomTieuChi/NhomTieuChi.html',
                controller: 'NhomTieuChiController',
                size: 'lg',
                resolve: {
                    boTieuChiId: function () {
                        return null;
                    }
                }
            }).result.then(function (result) {
                $scope.GetList();
            });
        }
        $scope.Remove = function (item) {
            if (!confirm("Bạn chắc chắn muốn xóa?"))
                return;
            BoTieuChiService.Delete(item).then(function (res) {
                if (res == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $scope.GetList();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
    });
});